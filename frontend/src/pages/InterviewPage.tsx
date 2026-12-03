import { useState, useMemo } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { useRoadmapStore } from '../store';
import { CAREERS } from '../data/careers';
import { ChevronDown, ChevronUp, Lightbulb, MessageSquare } from 'lucide-react';
import type { InterviewQuestion } from '../types';

// Built-in interview question bank
const QUESTIONS: InterviewQuestion[] = [
  // ── Software Developer ──────────────────────────────────────────────────────
  { id: 'sw-1', careerId: 'software-developer', question: 'Explain the difference between a stack and a queue.', type: 'technical', difficulty: 'easy', hints: ['Think about the order of insertion and removal.', 'Stack: LIFO. Queue: FIFO.'], modelAnswer: 'A stack follows Last-In-First-Out (LIFO) — the last element added is removed first (like a stack of plates). A queue follows First-In-First-Out (FIFO) — the first element added is removed first (like a line of people). Stacks are used for undo functionality, recursion call management. Queues are used for task scheduling, BFS traversal.', tags: ['data structures'] },
  { id: 'sw-2', careerId: 'software-developer', question: 'What is the difference between GET and POST HTTP methods?', type: 'technical', difficulty: 'easy', hints: ['Think about where data is sent.', 'Which one is cacheable?'], modelAnswer: 'GET requests data from a server and parameters are sent in the URL — they are cacheable, bookmarkable, and idempotent. POST submits data to the server (in the request body) to create or update resources — not cached by default. Use GET for retrieval and POST for mutations.', tags: ['HTTP', 'REST'] },
  { id: 'sw-3', careerId: 'software-developer', question: 'What is object-oriented programming? Name its four pillars.', type: 'technical', difficulty: 'easy', hints: ['Think: Encapsulation, Inheritance, Polymorphism, Abstraction.'], modelAnswer: 'OOP is a programming paradigm that models software around objects with state (data) and behavior (methods). The four pillars are: 1) Encapsulation — bundling data and methods together and hiding internal state. 2) Inheritance — deriving new classes from existing ones. 3) Polymorphism — same interface, different behaviors. 4) Abstraction — exposing only relevant details.', tags: ['OOP'] },
  { id: 'sw-4', careerId: 'software-developer', question: 'Tell me about a time you debugged a difficult problem. What was your process?', type: 'behavioral', difficulty: 'medium', hints: ['Use the STAR method: Situation, Task, Action, Result.', 'Show systematic thinking.'], modelAnswer: 'Use STAR. Describe the context, the bug\'s symptoms, how you isolated the cause (logs, breakpoints, reproducing steps), what you fixed, and what you learned. Emphasise systematic methodology over luck.', tags: ['debugging', 'problem-solving'] },
  { id: 'sw-5', careerId: 'software-developer', question: 'What is Big-O notation and why does it matter?', type: 'technical', difficulty: 'medium', hints: ['Relates to algorithm efficiency.', 'Describes growth rate.'], modelAnswer: 'Big-O notation describes how an algorithm\'s time or space requirements scale with input size. O(1) is constant, O(n) is linear, O(n²) is quadratic. It matters because it helps compare algorithm efficiency and predict performance at scale — an O(n²) algorithm that works for 1000 items may be impossibly slow for 1,000,000.', tags: ['algorithms', 'complexity'] },

  // ── Data Analyst ────────────────────────────────────────────────────────────
  { id: 'da-1', careerId: 'data-analyst', question: 'What is the difference between a primary key and a foreign key in SQL?', type: 'technical', difficulty: 'easy', hints: ['Primary key uniquely identifies a row.', 'Foreign key references another table.'], modelAnswer: 'A primary key uniquely identifies each row in a table — it must be unique and cannot be null. A foreign key is a column (or set of columns) in one table that references the primary key of another table, enforcing referential integrity between the two tables.', tags: ['SQL', 'database'] },
  { id: 'da-2', careerId: 'data-analyst', question: 'Explain the difference between INNER JOIN, LEFT JOIN, and RIGHT JOIN.', type: 'technical', difficulty: 'medium', hints: ['Think about which rows are kept.'], modelAnswer: 'INNER JOIN returns only rows where there is a match in both tables. LEFT JOIN returns all rows from the left table and matching rows from the right (NULL if no match). RIGHT JOIN is the mirror of LEFT JOIN. Use INNER when you need exact matches; use LEFT when you want all records from your base table regardless of whether related data exists.', tags: ['SQL'] },
  { id: 'da-3', careerId: 'data-analyst', question: 'You notice a column has 30% missing values. How do you handle it?', type: 'scenario', difficulty: 'medium', hints: ['Consider imputation, dropping, or flagging.', 'Context matters — why are values missing?'], modelAnswer: 'First understand WHY data is missing (MCAR, MAR, MNAR). Then decide: if the column is not important, drop it. If it matters, impute with mean/median (numerical) or mode/most common (categorical) if missingness is random. For systematic missingness, create a "missing" flag column. Never blindly drop rows without understanding the impact.', tags: ['data cleaning'] },
  { id: 'da-4', careerId: 'data-analyst', question: 'What is the difference between correlation and causation?', type: 'technical', difficulty: 'easy', hints: ['Just because two things happen together doesn\'t mean one causes the other.'], modelAnswer: 'Correlation means two variables move together statistically — when one increases, the other tends to increase (or decrease). Causation means one variable directly causes changes in the other. Correlation does not imply causation — ice cream sales and drowning rates both increase in summer, but ice cream doesn\'t cause drowning (both are caused by hot weather). Causation requires experimental design or causal inference methods.', tags: ['statistics'] },

  // ── UI/UX Designer ──────────────────────────────────────────────────────────
  { id: 'ux-1', careerId: 'ui-ux-designer', question: 'What is the difference between UX and UI design?', type: 'technical', difficulty: 'easy', hints: ['UX = experience, UI = interface visuals.'], modelAnswer: 'UX (User Experience) design focuses on the overall feel of a product — usability, flow, information architecture, and how users accomplish goals. UI (User Interface) design focuses on the visual layer — colors, typography, icons, button styles, and layout. Good UX without good UI feels functional but ugly; good UI without good UX looks beautiful but is confusing to use.', tags: ['fundamentals'] },
  { id: 'ux-2', careerId: 'ui-ux-designer', question: 'Walk me through your design process for a new feature.', type: 'behavioral', difficulty: 'medium', hints: ['Research → Define → Ideate → Prototype → Test → Iterate.'], modelAnswer: 'Start with user research (interviews, surveys, analytics). Define the problem clearly. Ideate solutions (wireframes, sketches). Create interactive prototypes. Conduct usability testing with real users. Iterate based on findings. Hand off to developers with detailed specs. The process is never linear — be ready to loop back.', tags: ['design process'] },

  // ── Behavioral (all careers) ──────────────────────────────────────────────
  { id: 'beh-1', careerId: 'all', question: 'Tell me about yourself.', type: 'hr', difficulty: 'easy', hints: ['Keep it professional and relevant.', 'Past → Present → Future structure works well.'], modelAnswer: 'Structure: 1) Brief educational/professional background, 2) Key skills relevant to the role, 3) Why you\'re interested in this position. Keep it under 2 minutes. Don\'t recite your CV verbatim — highlight the story behind it.', tags: ['introduction'] },
  { id: 'beh-2', careerId: 'all', question: 'Where do you see yourself in 5 years?', type: 'hr', difficulty: 'easy', hints: ['Show ambition but be realistic.', 'Align with the company\'s growth.'], modelAnswer: 'Focus on skill growth and contribution rather than specific titles. Example: "I want to deepen my expertise in [relevant skill], take on increasing responsibility, and ideally be contributing to more complex, high-impact projects. I\'m excited about growing with an organisation where my contributions can compound."', tags: ['career goals'] },
  { id: 'beh-3', careerId: 'all', question: 'Describe a time you had to meet a tight deadline. How did you manage it?', type: 'behavioral', difficulty: 'medium', hints: ['STAR method.', 'Focus on prioritisation and communication.'], modelAnswer: 'Use STAR. Key points: how you prioritised tasks, communicated expectations, managed your time, and what you delivered. Even if you didn\'t meet the deadline perfectly, show what you learned and how you\'d handle it differently.', tags: ['time management', 'pressure'] },
  { id: 'beh-4', careerId: 'all', question: 'What is your biggest weakness?', type: 'hr', difficulty: 'medium', hints: ['Be honest but show self-awareness and growth.', 'Don\'t say "I work too hard."'], modelAnswer: 'Choose a real weakness that is not a core requirement of the role, and pair it with specific steps you\'re taking to address it. Example: "I sometimes spend too long perfecting details before shipping. I\'ve been working on setting time-boxes for tasks and using done-is-better-than-perfect frameworks to ship faster."', tags: ['self-awareness'] },
  { id: 'beh-5', careerId: 'all', question: 'Why do you want to work in this field?', type: 'hr', difficulty: 'easy', hints: ['Be genuine — connect to your actual interests.'], modelAnswer: 'Share a genuine reason rooted in your interests, values, or a specific experience that drew you to the field. Interviewers can spot generic answers. Show enthusiasm and demonstrate you understand what the work actually involves day-to-day.', tags: ['motivation'] },
];

