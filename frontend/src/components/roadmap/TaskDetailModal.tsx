import { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  CheckCircle2, ArrowRight, Wrench, BookOpen, Calendar, HelpCircle, Play
} from 'lucide-react';
import type { Task, UserTask } from '../../types';

interface TaskDetailModalProps {
  task: Task | null;
  progress?: UserTask;
  allTasks: Task[];
  taskProgressMap: Record<string, UserTask>;
  onClose: () => void;
  onSaveNotes: (taskId: string, notes: string) => void;
  onReschedule?: (taskId: string, newDate: string) => void;
  onComplete: (task: Task, score?: number, notes?: string) => void;
}

export function TaskDetailModal({
  task,
  progress,
  allTasks,
  taskProgressMap,
  onClose,
  onSaveNotes,
  onReschedule,
  onComplete,
}: TaskDetailModalProps) {
  const [notes, setNotes] = useState(progress?.notes ?? '');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setNotes(progress?.notes ?? '');
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [task?.id, progress?.notes]);

  if (!task) return null;

  const isCompleted = progress?.status === 'completed';
  const prereqTasks = (task.prerequisites ?? [])
    .map((pid) => allTasks.find((t) => t.id === pid))
    .filter((t): t is Task => Boolean(t));

  const quizQs = task.quizQuestions ?? [];
  const hasQuiz = Boolean(task.hasQuiz && quizQs.length > 0);
  const allQuizAnswered = !hasQuiz || quizQs.every((q) => quizAnswers[q.id] !== undefined);
  const quizCorrectCount = hasQuiz
    ? quizQs.filter((q) => quizAnswers[q.id] === q.correctIndex).length
    : 0;
  const computedQuizScore = hasQuiz && quizQs.length > 0
    ? Math.round((quizCorrectCount / quizQs.length) * 100)
    : undefined;

  const handleClose = () => {
    if (notes !== (progress?.notes ?? '')) {
      onSaveNotes(task.id, notes);
    }
    onClose();
  };

  const handleCompleteClick = () => {
    if (hasQuiz && !quizSubmitted && allQuizAnswered) {
      setQuizSubmitted(true);
    }
    onComplete(task, computedQuizScore ?? progress?.score, notes);
  };

  const tomorrowISO = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  })();

  return (
    <Modal
      open={Boolean(task)}
      onClose={handleClose}
      title={task.title}
      size="lg"
      footer={
        <div className="flex flex-wrap gap-3 justify-between items-center">
          <Button variant="ghost" size="sm" onClick={handleClose}>
            Save & Close
          </Button>
          <div className="flex items-center gap-2">
            {onReschedule && !isCompleted && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onReschedule(task.id, tomorrowISO)}
                icon={<Calendar className="w-3.5 h-3.5" />}
              >
                Move to Tomorrow
              </Button>
            )}
            <Button
              onClick={handleCompleteClick}
              disabled={isCompleted}
              icon={<CheckCircle2 className="w-4 h-4" />}
            >
              {isCompleted ? 'Completed' : `Mark Complete (+${task.xpReward} XP)`}
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Status & metadata badges */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="primary">Phase {task.phase} · {task.module}</Badge>
          <Badge variant={task.difficulty === 'beginner' ? 'success' : task.difficulty === 'intermediate' ? 'warning' : 'danger'}>
            {task.difficulty}
          </Badge>
          <Badge variant="default">{task.estimatedMinutes} min estimated</Badge>
          {task.scheduledDate && <Badge variant="info">Scheduled: {task.scheduledDate}</Badge>}
          <Badge variant={isCompleted ? 'success' : progress?.status === 'in_progress' ? 'primary' : 'default'}>
            Status: {(progress?.status ?? 'not_started').replace('_', ' ')}
          </Badge>
        </div>

        {/* Learning Objective */}
        <div className="bg-primary-50 border border-primary-100 rounded-xl p-4">
          <div className="text-xs font-bold uppercase text-primary-700 mb-1">Learning Objective</div>
          <p className="text-sm text-slate-700">{task.objective}</p>
        </div>

        {/* Topics & Required Tools */}
        <div className="grid sm:grid-cols-2 gap-4">
          {task.topics && task.topics.length > 0 && (
            <div className="bg-slate-50 rounded-xl p-3.5">
              <div className="text-xs font-bold uppercase text-slate-500 mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-primary-500" /> Topics Covered
              </div>
              <div className="flex flex-wrap gap-1.5">
                {task.topics.map((tp) => <Badge key={tp} variant="default" size="sm">{tp}</Badge>)}
              </div>
            </div>
          )}
          {task.requiredTools && task.requiredTools.length > 0 && (
            <div className="bg-slate-50 rounded-xl p-3.5">
              <div className="text-xs font-bold uppercase text-slate-500 mb-2 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-primary-500" /> Required Tools
              </div>
              <div className="flex flex-wrap gap-1.5">
                {task.requiredTools.map((tool) => <Badge key={tool} variant="info" size="sm">{tool}</Badge>)}
              </div>
            </div>
          )}
        </div>

        {/* Prerequisites */}
        {prereqTasks.length > 0 && (
          <div>
            <h4 className="font-semibold text-slate-800 mb-2 text-sm">Prerequisites</h4>
            <div className="flex flex-wrap gap-2">
              {prereqTasks.map((pt) => {
                const ptDone = taskProgressMap[pt.id]?.status === 'completed';
                return (
                  <Badge key={pt.id} variant={ptDone ? 'success' : 'warning'} size="sm">
                    {ptDone ? '✓ ' : 'Pending: '}{pt.title}
                  </Badge>
                );
              })}
            </div>
          </div>
        )}

        {/* Step-by-Step Instructions */}
        <div>
          <h4 className="font-semibold text-slate-800 mb-2.5 text-sm">Step-by-Step Instructions</h4>
          <ol className="space-y-2">
            {task.instructions.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-600">
                <span className="w-5 h-5 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Practical Activity */}
        {task.practicalActivity && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="text-xs font-bold uppercase text-emerald-700 mb-1 flex items-center gap-1.5">
              <Play className="w-3.5 h-3.5" /> Practical Activity
            </div>
            <p className="text-sm text-emerald-900">{task.practicalActivity}</p>
          </div>
        )}

        {/* Deliverable & Completion Criteria */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-slate-50 rounded-xl p-4">
            <div className="text-xs font-bold uppercase text-slate-500 mb-1">Expected Deliverable</div>
            <p className="text-sm text-slate-700">{task.deliverable}</p>
          </div>
          {task.completionCriteria.length > 0 && (
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="text-xs font-bold uppercase text-slate-500 mb-1.5">Completion Criteria</div>
              <ul className="space-y-1">
                {task.completionCriteria.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Learning Resources */}
        {task.resources.length > 0 && (
          <div>
            <h4 className="font-semibold text-slate-800 mb-2 text-sm">Learning Resources</h4>
            <div className="space-y-1.5">
              {task.resources.map((r, i) => (
                <a
                  key={i}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary-600 hover:underline"
                >
                  <ArrowRight className="w-3 h-3 flex-shrink-0" />
                  <span>{r.title}</span>
                  <Badge variant={r.free ? 'success' : 'warning'} size="sm">
                    {r.free ? 'Free' : 'Paid'}
                  </Badge>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Mini Quiz */}
        {hasQuiz && (
          <div className="border border-primary-200 bg-primary-50/40 rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-primary-600" /> Knowledge Check Quiz
              </h4>
              {quizSubmitted && computedQuizScore !== undefined && (
                <Badge variant={computedQuizScore >= 50 ? 'success' : 'warning'}>
                  Score: {quizCorrectCount}/{quizQs.length} ({computedQuizScore}%)
                </Badge>
              )}
            </div>
            {quizQs.map((q, qi) => (
              <div key={q.id} className="space-y-2">
                <p className="text-sm font-medium text-slate-800">{qi + 1}. {q.question}</p>
                <div className="space-y-1.5">
                  {q.options.map((opt, oi) => {
                    const selected = quizAnswers[q.id] === oi;
                    let cls = 'w-full text-left px-3 py-2 rounded-lg border text-xs font-medium transition-colors ';
                    if (!quizSubmitted) {
                      cls += selected ? 'border-primary-500 bg-primary-100 text-primary-900' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700';
                    } else if (oi === q.correctIndex) {
                      cls += 'border-emerald-400 bg-emerald-50 text-emerald-800';
                    } else if (selected) {
                      cls += 'border-red-400 bg-red-50 text-red-700';
                    } else {
                      cls += 'border-slate-200 bg-white text-slate-400';
                    }
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                        className={cls}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p className="text-xs text-slate-600 bg-white border border-slate-200 rounded-lg p-2">
                    {q.explanation}
                  </p>
                )}
              </div>
            ))}
            {!quizSubmitted && (
              <Button
                size="sm"
                variant="secondary"
                disabled={!allQuizAnswered}
                onClick={() => setQuizSubmitted(true)}
              >
                Check Quiz Answers
              </Button>
            )}
          </div>
        )}

        {/* Notes */}
        <div>
          <h4 className="font-semibold text-slate-800 mb-2 text-sm">My Learning Notes</h4>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write key takeaways, links, or questions here (saved automatically in browser)..."
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
          />
        </div>
      </div>
    </Modal>
  );
}
