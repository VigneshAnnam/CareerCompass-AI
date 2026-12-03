import React, { useRef, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useAuthStore, useRoadmapStore } from '../store';
import { CAREERS } from '../data/careers';
import api from '../lib/api';
import { Send, Bot, User, AlertCircle } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const DEMO_RESPONSES = [
  "Start with the fundamentals in Phase 1 before jumping ahead. Even 45–60 focused minutes per scheduled day compounds quickly over a few months.",
  "Focus on completing one deliverable end-to-end rather than bouncing across multiple incomplete courses. Concrete work builds proof of ability.",
  "Aim to spend most of your session on practical exercises and deliverables rather than passive reading or video watching.",
  "Check formal eligibility requirements (degrees, competitive exams, certifications, or licenses) early alongside building practical skills.",
  "If you fell behind your schedule, use 'Reschedule Missed Tasks' on Today's Tasks to rebuild a realistic timeline without losing completed work.",
];

let demoIdx = 0;
function buildRuleBasedReply(question: string, career: (typeof CAREERS)[number] | null, currentPhase: number, completedCount: number): string {
  const q = question.toLowerCase();
  if (career) {
    if (q.includes('eligib') || q.includes('degree') || q.includes('exam') || q.includes('qualif')) {
      return `For ${career.title}, key educational/eligibility requirements include: ${career.educationRequirements[0] ?? 'verify official education criteria'}${career.eligibilityRequirements[0] ? `, and ${career.eligibilityRequirements[0]}` : ''}. Keep in mind that interest compatibility and formal eligibility are separate — verify exact cutoffs on official portals listed in Career Details.`;
    }
    if (q.includes('skill') || q.includes('focus') || q.includes('week') || q.includes('learn')) {
      const topSkills = career.skills.filter((s) => s.importance === 'required').slice(0, 3).map((s) => s.name).join(', ');
      return `For ${career.title} (currently Phase ${currentPhase}, ${completedCount} tasks completed), prioritize these core skills first: ${topSkills || career.skills.slice(0, 3).map((s) => s.name).join(', ')}. Follow the next scheduled task in Today's Tasks and finish its deliverable.`;
    }
    if (q.includes('project') || q.includes('stand out') || q.includes('portfolio')) {
      const proj = career.portfolioProjects[0] ?? `practical ${career.title} case study`;
      return `A strong portfolio milestone for ${career.title} is: "${proj}". Document what problem you solved, the steps or tools you used, and what you learned in the Project Portfolio page.`;
    }
    if (q.includes('long') || q.includes('time') || q.includes('duration')) {
      return `${career.title} typically takes around ${career.estimatedDuration} to prepare thoroughly, depending on your starting background and weekly hours. You can update your schedule or target completion date from My Roadmap -> Configure Roadmap.`;
    }
    const base = DEMO_RESPONSES[demoIdx % DEMO_RESPONSES.length];
    demoIdx++;
    return `Regarding ${career.title} (Phase ${currentPhase}, ${completedCount} tasks done): ${base}`;
  }
  const base = DEMO_RESPONSES[demoIdx % DEMO_RESPONSES.length];
  demoIdx++;
  return `${base} (Tip: Select a career or complete the assessment to get role-specific notes here.)`;
}

export default function MentorPage() {
  const { user } = useAuthStore();
  const { userRoadmap, selectedCareerId } = useRoadmapStore();
  const career = (userRoadmap?.selectedCareerId ?? selectedCareerId)
    ? CAREERS.find((c) => c.id === (userRoadmap?.selectedCareerId ?? selectedCareerId)) ?? null
    : null;

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hi ${user?.fullName?.split(' ')[0] ?? 'Explorer'}! I'm your Career Guidance Assistant. Ask about ${career ? career.title : 'any career path'}, eligibility requirements, core skills, timelines, or your daily study steps.`,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [demoMode, setDemoMode] = useState(!localStorage.getItem('cc_token'));
  const bottomRef = useRef<HTMLDivElement>(null);

  const scrollBottom = () => setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');

    const userMsg: Message = { role: 'user', content: text, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMsg]);
    scrollBottom();
    setLoading(true);

    const completedCount = Object.values(userRoadmap?.taskProgress ?? {}).filter((t) => t.status === 'completed').length;
    const currentPhase = userRoadmap?.currentPhase ?? 1;

    if (!localStorage.getItem('cc_token')) {
      setDemoMode(true);
      const reply = buildRuleBasedReply(text, career, currentPhase, completedCount);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: reply, timestamp: new Date().toISOString() },
      ]);
      setLoading(false);
      scrollBottom();
      return;
    }

    try {
      const { data } = await api.post('/ai/mentor', {
        messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
        userContext: {
          careerTitle: career?.title,
          currentPhase,
          xp: userRoadmap?.xp,
          completedTasks: completedCount,
        },
      });
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.content ?? data.reply ?? buildRuleBasedReply(text, career, currentPhase, completedCount), timestamp: new Date().toISOString() },
      ]);
      if (data.demo) setDemoMode(true);
    } catch {
      setDemoMode(true);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: buildRuleBasedReply(text, career, currentPhase, completedCount), timestamp: new Date().toISOString() },
      ]);
    } finally {
      setLoading(false);
      scrollBottom();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const suggestions = [
    'What should I focus on this week?',
    'How do I find my first job in this field?',
    'What projects should I build to stand out?',
    'How long will it take me to get job-ready?',
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-7rem)] max-h-[800px] animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Bot className="w-6 h-6 text-primary-500" /> Career Guidance Assistant
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Guided preparation Q&amp;A for your {career?.title ?? 'career'} exploration
          </p>
        </div>
        {demoMode && (
          <Badge variant="info" className="flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> Built-in Rule-Based Mode
          </Badge>
        )}
      </div>

      {demoMode && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-3 flex items-start gap-2 text-xs text-slate-600">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary-500" />
          <span>Using local rule-based guidance from your career profile and roadmap. Live LLM responses activate automatically when the backend has <code className="bg-slate-100 px-1 rounded">GEMINI_API_KEY</code> configured.</span>
        </div>
      )}

      {/* Chat area */}
      <Card padding="none" className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${m.role === 'assistant' ? 'bg-primary-100 text-primary-600' : 'bg-slate-200 text-slate-600'}`}>
                {m.role === 'assistant' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === 'assistant' ? 'bg-slate-50 text-slate-800 border border-slate-100' : 'bg-primary-600 text-white'}`}>
                {m.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map((n) => (
                    <div key={n} className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: `${n * 0.15}s` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length === 1 && (
          <div className="px-4 pb-3">
            <p className="text-xs text-slate-400 mb-2">Suggested questions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setInput(s)}
                  className="text-xs bg-primary-50 text-primary-700 border border-primary-200 px-3 py-1.5 rounded-full hover:bg-primary-100 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-slate-100 p-3 flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about your career journey…"
            rows={1}
            className="flex-1 resize-none input py-2.5 text-sm"
          />
          <Button onClick={send} loading={loading} disabled={!input.trim()} icon={<Send className="w-4 h-4" />} className="self-end">
            Send
          </Button>
        </div>
      </Card>
    </div>
  );
}
