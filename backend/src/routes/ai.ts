import { Router, Response } from 'express';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { GoogleGenerativeAI } from '@google/generative-ai';

const router = Router();
router.use(requireAuth);

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

router.post('/mentor', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { messages, userContext } = req.body;

    if (!GEMINI_API_KEY) {
      const demoContent = `I'm CareerCompass AI Mentor running in demo mode. The AI API is not configured yet.\n\nTo enable full AI features, add your GEMINI_API_KEY to the backend .env file.\n\nIn the meantime, I can still help! Based on your profile, here are some suggestions:\n\n${getDemoResponse(messages[messages.length - 1]?.content || '')}`;
      res.json({
        content: demoContent,
        reply: demoContent,
        demo: true,
      });
      return;
    }

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const systemPrompt = `You are CareerCompass AI Mentor, a helpful, realistic, and encouraging career development assistant.

User context:
- Selected Career: ${userContext?.careerTitle || userContext?.selectedCareer || 'Not selected yet'}
- Current Phase: ${userContext?.currentPhase || 'Not started'}
- Completed Tasks: ${userContext?.completedTasks || 0}
- Assessment Score: ${userContext?.topCareer || 'Not assessed yet'}

Rules:
- Be helpful, specific, and realistic
- Don't make job or salary guarantees
- Don't invent certifications
- Identify paid resources clearly
- Guide and teach, don't do projects for the user
- Keep responses concise but complete (200-400 words max)
- Format with markdown when helpful`;

    const chat = model.startChat({
      history: messages.slice(0, -1).map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      })),
      systemInstruction: systemPrompt,
    });

    const result = await chat.sendMessage(messages[messages.length - 1].content);
    const response = result.response.text();

    res.json({ content: response, reply: response, demo: false });
  } catch (error) {
    console.error('AI mentor error:', error);
    res.status(500).json({ error: 'AI service temporarily unavailable', content: 'Sorry, I encountered an error. Please try again in a moment.' });
  }
});

function getDemoResponse(query: string): string {
  const q = query.toLowerCase();
  if (q.includes('today') || q.includes('learn')) {
    return 'Focus on completing your current phase tasks. Break your learning session into 25-minute focused blocks (Pomodoro technique). Start with the topic you find most challenging while your mind is fresh.';
  }
  if (q.includes('recommend') || q.includes('career')) {
    return 'Review your assessment results to understand why specific careers were recommended. Focus on the top match and explore the career detail page to understand the day-to-day work and required skills.';
  }
  if (q.includes('project')) {
    return 'Projects are the best way to demonstrate skills. Start with the beginner projects in your roadmap. Each project should solve a real problem, even if small. Document your process and push to GitHub.';
  }
  return 'I am here to help with your career journey. Ask me about your roadmap, specific topics to study, project ideas, or interview preparation.';
}

export default router;
