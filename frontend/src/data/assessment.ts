import type { AssessmentQuestion } from '../types';

export const ASSESSMENT_SECTIONS = [
  { id: 'A', label: 'Interest Discovery', description: 'What activities energize you?' },
  { id: 'B', label: 'Aptitude & Reasoning', description: 'How do you approach problems?' },
  { id: 'C', label: 'Strengths', description: 'What comes naturally to you?' },
  { id: 'D', label: 'Personality & Work Style', description: 'How do you work best?' },
  { id: 'E', label: 'Career Values', description: 'What matters most in a career?' },
  { id: 'F', label: 'Work Environment', description: 'Where do you thrive?' },
  { id: 'G', label: 'Skills & Experience', description: 'What have you already learned?' },
  { id: 'H', label: 'Learning Preferences', description: 'How do you learn best?' },
  { id: 'I', label: 'Lifestyle & Constraints', description: 'Your practical situation.' },
  { id: 'J', label: 'Career Reality Check', description: 'What do these roles really involve?' },
];

const FIVE_POINT_SCALE = (dims: AssessmentQuestion['options'][0]['dimensions']) => [
  { label: '1 — Strongly Dislike', value: 1, dimensions: dims },
  { label: '2 — Dislike', value: 2, dimensions: dims },
  { label: '3 — Neutral', value: 3, dimensions: dims },
  { label: '4 — Enjoy', value: 4, dimensions: dims },
  { label: '5 — Strongly Enjoy', value: 5, dimensions: dims },
];

