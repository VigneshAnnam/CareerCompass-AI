import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRoadmapStore } from '../store';
import { getAllTasks } from '../data/roadmaps';
import { RoadmapSetupWizard } from '../components/roadmap/RoadmapSetupWizard';
import { TaskDetailModal } from '../components/roadmap/TaskDetailModal';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState } from '../components/ui/EmptyState';
import {
  Map, CheckCircle2, Clock, ChevronDown, Calendar,
  Zap, BookOpen, Lock, PlayCircle, Target, SlidersHorizontal, RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';
import type { Task } from '../types';

export default function RoadmapPage() {
  const navigate = useNavigate();
  const {
    selectedCareerId, userRoadmap,
    completeTask, updateTaskStatus, saveTaskNotes,
    rescheduleMissedTasks, rescheduleTask,
    addXp, updateStreak, saveRoadmap,
  } = useRoadmapStore();
  const [expandedPhase, setExpandedPhase] = useState<number>(1);
  const [taskModal, setTaskModal] = useState<Task | null>(null);
  const [showSetup, setShowSetup] = useState(false);

  // Career selected, roadmap not yet generated -> collect 9 personalization inputs!
  if (!userRoadmap && selectedCareerId) {
    return (
      <div className="space-y-6 animate-fade-in">
        <RoadmapSetupWizard initialCareerId={selectedCareerId} />
      </div>
    );
  }

  if (showSetup) {
    return (
      <div className="space-y-6 animate-fade-in">
        <RoadmapSetupWizard
          initialCareerId={userRoadmap?.selectedCareerId ?? selectedCareerId ?? undefined}
          onGenerated={() => setShowSetup(false)}
          onCancel={() => setShowSetup(false)}
        />
      </div>
    );
  }

  if (!userRoadmap) {
    return (
      <EmptyState
        icon={<Map className="w-16 h-16" />}
        title="No career roadmap generated yet"
        description="Choose a career from the Career Explorer or configure a personalized roadmap below."
        action={{ label: 'Configure Personalized Roadmap', onClick: () => setShowSetup(true) }}
        className="mt-12"
      />
    );
  }

  const { roadmap, taskProgress, config } = userRoadmap;
  const allTasks = getAllTasks(roadmap);
  const completedCount = Object.values(taskProgress).filter((t) => t.status === 'completed').length;
  const totalPct = allTasks.length > 0 ? Math.round((completedCount / allTasks.length) * 100) : 0;

  const todayStr = new Date().toISOString().slice(0, 10);
  const missedCount = allTasks.filter(
    (t) => taskProgress[t.id]?.status !== 'completed' && t.scheduledDate && t.scheduledDate < todayStr
  ).length;

  const handleStartTask = (task: Task) => {
    const existing = taskProgress[task.id]?.status;
    if (!existing || existing === 'not_started') {
      updateTaskStatus(task.id, 'in_progress');
    }
    setTaskModal(task);
  };

  const handleCompleteTask = async (task: Task, score?: number, notes?: string) => {
    if (taskProgress[task.id]?.status === 'completed') return;
    completeTask(task.id, score, notes);
    addXp(task.xpReward);
    updateStreak();
    await saveRoadmap();
    setTaskModal(null);
    toast.success(`Task complete! +${task.xpReward} XP earned and skills updated.`);
  };

  const handleRescheduleMissed = async () => {
    const shifted = rescheduleMissedTasks();
    if (shifted > 0) {
      await saveRoadmap();
      toast.success(`Rescheduled ${shifted} missed task${shifted > 1 ? 's' : ''} starting today without losing any progress.`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-6 text-white">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-primary-200 text-sm mb-1">Personalized Learning Roadmap</div>
            <h1 className="text-2xl font-bold mb-1">{roadmap.careerTitle} Path</h1>
            <p className="text-primary-100 text-sm">
              {roadmap.phases.length} phases · {allTasks.length} tasks · ~{roadmap.totalWeeks} weeks
              {config ? ` · ${config.dailyHours}h/day × ${config.daysPerWeek}d/wk` : ''}
            </p>
            {userRoadmap.targetDate && (
              <p className="text-primary-200 text-xs mt-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Target completion: {userRoadmap.targetDate}
              </p>
            )}
          </div>
          <div className="text-right">
            <div className="text-3xl font-black">{totalPct}%</div>
            <div className="text-primary-200 text-sm">{completedCount}/{allTasks.length} tasks done</div>
            <div className="mt-3 flex gap-2 justify-end flex-wrap">
              <Button size="sm" variant="secondary" onClick={() => setShowSetup(true)} icon={<SlidersHorizontal className="w-3.5 h-3.5" />}>
                Customize / Switch Career
              </Button>
              <Button size="sm" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20" onClick={() => navigate('/tasks')}>
                Daily Task View
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
          <div className="h-full bg-white rounded-full transition-all duration-700" style={{ width: `${totalPct}%` }} />
        </div>
      </div>

      {/* Missed Tasks Reschedule Alert */}
      {missedCount > 0 && (
        <Card padding="sm" className="bg-amber-50 border-amber-200 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-amber-900">
            <strong>{missedCount} missed task{missedCount > 1 ? 's' : ''}</strong> scheduled before today. Reschedule them cleanly from today without losing completed work.
          </div>
          <Button size="sm" variant="secondary" onClick={handleRescheduleMissed} icon={<RefreshCw className="w-3.5 h-3.5" />}>
            Reschedule Missed Tasks
          </Button>
        </Card>
      )}

      {/* Phase list */}
      <div className="space-y-4">
        {roadmap.phases.map((phase) => {
          const phaseTasks = phase.tasks;
          const doneTasks = phaseTasks.filter((t) => taskProgress[t.id]?.status === 'completed').length;
          const phasePct = phaseTasks.length > 0 ? Math.round((doneTasks / phaseTasks.length) * 100) : 0;
          const isExpanded = expandedPhase === phase.phase;
          const isLocked = phase.phase > 1 && (() => {
            const prevPhase = roadmap.phases.find((p) => p.phase === phase.phase - 1);
            if (!prevPhase) return false;
            const prevDone = prevPhase.tasks.filter((t) => taskProgress[t.id]?.status === 'completed').length;
            return prevDone < Math.ceil(prevPhase.tasks.length * 0.5);
          })();

          return (
            <Card key={phase.id} padding="none" className="overflow-hidden">
              <button
                className={`w-full flex items-center gap-4 p-5 text-left transition-colors ${isExpanded ? 'bg-primary-50' : 'hover:bg-slate-50'} ${isLocked ? 'opacity-60' : ''}`}
                onClick={() => !isLocked && setExpandedPhase(isExpanded ? 0 : phase.phase)}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${phasePct === 100 ? 'bg-emerald-100 text-emerald-700' : isExpanded ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                  {phasePct === 100 ? <CheckCircle2 className="w-5 h-5" /> : isLocked ? <Lock className="w-4 h-4" /> : phase.phase}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-900">Phase {phase.phase}: {phase.title}</span>
                    {phasePct === 100 && <Badge variant="success">Complete</Badge>}
                    {isLocked && <Badge variant="default">Complete 50% of Phase {phase.phase - 1} to unlock</Badge>}
                  </div>
                  <div className="text-sm text-slate-500 mt-0.5">{phase.description}</div>
                  {phase.modules && phase.modules.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {phase.modules.map((m) => <Badge key={m} variant="default" size="sm">{m}</Badge>)}
                    </div>
                  )}
                  <div className="flex items-center gap-3 mt-2">
                    <ProgressBar value={phasePct} max={100} size="sm" className="w-24" />
                    <span className="text-xs text-slate-500">{doneTasks}/{phaseTasks.length} tasks</span>
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" />{phase.duration}</span>
                  </div>
                </div>
                <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
              </button>

              {isExpanded && !isLocked && (
                <div className="border-t border-slate-100">
                  {/* Milestone */}
                  <div className="mx-5 my-3 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2">
                    <Target className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-amber-800">Milestone: </span>
                      <span className="text-xs text-amber-700">{phase.milestoneTitle} — {phase.milestoneDescription}</span>
                    </div>
                  </div>

                  {/* Tasks */}
                  <div className="p-5 space-y-3 pt-0">
                    {phaseTasks.map((task) => {
                      const prog = taskProgress[task.id];
                      const done = prog?.status === 'completed';
                      const inProgress = prog?.status === 'in_progress';
                      const missed = !done && task.scheduledDate && task.scheduledDate < todayStr;

                      return (
                        <div key={task.id} className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${done ? 'bg-emerald-50 border-emerald-200' : missed ? 'bg-amber-50/70 border-amber-200' : inProgress ? 'bg-primary-50 border-primary-200' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${done ? 'bg-emerald-500 text-white' : inProgress ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                            {done ? <CheckCircle2 className="w-4 h-4" /> : inProgress ? <PlayCircle className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className={`font-medium text-sm ${done ? 'text-emerald-800 line-through' : 'text-slate-900'}`}>{task.title}</div>
                            <div className="flex flex-wrap items-center gap-2 mt-0.5">
                              <span className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" />{task.estimatedMinutes}m</span>
                              <Badge variant={task.difficulty === 'beginner' ? 'success' : task.difficulty === 'intermediate' ? 'warning' : 'danger'}>
                                {task.difficulty}
                              </Badge>
                              {task.hasQuiz && <Badge variant="info" size="sm">Quiz</Badge>}
                              {task.scheduledDate && <span className="text-xs text-slate-400">{task.scheduledDate}</span>}
                              {missed && <Badge variant="warning" size="sm">Missed</Badge>}
                              <span className="text-xs text-primary-600 font-medium flex items-center gap-0.5"><Zap className="w-3 h-3" />{task.xpReward} XP</span>
                            </div>
                          </div>
                          {done ? (
                            <div className="flex items-center gap-2">
                              <Badge variant="success">Done</Badge>
                              <Button size="sm" variant="ghost" onClick={() => setTaskModal(task)}>Review</Button>
                            </div>
                          ) : (
                            <Button size="sm" variant={inProgress ? 'primary' : 'secondary'} onClick={() => handleStartTask(task)}>
                              {inProgress ? 'Continue' : 'Start'}
                            </Button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Shared Task Detail & Quiz Modal */}
      <TaskDetailModal
        task={taskModal}
        progress={taskModal ? taskProgress[taskModal.id] : undefined}
        allTasks={allTasks}
        taskProgressMap={taskProgress}
        onClose={() => setTaskModal(null)}
        onSaveNotes={(tid, notes) => { saveTaskNotes(tid, notes); saveRoadmap(); }}
        onReschedule={(tid, newDate) => {
          rescheduleTask(tid, newDate);
          saveRoadmap();
          setTaskModal(null);
          toast.success(`Task moved to ${newDate}.`);
        }}
        onComplete={handleCompleteTask}
      />
    </div>
  );
}
