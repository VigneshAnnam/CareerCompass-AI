import { useMemo } from 'react';
import { Card } from '../components/ui/Card';
import { useRoadmapStore } from '../store';
import { EmptyState } from '../components/ui/EmptyState';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend,
} from 'recharts';
import { TrendingUp, CheckSquare, Zap, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAllTasks } from '../data/roadmaps';

export default function ProgressPage() {
  const navigate = useNavigate();
  const { userRoadmap } = useRoadmapStore();

  const allTasks = useMemo(
    () => (userRoadmap ? getAllTasks(userRoadmap.roadmap) : []),
    [userRoadmap]
  );
  const completed = useMemo(
    () => Object.values(userRoadmap?.taskProgress ?? {}).filter((t) => t.status === 'completed'),
    [userRoadmap?.taskProgress]
  );
  const completedCount = completed.length;
  const totalCount = allTasks.length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Build XP / completion over time from completedAt timestamps
  const timelineData = useMemo(() => {
    const byDay: Record<string, { tasks: number; xp: number }> = {};
    let cumulativeXp = 0;

    const sorted = completed
      .filter((t) => t.completedAt)
      .sort((a, b) => new Date(a.completedAt!).getTime() - new Date(b.completedAt!).getTime());

    sorted.forEach((t) => {
      const day = new Date(t.completedAt!).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const task = allTasks.find((at) => at.id === t.taskId);
      cumulativeXp += task?.xpReward ?? 50;
      byDay[day] = { tasks: (byDay[day]?.tasks ?? 0) + 1, xp: cumulativeXp };
    });

    return Object.entries(byDay).map(([date, v]) => ({ date, ...v }));
  }, [completed, allTasks]);

  // Per-phase breakdown
  const phaseData = useMemo(() => {
    return (userRoadmap?.roadmap.phases ?? []).map((phase) => {
      const phaseTasks = phase.tasks.length;
      const phaseDone = phase.tasks.filter((t) => userRoadmap?.taskProgress[t.id]?.status === 'completed').length;
      return {
        name: `Phase ${phase.phase}`,
        label: phase.title,
        completed: phaseDone,
        remaining: phaseTasks - phaseDone,
        total: phaseTasks,
      };
    });
  }, [userRoadmap]);

  if (!userRoadmap) {
    return (
      <EmptyState
        icon={<TrendingUp className="w-8 h-8 text-primary-400" />}
        title="No progress to show yet"
        description="Complete the assessment, select a career, and start working on tasks to see your progress."
        action={{ label: 'Take Assessment', onClick: () => navigate('/assessment') }}
      />
    );
  }

  const stats = [
    { icon: <CheckSquare className="w-5 h-5" />, label: 'Tasks Completed', value: completedCount, suffix: `/ ${totalCount}`, color: 'text-primary-600' },
    { icon: <Zap className="w-5 h-5" />, label: 'XP Earned', value: userRoadmap.xp, suffix: '', color: 'text-violet-600' },
    { icon: <TrendingUp className="w-5 h-5" />, label: 'Roadmap Progress', value: pct, suffix: '%', color: 'text-emerald-600' },
    { icon: <Flame className="w-5 h-5" />, label: 'Day Streak', value: userRoadmap.streak, suffix: ' days', color: 'text-orange-500' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Progress & Analytics</h1>
        <p className="text-slate-500 mt-1">Track your learning journey — {userRoadmap.roadmap.careerTitle}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <Card key={i}>
            <div className={`flex items-center gap-2 ${s.color} mb-2`}>{s.icon} <span className="text-xs font-semibold text-slate-500">{s.label}</span></div>
            <div className={`text-3xl font-black ${s.color}`}>{s.value}<span className="text-base font-medium text-slate-400">{s.suffix}</span></div>
          </Card>
        ))}
      </div>

      {/* XP timeline */}
      {timelineData.length > 1 && (
        <Card>
          <h2 className="font-bold text-slate-900 mb-4">XP Over Time</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="xp" stroke="#6366f1" fill="url(#xpGrad)" strokeWidth={2} name="Cumulative XP" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {/* Phase breakdown */}
      <Card>
        <h2 className="font-bold text-slate-900 mb-4">Progress by Phase</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={phaseData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={60} />
              <Tooltip formatter={(v: any, name: any) => [v ?? 0, name === 'completed' ? 'Done' : 'Remaining']} />
              <Legend />
              <Bar dataKey="completed" fill="#6366f1" name="Completed" radius={[0, 4, 4, 0]} />
              <Bar dataKey="remaining" fill="#e2e8f0" name="Remaining" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 space-y-2">
          {phaseData.map((p, i) => (
            <div key={i} className="text-sm text-slate-600">
              <span className="font-semibold">{p.name}:</span> {p.label} — {p.completed}/{p.total} tasks
            </div>
          ))}
        </div>
      </Card>

      {/* Completed tasks list */}
      {completed.length > 0 && (
        <Card>
          <h2 className="font-bold text-slate-900 mb-4">Completed Tasks ({completed.length})</h2>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {completed
              .sort((a, b) => new Date(b.completedAt ?? 0).getTime() - new Date(a.completedAt ?? 0).getTime())
              .map((t, i) => {
                const task = allTasks.find((at) => at.id === t.taskId);
                return (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                    <div>
                      <div className="text-sm font-medium text-slate-800">{task?.title ?? t.taskId}</div>
                      {t.completedAt && (
                        <div className="text-xs text-slate-400">{new Date(t.completedAt).toLocaleDateString()}</div>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-primary-600">+{task?.xpReward ?? 50} XP</div>
                  </div>
                );
              })}
          </div>
        </Card>
      )}
    </div>
  );
}
