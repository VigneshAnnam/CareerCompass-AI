import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CAREERS } from '../data/careers';
import { useAssessmentStore, useProfileStore } from '../store';
import { computeCareerMatches } from '../lib/scoring';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CheckCircle2, XCircle, ArrowRight, Trophy } from 'lucide-react';

interface TrialQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const TRIAL_QUESTIONS: Record<string, TrialQuestion[]> = {
  'software-developer': [
    { id: 'sw-t1', question: 'You need to store a list of student names that may change frequently. Which data structure fits best?', options: ['Array / List', 'Stack', 'Hash Map', 'Binary Tree'], correctIndex: 0, explanation: 'Arrays/Lists are ideal for ordered, mutable collections. You can add, remove, and iterate easily.' },
    { id: 'sw-t2', question: 'A user reports a bug: "clicking Save does nothing." What is your first step?', options: ['Rewrite the Save function', 'Open browser DevTools and check the console for errors', 'Ask the user to restart the browser', 'Delete all cache files'], correctIndex: 1, explanation: 'DevTools console shows JavaScript errors immediately — this is always the first diagnostic step.' },
    { id: 'sw-t3', question: 'Which of these is a valid reason to write a function instead of copy-pasting code?', options: ['Functions run faster', 'To avoid repeating the same logic in multiple places', 'Functions use less memory', 'Only experienced developers write functions'], correctIndex: 1, explanation: 'The DRY principle (Don\'t Repeat Yourself) is a core principle — functions centralise logic so a fix in one place applies everywhere.' },
    { id: 'sw-t4', question: 'You are asked to pick a Git workflow for a team of 5 developers. What do you suggest?', options: ['Everyone commits directly to main', 'Feature branches with pull requests and code review', 'One person manages all commits', 'Use FTP instead of Git'], correctIndex: 1, explanation: 'Feature branches + PRs allow parallel work, code review, and a stable main branch.' },
    { id: 'sw-t5', question: 'Your API endpoint takes 8 seconds to respond. What is the most likely cause to investigate first?', options: ['The server is too old', 'A slow database query', 'The network cable is loose', 'React is not installed'], correctIndex: 1, explanation: 'Slow database queries are the #1 cause of slow API responses. Check query plans and indexes first.' },
  ],
  'data-analyst': [
    { id: 'da-t1', question: 'A dataset has 10,000 rows. Column "age" has 2,000 null values. What is the best first action?', options: ['Delete all rows with nulls', 'Understand WHY values are missing before deciding', 'Fill all nulls with 0', 'Remove the column'], correctIndex: 1, explanation: 'Understanding the reason for missingness (MCAR/MAR/MNAR) determines the right imputation strategy.' },
    { id: 'da-t2', question: 'You want all customers who bought more than 3 products last month. Which SQL clause is needed?', options: ['WHERE', 'HAVING', 'GROUP BY only', 'ORDER BY'], correctIndex: 1, explanation: 'HAVING filters after aggregation. WHERE filters individual rows — you need GROUP BY + HAVING COUNT > 3.' },
    { id: 'da-t3', question: 'Sales went up 40% in December. A stakeholder says "our marketing caused this." What do you say?', options: ['Agree — 40% is a lot', 'That\'s possible but December is usually peak season for most businesses — we need to compare year-over-year', 'Disagree without evidence', 'Ask them to provide the marketing budget'], correctIndex: 1, explanation: 'Seasonality is a major confounding factor. Always compare year-over-year before attributing changes to interventions.' },
    { id: 'da-t4', question: 'Which chart type is best for showing how a quantity changes over time?', options: ['Pie chart', 'Bar chart', 'Line chart', 'Scatter plot'], correctIndex: 2, explanation: 'Line charts show trends over continuous time effectively. Pie charts are for proportions, not trends.' },
    { id: 'da-t5', question: 'Two variables have a correlation of 0.95. What does this mean?', options: ['One causes the other', 'They move together very strongly, but causation is not confirmed', 'They are identical', 'The analysis is incorrect'], correctIndex: 1, explanation: 'High correlation means strong statistical co-movement. Causation requires experimental design — correlation alone is not sufficient.' },
  ],
  'ui-ux-designer': [
    { id: 'ux-t1', question: 'Users frequently click the wrong button on a checkout page. What is the best UX fix?', options: ['Add more text explaining the buttons', 'Increase visual contrast and size of the primary CTA; move secondary action further away', 'Remove all buttons and use voice commands', 'Make both buttons the same color'], correctIndex: 1, explanation: 'Visual hierarchy — size, color, and placement — guides users to the correct action without reading.' },
    { id: 'ux-t2', question: 'You are designing a mobile app form with 12 fields. What should you do?', options: ['Show all 12 fields on one screen', 'Break it into 3-4 steps with a progress indicator', 'Remove the form entirely', 'Use a table layout'], correctIndex: 1, explanation: 'Multi-step forms reduce cognitive load and improve completion rates on mobile screens.' },
    { id: 'ux-t3', question: 'What is the purpose of a wireframe in the design process?', options: ['To deliver the final visual design', 'To map layout and structure before adding visual styling', 'To test color contrast', 'To write code'], correctIndex: 1, explanation: 'Wireframes define structure and user flow cheaply before investing in visual design or development.' },
    { id: 'ux-t4', question: 'A user says they "love how the app looks" but cannot complete a purchase. What is the core problem?', options: ['The app needs a redesign', 'UI is good but UX is broken — the flow is unclear', 'The user is wrong', 'Add more animations'], correctIndex: 1, explanation: 'UX (usability, flow) is separate from UI (visuals). Great UI does not guarantee great UX.' },
    { id: 'ux-t5', question: 'Which usability method gives the most direct insight into real user behaviour?', options: ['Designer review', 'Moderated usability testing with real users', 'Sending a survey', 'Looking at competitor apps'], correctIndex: 1, explanation: 'Watching real users try to complete tasks reveals issues that designers and surveys often miss.' },
  ],
};

