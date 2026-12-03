import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useRoadmapStore } from '../store';
import { getAllTasks } from '../data/roadmaps';
import { TaskDetailModal } from '../components/roadmap/TaskDetailModal';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/EmptyState';
import {
  CheckSquare, Clock, Zap, BookOpen, PlayCircle,
  CheckCircle2, RefreshCw, Calendar
} from 'lucide-react';
import toast from 'react-hot-toast';
import type { Task } from '../types';

export default function TasksPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    selectedCareerId, userRoadmap,
    completeTask, updateTaskStatus, saveTaskNotes,
    rescheduleMissedTasks, rescheduleTask,
    addXp, updateStreak, saveRoadmap,
  } = useRoadmapStore();
  const [filter, setFilter] = useState<'all' | 'pending' | 'in_progress' | 'missed' | 'completed'>('all');
  const [taskModal, setTaskModal] = useState<Task | null>(null);

  useEffect(() => {
    const requestedTaskId = searchParams.get('task');
    if (requestedTaskId && userRoadmap) {
      const target = getAllTasks(userRoadmap.roadmap).find((t) => t.id === requestedTaskId);
      if (target) {
        setTaskModal(target);
        setSearchParams({}, { replace: true });
      }
    }
  }, [searchParams, userRoadmap, setSearchParams]);

  if (!userRoadmap) {
    return (
      <EmptyState
        icon={<CheckSquare className="w-16 h-16" />}
        title="No scheduled tasks yet"
        description={selectedCareerId
          ? 'You have selected a career. Configure and generate your roadmap to get personalized daily tasks.'
          : 'Select a career and generate your personalized roadmap to get daily tasks.'}
        action={{
          label: selectedCareerId ? 'Generate My Roadmap' : 'Explore Careers',
          onClick: () => navigate(selectedCareerId ? '/roadmap' : '/careers'),
        }}
        className="mt-20"
      />
    );
  }

  const allTasks = getAllTasks(userRoadmap.roadmap);
  const { taskProgress } = userRoadmap;
  const todayStr = new Date().toISOString().slice(0, 10);

  const isMissed = (t: Task) =>
    taskProgress[t.id]?.status !== 'completed' && Boolean(t.scheduledDate && t.scheduledDate < todayStr);

  const filteredTasks = allTasks.filter((t) => {
    const status = taskProgress[t.id]?.status ?? 'not_started';
    if (filter === 'all') return true;
    if (filter === 'pending') return status === 'not_started';
    if (filter === 'in_progress') return status === 'in_progress';
    if (filter === 'missed') return isMissed(t);
    if (filter === 'completed') return status === 'completed';
    return true;
  });

  const stats = {
    total: allTasks.length,
    completed: allTasks.filter((t) => taskProgress[t.id]?.status === 'completed').length,
    inProgress: allTasks.filter((t) => taskProgress[t.id]?.status === 'in_progress').length,
    missed: allTasks.filter(isMissed).length,
    pending: allTasks.filter((t) => !taskProgress[t.id] || taskProgress[t.id]?.status === 'not_started').length,
  };

  const handleStart = (task: Task) => {
    const existingStatus = taskProgress[task.id]?.status;
    if (!existingStatus || existingStatus === 'not_started') {
      updateTaskStatus(task.id, 'in_progress');
    }
    setTaskModal(task);
  };

  const handleComplete = async (task: Task, score?: number, notes?: string) => {
    if (taskProgress[task.id]?.status === 'completed') {
      toast.error('Task already completed!');
      return;
    }
    completeTask(task.id, score, notes);
    addXp(task.xpReward);
    updateStreak();
    await saveRoadmap();
    setTaskModal(null);
    toast.success(`Task complete! +${task.xpReward} XP`);
  };

  const handleRescheduleMissed = async () => {
    const shifted = rescheduleMissedTasks();
    if (shifted > 0) {
      await saveRoadmap();
      toast.success(`Rescheduled ${shifted} missed task${shifted > 1 ? 's' : ''} starting today without losing progress.`);
    }
  };

  const filters = [
    { key: 'all', label: `All (${stats.total})` },
    { key: 'pending', label: `Pending (${stats.pending})` },
    { key: 'in_progress', label: `In Progress (${stats.inProgress})` },
    { key: 'missed', label: `Missed (${stats.missed})` },
    { key: 'completed', label: `Done (${stats.completed})` },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Tasks', value: stats.total, color: 'text-slate-700' },
          { label: 'Completed', value: stats.completed, color: 'text-emerald-600' },
          { label: 'In Progress', value: stats.inProgress, color: 'text-primary-600' },
          { label: 'Remaining', value: stats.pending, color: 'text-amber-600' },
        ].map(({ label, value, color }) => (
          <Card key={label} padding="sm">
            <div className={`text-2xl font-black ${color}`}>{value}</div>
            <div className="text-xs text-slate-500">{label}</div>
          </Card>
        ))}
      </div>

      {/* Missed Tasks Banner */}
      {stats.missed > 0 && (
        <Card padding="sm" className="bg-amber-50 border-amber-200 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-amber-900">
            <strong>{stats.missed} missed task{stats.missed > 1 ? 's' : ''}</strong> overdue. Reschedule them cleanly to stay on track without losing completed work.
          </div>
          <Button size="sm" variant="secondary" onClick={handleRescheduleMissed} icon={<RefreshCw className="w-3.5 h-3.5" />}>
            Reschedule Missed Tasks
          </Button>
        </Card>
      )}

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key as any)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === key ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Task list */}
      {filteredTasks.length === 0 ? (
        <EmptyState icon={<CheckCircle2 className="w-12 h-12" />} title="No tasks in this view" description="Try switching filters or reviewing completed tasks." />
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => {
            const prog = taskProgress[task.id];
            const status = prog?.status ?? 'not_started';
            const done = status === 'completed';
            const inProg = status === 'in_progress';
            const missed = isMissed(task);

            return (
              <Card
                key={task.id}
                padding="sm"
                className={`flex items-center gap-4 transition-colors ${done ? 'bg-emerald-50 border-emerald-200' : missed ? 'bg-amber-50/70 border-amber-200' : inProg ? 'bg-primary-50 border-primary-200' : ''}`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${done ? 'bg-emerald-500 text-white' : inProg ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {done ? <CheckCircle2 className="w-4 h-4" /> : inProg ? <PlayCircle className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`font-medium text-sm ${done ? 'line-through text-slate-500' : 'text-slate-900'}`}>{task.title}</div>
                  <p className="text-xs text-slate-500 truncate">{task.objective}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" />{task.estimatedMinutes}m</span>
                    <Badge variant={task.difficulty === 'beginner' ? 'success' : task.difficulty === 'intermediate' ? 'warning' : 'danger'}>
                      {task.difficulty}
                    </Badge>
                    {task.scheduledDate && (
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {task.scheduledDate}
                      </span>
                    )}
                    {missed && <Badge variant="warning" size="sm">Missed</Badge>}
                    {task.hasQuiz && <Badge variant="info" size="sm">Quiz</Badge>}
                    <span className="text-xs text-primary-600 font-medium flex items-center gap-0.5"><Zap className="w-3 h-3" />{task.xpReward} XP</span>
                  </div>
                </div>
                <div className="flex-shrink-0 flex items-center gap-2">
                  {done ? (
                    <>
                      <Badge variant="success">Done</Badge>
                      <Button size="sm" variant="ghost" onClick={() => handleStart(task)}>Review</Button>
                    </>
                  ) : (
                    <Button size="sm" variant={inProg ? 'primary' : 'secondary'} onClick={() => handleStart(task)}>
                      {inProg ? 'Continue' : 'Start'}
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Task Detail & Quiz Modal */}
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
        onComplete={handleComplete}
      />
    </div>
  );
}