export const QUESTIONS: AssessmentQuestion[] = [
  // ── SECTION A — RIASEC Interest Discovery (5-Point Scale) ──────────────────
  {
    id: 'A1', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy repairing electronic devices, gadgets, or mechanical equipment?',
    options: FIVE_POINT_SCALE({ realistic: 4, handsOn: 4, technology: 2 }),
  },
  {
    id: 'A2', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy working outdoors, with plants/animals, or in active physical environments?',
    options: FIVE_POINT_SCALE({ realistic: 4, handsOn: 4 }),
  },
  {
    id: 'A3', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy investigating suspicious activities, mysteries, or root causes of problems?',
    options: FIVE_POINT_SCALE({ investigative: 4, research: 4, problemSolving: 2 }),
  },
  {
    id: 'A4', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy analysing numbers, scientific data, or complex logical puzzles?',
    options: FIVE_POINT_SCALE({ investigative: 4, data: 4, numericalReasoning: 3 }),
  },
  {
    id: 'A5', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy creating videos, photography, music, or original visual stories?',
    options: FIVE_POINT_SCALE({ artistic: 4, creative: 4, communication: 2 }),
  },
  {
    id: 'A6', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy designing spaces, clothing, interfaces, or expressive layouts?',
    options: FIVE_POINT_SCALE({ artistic: 4, creative: 4 }),
  },
  {
    id: 'A7', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy teaching someone a difficult concept or mentoring learners?',
    options: FIVE_POINT_SCALE({ social: 4, communication: 4, helping: 3 }),
  },
  {
    id: 'A8', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy helping people solve personal, health, legal, or career problems?',
    options: FIVE_POINT_SCALE({ social: 4, helping: 4, communication: 3 }),
  },
  {
    id: 'A9', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy managing a team, leading events, or taking charge in group situations?',
    options: FIVE_POINT_SCALE({ enterprising: 4, leadership: 4, business: 3 }),
  },
  {
    id: 'A10', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy pitching ideas, negotiating deals, or persuading others?',
    options: FIVE_POINT_SCALE({ enterprising: 4, business: 4, communication: 3 }),
  },
  {
    id: 'A11', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy organising financial records, budgets, or checking rules and compliance?',
    options: FIVE_POINT_SCALE({ conventional: 4, organizational: 4, attention: 3 }),
  },
  {
    id: 'A12', section: 'A', sectionLabel: 'Interest Discovery', type: 'scale', required: true,
    text: 'Do you enjoy following structured procedures, schedules, and keeping operations accurate?',
    options: FIVE_POINT_SCALE({ conventional: 4, organizational: 4 }),
  },

  // ── SECTION B — Aptitude & Reasoning ─────────────────────────────────────────
  {
    id: 'B1', section: 'B', sectionLabel: 'Aptitude & Reasoning', type: 'aptitude', required: true,
    text: 'What comes next in this sequence? 2, 4, 8, 16, __',
    options: [
      { label: '32', value: 4, dimensions: { logicalReasoning: 4, numericalReasoning: 3 } },
      { label: '24', value: 1, dimensions: { logicalReasoning: 1 } },
      { label: '18', value: 0, dimensions: { logicalReasoning: 0 } },
      { label: '30', value: 0, dimensions: { logicalReasoning: 0 } },
    ],
  },
  {
    id: 'B2', section: 'B', sectionLabel: 'Aptitude & Reasoning', type: 'aptitude', required: true,
    text: 'If a store gives 20% off a ₹500 item, what is the final price?',
    options: [
      { label: '₹400', value: 4, dimensions: { numericalReasoning: 4 } },
      { label: '₹480', value: 1 },
      { label: '₹450', value: 1 },
      { label: '₹420', value: 1 },
    ],
  },
  {
    id: 'B3', section: 'B', sectionLabel: 'Aptitude & Reasoning', type: 'aptitude', required: true,
    text: 'Which shape completes the pattern? (Circle, Square, Triangle, Circle, Square, __)',
    options: [
      { label: 'Triangle', value: 4, dimensions: { logicalReasoning: 3, attention: 2 } },
      { label: 'Circle', value: 0 },
      { label: 'Square', value: 1 },
      { label: 'Pentagon', value: 0 },
    ],
  },
  {
    id: 'B4', section: 'B', sectionLabel: 'Aptitude & Reasoning', type: 'aptitude', required: true,
    text: 'A customer or patient reports an urgent problem with a service or product. What should your first step be?',
    options: [
      { label: 'Listen carefully, gather facts, and verify what happened before acting', value: 4, dimensions: { logicalReasoning: 4, problemSolving: 4, attention: 3 } },
      { label: 'Guess the quickest fix right away without checking details', value: 1 },
      { label: 'Ignore the report unless multiple people complain', value: 0 },
      { label: 'Pass the issue to someone else immediately', value: 1 },
    ],
  },
  {
    id: 'B5', section: 'B', sectionLabel: 'Aptitude & Reasoning', type: 'aptitude', required: true,
    text: 'A monthly report shows sales or performance dropped by 40%. What should you check first?',
    options: [
      { label: 'What changed recently — holidays, pricing, staffing, equipment, or competitors', value: 4, dimensions: { investigative: 4, data: 3, problemSolving: 4 } },
      { label: 'Immediately tell management without looking for causes', value: 1 },
      { label: 'Spend double the budget right away', value: 0 },
      { label: 'Assume it is a mistake and move on', value: 1 },
    ],
  },
  {
    id: 'B6', section: 'B', sectionLabel: 'Aptitude & Reasoning', type: 'aptitude', required: true,
    text: 'If A is always larger than B, and B is always larger than C, which statement must be true?',
    options: [
      { label: 'A is always larger than C', value: 4, dimensions: { logicalReasoning: 4 } },
      { label: 'C is sometimes larger than A', value: 0 },
      { label: 'B and C are equal', value: 0 },
      { label: 'None of these can be determined', value: 0 },
    ],
  },
  {
    id: 'B7', section: 'B', sectionLabel: 'Aptitude & Reasoning', type: 'aptitude', required: true,
    text: 'A machine, device, or workflow stops working every time a certain step runs. What is the best approach?',
    options: [
      { label: 'Isolate that exact step and test one change at a time to find the root cause', value: 4, dimensions: { problemSolving: 4, logicalReasoning: 4, investigative: 3 } },
      { label: 'Skip that step permanently', value: 1 },
      { label: 'Replace everything from scratch right away', value: 0 },
      { label: 'Stop using the workflow altogether', value: 0 },
    ],
  },

  // ── SECTION C — Strengths ─────────────────────────────────────────────────────
  {
    id: 'C1', section: 'C', sectionLabel: 'Strengths', type: 'scale', required: true,
    text: 'How confident are you in explaining complex topics to someone who is new to them?',
    options: [
      { label: 'Very confident — I enjoy teaching and simplifying ideas', value: 4, dimensions: { communication: 4, social: 2 } },
      { label: 'Fairly confident — I can explain things clearly when needed', value: 3, dimensions: { communication: 3 } },
      { label: 'Still learning — I find explaining difficult topics hard', value: 2, dimensions: { communication: 2 } },
      { label: 'Not confident — speaking or teaching is not my strength', value: 1, dimensions: { communication: 1 } },
      { label: "I haven't tried this yet", value: 0 },
    ],
  },
  {
    id: 'C2', section: 'C', sectionLabel: 'Strengths', type: 'scale', required: true,
    text: 'How well do you notice small mistakes or details that others might miss?',
    options: [
      { label: 'Very well — I spot errors and small details naturally', value: 4, dimensions: { attention: 4 } },
      { label: 'Fairly well — I catch most important details', value: 3, dimensions: { attention: 3 } },
      { label: 'Somewhat — I sometimes miss small details under rush', value: 2, dimensions: { attention: 2 } },
      { label: 'Not particularly — big-picture thinking is more natural for me', value: 1, dimensions: { attention: 1 } },
      { label: "I haven't tried tasks requiring close detail checks yet", value: 0 },
    ],
  },
  {
    id: 'C3', section: 'C', sectionLabel: 'Strengths', type: 'scale', required: true,
    text: 'How comfortable are you working with numbers, budgets, or calculations?',
    options: [
      { label: 'Very comfortable — I enjoy math and working with numbers', value: 4, dimensions: { numericalReasoning: 4 } },
      { label: 'Comfortable — I can handle everyday calculations well', value: 3, dimensions: { numericalReasoning: 3 } },
      { label: 'Somewhat — basic arithmetic is fine, advanced math feels hard', value: 2, dimensions: { numericalReasoning: 2 } },
      { label: 'Not comfortable — I prefer work with minimal numbers', value: 1, dimensions: { numericalReasoning: 1 } },
    ],
  },
  {
    id: 'C4', section: 'C', sectionLabel: 'Strengths', type: 'scale', required: true,
    text: 'How often do you enjoy coming up with original ideas, visuals, or creative designs?',
    options: [
      { label: 'Very often — creative thinking comes naturally to me', value: 4, dimensions: { creative: 4, artistic: 2 } },
      { label: 'Often — I regularly enjoy fresh creative approaches', value: 3, dimensions: { creative: 3 } },
      { label: 'Sometimes — creativity is okay when guided', value: 2, dimensions: { creative: 2 } },
      { label: 'Rarely — I prefer clear, established rules and steps', value: 1, dimensions: { creative: 1, conventional: 2 } },
      { label: "I haven't tried creative projects yet", value: 0 },
    ],
  },
  {
    id: 'C5', section: 'C', sectionLabel: 'Strengths', type: 'scale', required: true,
    text: 'How comfortable are you taking charge and guiding a team or group activity?',
    options: [
      { label: 'Very comfortable — I naturally step up to lead', value: 4, dimensions: { leadership: 4, enterprising: 3 } },
      { label: 'Fairly comfortable — I can lead when needed', value: 3, dimensions: { leadership: 3 } },
      { label: 'Somewhat — I prefer contributing rather than leading', value: 2, dimensions: { leadership: 2 } },
      { label: 'Not comfortable — I prefer focusing on my own tasks', value: 1, dimensions: { leadership: 1, independent: 3 } },
      { label: "I haven't tried leading a group yet", value: 0 },
    ],
  },
  {
    id: 'C6', section: 'C', sectionLabel: 'Strengths', type: 'scale', required: true,
    text: 'How good are you at organizing schedules, checklists, and files cleanly?',
    options: [
      { label: 'Very good — I naturally keep plans, files, and schedules tidy', value: 4, dimensions: { organizational: 4, conventional: 3 } },
      { label: 'Good — I stay organized when the work requires it', value: 3, dimensions: { organizational: 3 } },
      { label: 'Average — keeping things organized takes extra effort', value: 2, dimensions: { organizational: 2 } },
      { label: 'Not strong — I prefer spontaneity over strict plans', value: 1, dimensions: { organizational: 1 } },
    ],
  },
  {
    id: 'C7', section: 'C', sectionLabel: 'Strengths', type: 'scale', required: true,
    text: 'How comfortable are you researching and verifying information about an unfamiliar subject?',
    options: [
      { label: 'Very comfortable — I enjoy digging deep to find reliable answers', value: 4, dimensions: { research: 4, investigative: 3 } },
      { label: 'Comfortable — I can research well with a clear starting point', value: 3, dimensions: { research: 3 } },
      { label: 'Somewhat — I look things up but can get overwhelmed', value: 2, dimensions: { research: 2 } },
      { label: 'Not comfortable — heavy reading and research tire me out', value: 1, dimensions: { research: 1 } },
      { label: "I haven't tried formal research yet", value: 0 },
    ],
  },

  // ── SECTION D — Personality & Work Style ─────────────────────────────────────
  {
    id: 'D1', section: 'D', sectionLabel: 'Personality & Work Style', type: 'single', required: true,
    text: 'Which describes your preferred way of working on a complex task?',
    options: [
      { label: 'Work independently with deep focus — I produce my best work alone', value: 4, dimensions: { independent: 4 } },
      { label: 'Collaborate with others — discussing ideas with teammates is energizing', value: 4, dimensions: { social: 3, independent: 1 } },
      { label: 'Mix of both — focused solo work plus regular collaboration', value: 3, dimensions: { independent: 2, social: 2 } },
      { label: 'Lead a team — organizing others to contribute their strengths', value: 4, dimensions: { leadership: 4, enterprising: 3, independent: 1 } },
    ],
  },
  {
    id: 'D2', section: 'D', sectionLabel: 'Personality & Work Style', type: 'single', required: true,
    text: 'How do you approach a new project without clear instructions?',
    options: [
      { label: 'Create a detailed plan and structure before starting', value: 4, dimensions: { conventional: 4, organizational: 4 } },
      { label: 'Jump in and figure it out as I go — I adapt quickly', value: 4, dimensions: { adaptability: 4 } },
      { label: 'Research extensively before making a plan', value: 3, dimensions: { investigative: 3, research: 3 } },
      { label: 'Ask for more information and clarify expectations first', value: 3, dimensions: { communication: 3, social: 2 } },
    ],
  },
  {
    id: 'D3', section: 'D', sectionLabel: 'Personality & Work Style', type: 'single', required: true,
    text: 'What pace of work suits you best?',
    options: [
      { label: 'Fast-paced with new challenges every day', value: 4, dimensions: { adaptability: 4, enterprising: 2 } },
      { label: 'Steady and focused — quality over speed', value: 4, dimensions: { attention: 3, conventional: 2 } },
      { label: 'Flexible — I adapt to what the project needs', value: 3, dimensions: { adaptability: 3 } },
      { label: 'Deep, slow, methodical work on complex problems', value: 4, dimensions: { investigative: 3, research: 3 } },
    ],
  },
  {
    id: 'D4', section: 'D', sectionLabel: 'Personality & Work Style', type: 'single', required: true,
    text: 'When you disagree with a decision made by your team, you:',
    options: [
      { label: 'Speak up clearly and explain your reasoning', value: 4, dimensions: { communication: 3, leadership: 2 } },
      { label: 'Consider both sides and try to find common ground', value: 3, dimensions: { social: 3, communication: 2 } },
      { label: 'Follow the team decision even if I disagree', value: 2, dimensions: { conventional: 2 } },
      { label: 'Research the issue further before forming an opinion', value: 3, dimensions: { investigative: 3, research: 2 } },
    ],
  },
  {
    id: 'D5', section: 'D', sectionLabel: 'Personality & Work Style', type: 'single', required: true,
    text: 'How do you handle repetitive or routine tasks?',
    options: [
      { label: 'I am comfortable with routine — consistency is important', value: 4, dimensions: { conventional: 4, attention: 2 } },
      { label: 'I prefer to automate or improve routines over time', value: 4, dimensions: { technology: 2, investigative: 2, realistic: 2 } },
      { label: 'Routine tasks drain me — I need variety and new challenges', value: 4, dimensions: { adaptability: 3, artistic: 2 } },
      { label: 'I tolerate routine if the overall work is meaningful', value: 2, dimensions: { conventional: 2 } },
    ],
  },
  {
    id: 'D6', section: 'D', sectionLabel: 'Personality & Work Style', type: 'single', required: true,
    text: 'Which describes how you prefer to receive feedback?',
    options: [
      { label: 'Direct and honest, even if critical', value: 4, dimensions: { independent: 2 } },
      { label: 'Constructive with specific examples of how to improve', value: 4, dimensions: { conventional: 2, organizational: 2 } },
      { label: 'Encouraging with positive framing', value: 3, dimensions: { social: 2 } },
      { label: 'Via data or metrics — I prefer objective measurements', value: 4, dimensions: { investigative: 2, data: 2 } },
    ],
  },

  // ── SECTION E — Career Values ─────────────────────────────────────────────────
  {
    id: 'E1', section: 'E', sectionLabel: 'Career Values', type: 'single', required: true,
    text: 'What matters most to you in a career? (Select your top priority)',
    options: [
      { label: 'High salary and financial security', value: 4, dimensions: { salary: 4, security: 2 } },
      { label: 'Work-life balance and personal time', value: 4, dimensions: { workLifeBalance: 4 } },
      { label: 'Continuous learning and growth', value: 4, dimensions: { continuousLearning: 4 } },
      { label: 'Creative freedom and self-expression', value: 4, dimensions: { creativity: 4 } },
      { label: 'Helping and making a difference for others', value: 4, dimensions: { helping: 4, social: 2 } },
      { label: 'Leadership, influence, and prestige', value: 4, dimensions: { leadership: 3, enterprising: 3 } },
    ],
  },
  {
    id: 'E2', section: 'E', sectionLabel: 'Career Values', type: 'single', required: true,
    text: 'Which would you give up for a job you truly love?',
    options: [
      { label: 'Higher salary — passion matters more than money', value: 4, dimensions: { salary: 1, continuousLearning: 2 } },
      { label: 'Work-life balance — I am willing to work hard for meaningful work', value: 4, dimensions: { workLifeBalance: 1 } },
      { label: 'Job security — I would take risk for interesting work', value: 4, dimensions: { security: 1, enterprising: 3 } },
      { label: 'Prestige — I do not care about title if the work is meaningful', value: 4, dimensions: { helping: 2 } },
    ],
  },
  {
    id: 'E3', section: 'E', sectionLabel: 'Career Values', type: 'single', required: true,
    text: 'How important is it that your career allows you to keep learning?',
    options: [
      { label: 'Extremely important — I need to grow constantly', value: 4, dimensions: { continuousLearning: 4 } },
      { label: 'Important — I enjoy learning but do not want to be overwhelmed', value: 3, dimensions: { continuousLearning: 3 } },
      { label: 'Somewhat important — I prefer stability over constant change', value: 2, dimensions: { continuousLearning: 2, security: 2 } },
      { label: 'Not very important — I prefer mastering one thing deeply', value: 1, dimensions: { continuousLearning: 1, conventional: 2 } },
    ],
  },
  {
    id: 'E4', section: 'E', sectionLabel: 'Career Values', type: 'single', required: true,
    text: 'Which would motivate you most during a difficult project?',
    options: [
      { label: 'Knowing the project will solve a real problem for people', value: 4, dimensions: { social: 3, helping: 3 } },
      { label: 'Learning new skills through the challenge', value: 4, dimensions: { continuousLearning: 4, investigative: 2 } },
      { label: 'Knowing it will lead to recognition or career advancement', value: 4, dimensions: { enterprising: 3, leadership: 2 } },
      { label: 'The technical challenge and satisfaction of solving it', value: 4, dimensions: { investigative: 3, technology: 2 } },
    ],
  },

  // ── SECTION F — Work Environment ──────────────────────────────────────────────
  {
    id: 'F1', section: 'F', sectionLabel: 'Work Environment', type: 'single', required: true,
    text: 'Which work environment do you prefer?',
    options: [
      { label: 'Fully remote — I work best from home or my own space', value: 4, dimensions: { independent: 3 } },
      { label: 'Office environment — I thrive with structure and colleagues nearby', value: 4, dimensions: { social: 3, conventional: 2 } },
      { label: 'Hybrid — flexibility with some in-person collaboration', value: 3, dimensions: { adaptability: 3 } },
      { label: 'Field work or on-site — I prefer to work in physical environments', value: 4, dimensions: { realistic: 4 } },
    ],
  },
  {
    id: 'F2', section: 'F', sectionLabel: 'Work Environment', type: 'single', required: true,
    text: 'Which team setting suits you best?',
    options: [
      { label: 'Small startup team — fast decisions, high ownership', value: 4, dimensions: { enterprising: 3, adaptability: 3 } },
      { label: 'Large organization — stable, structured, with defined roles', value: 4, dimensions: { conventional: 3, security: 2 } },
      { label: 'Freelance or solo — I prefer to manage my own work', value: 4, dimensions: { independent: 4 } },
      { label: 'Agency or consulting — variety of clients and projects', value: 4, dimensions: { adaptability: 4, communication: 2 } },
    ],
  },
  {
    id: 'F3', section: 'F', sectionLabel: 'Work Environment', type: 'single', required: true,
    text: 'How important is flexible scheduling to you?',
    options: [
      { label: 'Very important — I need to manage my own time', value: 4, dimensions: { independent: 3 } },
      { label: 'Important — some flexibility is essential', value: 3 },
      { label: 'Neutral — I am fine with regular hours if the work is engaging', value: 2 },
      { label: 'Not important — structure helps me stay focused', value: 1, dimensions: { conventional: 2 } },
    ],
  },

  // ── SECTION G — Skills & Experience ──────────────────────────────────────────
  {
    id: 'G1', section: 'G', sectionLabel: 'Skills & Experience', type: 'scale', required: true,
    text: 'How much experience do you have with software, coding, or digital tools?',
    options: [
      { label: "I haven't tried this yet", value: 0 },
      { label: 'Beginner — basic computer skills or a few tutorials', value: 2, dimensions: { technology: 2 } },
      { label: 'Intermediate — I have built small websites, scripts, or IT projects', value: 3, dimensions: { technology: 3 } },
      { label: 'Advanced — I build full software or technical systems confidently', value: 4, dimensions: { technology: 4 } },
    ],
  },
  {
    id: 'G2', section: 'G', sectionLabel: 'Skills & Experience', type: 'scale', required: true,
    text: 'How experienced are you with spreadsheets, accounting, or numerical records?',
    options: [
      { label: "I haven't tried this yet", value: 0 },
      { label: 'Basic — simple tables and arithmetic', value: 2, dimensions: { data: 2, conventional: 2 } },
      { label: 'Intermediate — formulas, budgets, or structured reporting', value: 3, dimensions: { data: 3, numericalReasoning: 3 } },
      { label: 'Advanced — financial analysis, databases, or modeling', value: 4, dimensions: { data: 4, numericalReasoning: 4 } },
    ],
  },
  {
    id: 'G3', section: 'G', sectionLabel: 'Skills & Experience', type: 'scale', required: true,
    text: 'How much hands-on practical experience do you have with tools, electronics, or repairs?',
    options: [
      { label: "I haven't tried this yet", value: 0 },
      { label: 'Basic — simple home fixes or assembling hardware', value: 2, dimensions: { handsOn: 2, realistic: 2 } },
      { label: 'Intermediate — troubleshooting gadgets, wiring, or mechanical equipment', value: 3, dimensions: { handsOn: 3, realistic: 3 } },
      { label: 'Advanced — skilled technician, workshop, or engineering builds', value: 4, dimensions: { handsOn: 4, realistic: 4 } },
    ],
  },
  {
    id: 'G4', section: 'G', sectionLabel: 'Skills & Experience', type: 'scale', required: true,
    text: 'How much creative experience do you have (design, video editing, photography, writing, fashion)?',
    options: [
      { label: "I haven't tried this yet", value: 0 },
      { label: 'Basic — occasional posters, Canva, or short edits', value: 2, dimensions: { artistic: 2, creative: 2 } },
      { label: 'Intermediate — created polished videos, designs, or portfolios', value: 3, dimensions: { artistic: 3, creative: 3 } },
      { label: 'Advanced — built complete media projects or client creative work', value: 4, dimensions: { artistic: 4, creative: 4 } },
    ],
  },
  {
    id: 'G5', section: 'G', sectionLabel: 'Skills & Experience', type: 'scale', required: true,
    text: 'How much experience do you have tutoring, helping people, hosting guests, or organizing groups?',
    options: [
      { label: "I haven't tried this yet", value: 0 },
      { label: 'Basic — occasionally helped friends, classmates, or family', value: 2, dimensions: { social: 2, helping: 2 } },
      { label: 'Intermediate — tutored students, volunteered, or coordinated teams/events', value: 3, dimensions: { social: 3, communication: 3, helping: 3 } },
      { label: 'Advanced — formal teaching, customer care, coaching, or leadership experience', value: 4, dimensions: { social: 4, leadership: 4, enterprising: 3 } },
    ],
  },
  {
    id: 'G6', section: 'G', sectionLabel: 'Skills & Experience', type: 'scale', required: true,
    text: 'Have you completed any certifications, vocational training, or formal courses?',
    options: [
      { label: "I haven't completed any formal training yet", value: 0 },
      { label: 'One or two short workshops or online courses', value: 2 },
      { label: 'A recognized diploma, internship, or multiple certificates', value: 3 },
      { label: 'A degree, professional license, or deep specialized training', value: 4 },
    ],
  },

  // ── SECTION H — Learning Preferences ─────────────────────────────────────────
  {
    id: 'H1', section: 'H', sectionLabel: 'Learning Preferences', type: 'single', required: true,
    text: 'Which learning method works best for you?',
    options: [
      { label: 'Watching video tutorials and explanations', value: 4 },
      { label: 'Reading documentation, books, or articles', value: 4 },
      { label: 'Hands-on practice — building projects immediately', value: 4 },
      { label: 'Structured courses with exercises and quizzes', value: 4 },
      { label: 'Learning through a mentor or instructor', value: 4 },
      { label: 'Independent exploration and self-directed study', value: 4 },
    ],
  },
  {
    id: 'H2', section: 'H', sectionLabel: 'Learning Preferences', type: 'single', required: true,
    text: 'When you get stuck on a problem, your first step is usually:',
    options: [
      { label: 'Search online for a solution (Stack Overflow, YouTube)', value: 3 },
      { label: 'Think through it systematically until I solve it myself', value: 4, dimensions: { problemSolving: 3, independent: 2 } },
      { label: 'Ask someone who might know the answer', value: 3, dimensions: { social: 2 } },
      { label: 'Take a break and return with fresh eyes', value: 3 },
    ],
  },
  {
    id: 'H3', section: 'H', sectionLabel: 'Learning Preferences', type: 'scale', required: true,
    text: 'How consistent are you with daily practice or study sessions?',
    options: [
      { label: 'Very consistent — I practice or study daily', value: 4 },
      { label: 'Fairly consistent — most days I study', value: 3 },
      { label: 'Inconsistent — I study in bursts when motivated', value: 2 },
      { label: 'Rarely consistent — I find it hard to maintain habits', value: 1 },
    ],
  },

  // ── SECTION I — Lifestyle & Constraints ───────────────────────────────────────
  {
    id: 'I1', section: 'I', sectionLabel: 'Lifestyle & Constraints', type: 'single', required: true,
    text: 'How many hours per day can you realistically dedicate to learning?',
    options: [
      { label: 'Less than 1 hour', value: 1 },
      { label: '1–2 hours', value: 2 },
      { label: '2–4 hours', value: 3 },
      { label: '4+ hours', value: 4 },
    ],
  },
  {
    id: 'I2', section: 'I', sectionLabel: 'Lifestyle & Constraints', type: 'single', required: true,
    text: 'What is your highest completed or ongoing educational qualification?',
    options: [
      { label: 'High school / 10th or 12th grade', value: 1 },
      { label: 'Vocational / ITI / Polytechnic Diploma', value: 2 },
      { label: "Bachelor's degree (ongoing or completed)", value: 3 },
      { label: "Master's degree / PhD / Professional postgraduate", value: 4 },
    ],
  },
  {
    id: 'I3', section: 'I', sectionLabel: 'Lifestyle & Constraints', type: 'single', required: true,
    text: 'What is your learning budget?',
    options: [
      { label: 'No budget — I can only use free resources', value: 1 },
      { label: 'Small — I can spend up to ₹2,000–5,000 on courses', value: 2 },
      { label: 'Moderate — I can invest in a quality course or bootcamp', value: 3 },
      { label: 'Flexible — I can invest significantly in education', value: 4 },
    ],
  },
  {
    id: 'I4', section: 'I', sectionLabel: 'Lifestyle & Constraints', type: 'single', required: true,
    text: 'Do you have a laptop or computer available for learning and projects?',
    options: [
      { label: 'Yes, a reliable personal computer or laptop', value: 4 },
      { label: 'Yes, but it is older or limited', value: 3 },
      { label: 'Shared access — I can use a computer but not always', value: 2 },
      { label: 'No access — I would need to find a solution', value: 1 },
    ],
  },
  {
    id: 'I5', section: 'I', sectionLabel: 'Lifestyle & Constraints', type: 'single', required: true,
    text: 'What is your target timeline for becoming job-ready?',
    options: [
      { label: 'As soon as possible — 3–6 months', value: 1 },
      { label: '6–12 months', value: 3 },
      { label: '1–2 years', value: 4 },
      { label: 'No strict timeline — I will take my time', value: 2 },
    ],
  },

  // ── SECTION J — Practical Career Scenarios ───────────────────────────────────
  {
    id: 'J1', section: 'J', sectionLabel: 'Practical Scenarios', type: 'aptitude', required: true,
    text: 'Which statement accurately describes a Software Developer’s typical workday?',
    options: [
      { label: 'Writing and reviewing code, debugging issues, testing, and collaborating with teams', value: 4, dimensions: { technology: 2 } },
      { label: 'Only writing brand-new code nonstop with zero meetings or debugging', value: 1 },
      { label: 'Repairing broken computer screens and power cables', value: 0 },
      { label: 'Designing billboards and TV ads', value: 0 },
    ],
  },
  {
    id: 'J2', section: 'J', sectionLabel: 'Practical Scenarios', type: 'aptitude', required: true,
    text: 'In Police or Investigative work, why is following strict evidence procedure essential?',
    options: [
      { label: 'So evidence stays uncontaminated, trustworthy, and legally valid in court', value: 4, dimensions: { investigative: 2, conventional: 2 } },
      { label: 'Only to finish paperwork faster', value: 1 },
      { label: 'It is optional if you already feel sure who is guilty', value: 0 },
      { label: 'To share case details publicly on social media right away', value: 0 },
    ],
  },
  {
    id: 'J3', section: 'J', sectionLabel: 'Practical Scenarios', type: 'aptitude', required: true,
    text: 'If several students in a classroom fail to grasp a lesson, what should a good Teacher do?',
    options: [
      { label: 'Check where students got confused, adjust examples, and teach using simpler steps', value: 4, dimensions: { social: 2, communication: 2 } },
      { label: 'Repeat the exact same lecture louder and move on', value: 0 },
      { label: 'Skip the topic completely', value: 0 },
      { label: 'Grade everyone harshly without explanation', value: 0 },
    ],
  },
  {
    id: 'J4', section: 'J', sectionLabel: 'Practical Scenarios', type: 'aptitude', required: true,
    text: 'A Bank Manager reviewing a business loan sees weak cash flow alongside promising growth. What matters most?',
    options: [
      { label: 'Checking credit history, collateral, repayment ability, and compliance rules carefully', value: 4, dimensions: { conventional: 2, numericalReasoning: 2 } },
      { label: 'Approving the loan immediately without paperwork', value: 0 },
      { label: 'Refusing every small business without checking financials', value: 1 },
      { label: 'Making decisions purely on personal friendship', value: 0 },
    ],
  },
  {
    id: 'J5', section: 'J', sectionLabel: 'Practical Scenarios', type: 'aptitude', required: true,
    text: 'A Hardware Repair Specialist receives a laptop that does not power on. What is the safest first diagnostic check?',
    options: [
      { label: 'Disconnect power, follow ESD safety, and test charger/power rails step-by-step with a multimeter', value: 4, dimensions: { realistic: 2, handsOn: 2 } },
      { label: 'Immediately replace the motherboard without testing', value: 0 },
      { label: 'Install a new operating system first', value: 0 },
      { label: 'Tap the laptop gently until it turns on', value: 0 },
    ],
  },
  {
    id: 'J6', section: 'J', sectionLabel: 'Practical Scenarios', type: 'aptitude', required: true,
    text: 'During peak dinner service at a hotel, a guest is upset about a room mix-up. What works best in Hospitality?',
    options: [
      { label: 'Listen calmly, apologize sincerely, fix the room issue quickly, and follow up kindly', value: 4, dimensions: { social: 2, enterprising: 2 } },
      { label: 'Argue with the guest about booking policy at the lobby desk', value: 0 },
      { label: 'Tell them to wait until tomorrow morning', value: 0 },
      { label: 'Ask another guest to switch rooms', value: 0 },
    ],
  },
  {
    id: 'J7', section: 'J', sectionLabel: 'Practical Scenarios', type: 'aptitude', required: true,
    text: 'Which realistic challenge is common when starting out as a Content Creator or Freelancer?',
    options: [
      { label: 'Building trust, audience retention, and steady income takes consistent publishing and patience', value: 4, dimensions: { artistic: 1, enterprising: 2 } },
      { label: 'Your very first post always goes viral and replaces a salary overnight', value: 0 },
      { label: 'You never have to manage deadlines, clients, or viewer analytics', value: 0 },
      { label: 'Software automatically writes, edits, and markets everything without effort', value: 0 },
    ],
  },
];

export function getQuestionsBySection(sectionId: string): AssessmentQuestion[] {
  return QUESTIONS.filter((q) => q.section === sectionId);
}

export function getTotalQuestions(): number {
  return QUESTIONS.length;
}