const DEFAULT_QUESTIONS: TrialQuestion[] = [
  { id: 'gen-1', question: 'You are starting a new project. What is your first step?', options: ['Write all the code immediately', 'Plan the requirements and structure first', 'Google similar projects', 'Skip planning and start designing'], correctIndex: 1, explanation: 'Planning and understanding requirements before execution prevents expensive rework later.' },
  { id: 'gen-2', question: 'A deadline is tomorrow but you discover a critical bug. What do you do?', options: ['Ignore it and ship', 'Communicate immediately with stakeholders and prioritise the fix', 'Postpone the entire project without telling anyone', 'Ask a colleague to fix it without context'], correctIndex: 1, explanation: 'Transparent communication + fast prioritisation is the professional response to deadline pressure.' },
  { id: 'gen-3', question: 'You receive feedback that your work needs major changes. How do you respond?', options: ['Reject the feedback', 'Understand the feedback, ask clarifying questions, and revise', 'Redo the work without asking questions', 'Escalate to management'], correctIndex: 1, explanation: 'Asking clarifying questions ensures the revision actually solves the problem — not just changes it.' },
  { id: 'gen-4', question: 'Your team disagrees on an approach. What is the best way to resolve it?', options: ['The most senior person always wins', 'Present data or prototypes to objectively evaluate options', 'Flip a coin', 'Do both approaches simultaneously'], correctIndex: 1, explanation: 'Data and prototypes remove subjective bias from technical decisions and align the team.' },
  { id: 'gen-5', question: 'You finish a task early. What do you do?', options: ['Wait for the next deadline', 'Review your work, improve quality, or help teammates', 'Take the rest of the day off', 'Start a completely different project'], correctIndex: 1, explanation: 'Using buffer time for quality review or helping the team is a hallmark of high-performing professionals.' },
];