type FilterType = 'all' | 'technical' | 'behavioral' | 'hr' | 'scenario' | 'aptitude';
type FilterDiff = 'all' | 'easy' | 'medium' | 'hard';

export default function InterviewPage() {
  const { userRoadmap } = useRoadmapStore();
  const careerId = userRoadmap?.selectedCareerId;
  const career = careerId ? CAREERS.find((c) => c.id === careerId) : null;

  const [filterType, setFilterType] = useState<FilterType>('all');
  const [filterDiff, setFilterDiff] = useState<FilterDiff>('all');
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    return QUESTIONS.filter((q) => {
      const careerMatch = !careerId || q.careerId === careerId || q.careerId === 'all';
      const typeMatch = filterType === 'all' || q.type === filterType;
      const diffMatch = filterDiff === 'all' || q.difficulty === filterDiff;
      return careerMatch && typeMatch && diffMatch;
    });
  }, [careerId, filterType, filterDiff]);

  const toggle = (id: string) => setExpanded((prev) => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });

  const reveal = (id: string) => setRevealed((prev) => new Set(prev).add(id));

  const typeBadgeColor: Record<string, any> = {
    technical: 'primary', behavioral: 'success', hr: 'warning', scenario: 'default', aptitude: 'danger',
  };
  const diffBadgeColor: Record<string, any> = { easy: 'success', medium: 'warning', hard: 'danger' };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Interview Preparation</h1>
        <p className="text-slate-500 mt-1">
          Practice interview questions{career ? ` for ${career.title}` : ''} with hints and model answers.
        </p>
      </div>

      {/* Filters */}
      <Card padding="sm">
        <div className="flex flex-wrap gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'technical', 'behavioral', 'hr', 'scenario'] as FilterType[]).map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${filterType === t ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'easy', 'medium', 'hard'] as FilterDiff[]).map((d) => (
              <button
                key={d}
                onClick={() => setFilterDiff(d)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${filterDiff === d ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {d}
              </button>
            ))}
          </div>
          <span className="ml-auto text-sm text-slate-400 self-center">{filtered.length} questions</span>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<MessageSquare className="w-8 h-8 text-primary-400" />}
          title="No questions match your filters"
          description="Try changing the type or difficulty filter."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((q) => (
            <Card key={q.id} padding="none" className="overflow-hidden">
              <button
                className="w-full text-left p-5 flex items-start justify-between gap-4 hover:bg-slate-50 transition-colors"
                onClick={() => toggle(q.id)}
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Badge variant={typeBadgeColor[q.type]} size="sm">{q.type}</Badge>
                    <Badge variant={diffBadgeColor[q.difficulty]} size="sm">{q.difficulty}</Badge>
                    {q.tags.map((tag, i) => (
                      <span key={i} className="text-xs text-slate-400">#{tag}</span>
                    ))}
                  </div>
                  <p className="font-semibold text-slate-900">{q.question}</p>
                </div>
                {expanded.has(q.id) ? <ChevronUp className="w-4 h-4 text-slate-400 flex-shrink-0 mt-1" /> : <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0 mt-1" />}
              </button>

              {expanded.has(q.id) && (
                <div className="border-t border-slate-100 p-5 space-y-4">
                  {/* Hints */}
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-amber-700 font-semibold text-sm mb-2">
                      <Lightbulb className="w-4 h-4" /> Hints
                    </div>
                    <ul className="space-y-1">
                      {q.hints.map((h, i) => (
                        <li key={i} className="text-sm text-amber-800 flex items-start gap-2">
                          <span className="text-amber-400 mt-0.5">→</span> {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Model answer */}
                  {revealed.has(q.id) ? (
                    <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                      <div className="text-green-700 font-semibold text-sm mb-2">Model Answer</div>
                      <p className="text-sm text-green-900 leading-relaxed">{q.modelAnswer}</p>
                    </div>
                  ) : (
                    <Button variant="outline" size="sm" onClick={() => reveal(q.id)}>
                      Reveal Model Answer
                    </Button>
                  )}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