export default function CareerTrialPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const career = id ? CAREERS.find((c) => c.id === id) : null;
  const questions = (id && TRIAL_QUESTIONS[id]) ? TRIAL_QUESTIONS[id] : DEFAULT_QUESTIONS;
  const { assessment, dimensionScores, trialScores, weights, setTrialScore, setCareerMatches } = useAssessmentStore();
  const { profile } = useProfileStore();

  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<{ correct: boolean }[]>([]);
  const [done, setDone] = useState(false);

  const q = questions[currentQ];
  const score = answers.filter((a) => a.correct).length;

  const handleSelect = (idx: number) => {
    if (revealed) return;
    setSelected(idx);
    setRevealed(true);
  };

  const handleNext = () => {
    if (selected === null) return;
    const correct = selected === q.correctIndex;
    const updatedAnswers = [...answers, { correct }];
    setAnswers(updatedAnswers);

    if (currentQ + 1 >= questions.length) {
      const correctTotal = updatedAnswers.filter((a) => a.correct).length;
      const computedScore = Math.round((correctTotal / questions.length) * 100);
      if (career) {
        setTrialScore(career.id, computedScore);
        if (assessment.isComplete && dimensionScores) {
          const nextMatches = computeCareerMatches(dimensionScores, profile, {
            weights,
            trialScores: { ...trialScores, [career.id]: computedScore },
            answers: assessment.answers,
          });
          setCareerMatches(nextMatches);
        }
      }
      setDone(true);
    } else {
      setCurrentQ((n) => n + 1);
      setSelected(null);
      setRevealed(false);
    }
  };

  const finalScore = Math.round((score / questions.length) * 100);
  const rating = finalScore >= 80 ? 'Excellent' : finalScore >= 60 ? 'Good' : finalScore >= 40 ? 'Developing' : 'Keep Learning';
  const ratingColor = finalScore >= 80 ? 'text-green-600' : finalScore >= 60 ? 'text-primary-600' : finalScore >= 40 ? 'text-amber-600' : 'text-red-500';

  if (done) {
    return (
      <div className="max-w-xl mx-auto space-y-6 animate-fade-in">
        <Card className="text-center py-8">
          <Trophy className="w-14 h-14 text-amber-400 mx-auto mb-4" />
          <h1 className="text-2xl font-black text-slate-900 mb-1">Trial Complete!</h1>
          <p className="text-slate-500 mb-6">Career Simulation — {career?.title ?? 'General'}</p>

          <div className={`text-5xl font-black mb-2 ${ratingColor}`}>{finalScore}%</div>
          <div className={`text-lg font-bold mb-6 ${ratingColor}`}>{rating}</div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 rounded-xl p-3">
              <div className="text-2xl font-black text-green-600">{score}</div>
              <div className="text-xs text-green-700">Correct</div>
            </div>
            <div className="bg-red-50 rounded-xl p-3">
              <div className="text-2xl font-black text-red-500">{questions.length - score}</div>
              <div className="text-xs text-red-600">Incorrect</div>
            </div>
            <div className="bg-primary-50 rounded-xl p-3">
              <div className="text-2xl font-black text-primary-600">{questions.length}</div>
              <div className="text-xs text-primary-700">Total</div>
            </div>
          </div>

          <p className="text-sm text-slate-600 mb-6">
            {finalScore >= 60
              ? `Great work! You show real aptitude for ${career?.title ?? 'this career'}. Keep building on this foundation.`
              : `This trial shows areas to improve. The roadmap will guide you through building these skills step by step.`}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {career && (
              <Button onClick={() => navigate(`/careers/${career.id}`)}>
                View {career.title} Career
              </Button>
            )}
            <Button variant="outline" onClick={() => navigate('/careers')}>
              Explore More Careers
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>← Back</Button>
        <h1 className="text-2xl font-black text-slate-900 mt-2">
          Career Simulation — {career?.title ?? 'General'}
        </h1>
        <p className="text-slate-500 mt-1 text-sm">
          Answer 5 scenario-based questions to get a feel for this career's challenges.
        </p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-slate-600">Question {currentQ + 1} of {questions.length}</span>
        <ProgressBar value={((currentQ) / questions.length) * 100} className="flex-1" />
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="primary" size="sm">Scenario {currentQ + 1}</Badge>
        </div>

        <h2 className="text-lg font-bold text-slate-900 mb-6">{q.question}</h2>

        <div className="space-y-3 mb-6">
          {q.options.map((opt, i) => {
            let cls = 'w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ';
            if (!revealed) {
              cls += selected === i
                ? 'border-primary-500 bg-primary-50 text-primary-800'
                : 'border-slate-200 hover:border-primary-300 hover:bg-primary-50 text-slate-700';
            } else {
              if (i === q.correctIndex) cls += 'border-green-400 bg-green-50 text-green-800';
              else if (i === selected && i !== q.correctIndex) cls += 'border-red-400 bg-red-50 text-red-700';
              else cls += 'border-slate-100 text-slate-400';
            }
            return (
              <button key={i} className={cls} onClick={() => handleSelect(i)} disabled={revealed}>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full border flex-shrink-0 flex items-center justify-center text-xs font-bold border-current">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                  {revealed && i === q.correctIndex && <CheckCircle2 className="w-4 h-4 text-green-500 ml-auto" />}
                  {revealed && i === selected && i !== q.correctIndex && <XCircle className="w-4 h-4 text-red-500 ml-auto" />}
                </div>
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mb-5">
            <div className="flex items-center gap-2 mb-1">
              {selected === q.correctIndex
                ? <><CheckCircle2 className="w-4 h-4 text-green-500" /> <span className="text-green-700 font-semibold text-sm">Correct!</span></>
                : <><XCircle className="w-4 h-4 text-red-500" /> <span className="text-red-600 font-semibold text-sm">Incorrect</span></>}
            </div>
            <p className="text-sm text-slate-700">{q.explanation}</p>
          </div>
        )}

        <Button
          onClick={handleNext}
          disabled={!revealed}
          icon={<ArrowRight className="w-4 h-4" />}
          className="w-full"
        >
          {currentQ + 1 >= questions.length ? 'View Results' : 'Next Question'}
        </Button>
      </Card>
    </div>
  );
}
