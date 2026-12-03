import type { ReactNode } from 'react';
import { Badge } from '../components/ui/Badge';
import { useRoadmapStore, useAssessmentStore } from '../store';
import { Trophy, Star, Flame, Target, CheckSquare, Zap, BookOpen, Award, Lock } from 'lucide-react';

interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  check: (ctx: AchievementContext) => boolean;
  xp: number;
  rarity: 'common' | 'rare' | 'epic';
}

interface AchievementContext {
  completedCount: number;
  streak: number;
  xp: number;
  level: number;
  hasRoadmap: boolean;
  hasFinishedAssessment: boolean;
  projectCount: number;
}

const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first-step',
    title: 'First Step',
    description: 'Completed your first roadmap task.',
    icon: <CheckSquare className="w-7 h-7" />,
    check: (ctx) => ctx.completedCount >= 1,
    xp: 50,
    rarity: 'common',
  },
  {
    id: 'getting-started',
    title: 'Getting Started',
    description: 'Completed 5 tasks on your roadmap.',
    icon: <Target className="w-7 h-7" />,
    check: (ctx) => ctx.completedCount >= 5,
    xp: 100,
    rarity: 'common',
  },
  {
    id: 'momentum',
    title: 'Momentum',
    description: 'Completed 10 tasks.',
    icon: <Zap className="w-7 h-7" />,
    check: (ctx) => ctx.completedCount >= 10,
    xp: 150,
    rarity: 'common',
  },
  {
    id: 'half-way',
    title: 'Half Way There',
    description: 'Completed 20 tasks.',
    icon: <Star className="w-7 h-7" />,
    check: (ctx) => ctx.completedCount >= 20,
    xp: 250,
    rarity: 'rare',
  },
  {
    id: 'streak-3',
    title: 'On Fire',
    description: 'Maintained a 3-day learning streak.',
    icon: <Flame className="w-7 h-7" />,
    check: (ctx) => ctx.streak >= 3,
    xp: 75,
    rarity: 'common',
  },
  {
    id: 'streak-7',
    title: 'Week Warrior',
    description: 'Maintained a 7-day learning streak.',
    icon: <Flame className="w-7 h-7" />,
    check: (ctx) => ctx.streak >= 7,
    xp: 200,
    rarity: 'rare',
  },
  {
    id: 'streak-30',
    title: 'Unstoppable',
    description: 'Maintained a 30-day learning streak.',
    icon: <Flame className="w-7 h-7" />,
    check: (ctx) => ctx.streak >= 30,
    xp: 500,
    rarity: 'epic',
  },
  {
    id: 'level-5',
    title: 'Rising Star',
    description: 'Reached Level 5.',
    icon: <Star className="w-7 h-7" />,
    check: (ctx) => ctx.level >= 5,
    xp: 300,
    rarity: 'rare',
  },
  {
    id: 'level-10',
    title: 'Expert',
    description: 'Reached Level 10.',
    icon: <Trophy className="w-7 h-7" />,
    check: (ctx) => ctx.level >= 10,
    xp: 500,
    rarity: 'epic',
  },
  {
    id: 'road-selected',
    title: 'Direction Set',
    description: 'Selected a career and started a roadmap.',
    icon: <BookOpen className="w-7 h-7" />,
    check: (ctx) => ctx.hasRoadmap,
    xp: 50,
    rarity: 'common',
  },
  {
    id: 'assessment-done',
    title: 'Self-Aware',
    description: 'Completed the full career assessment.',
    icon: <Award className="w-7 h-7" />,
    check: (ctx) => ctx.hasFinishedAssessment,
    xp: 100,
    rarity: 'common',
  },
  {
    id: 'portfolio-starter',
    title: 'Builder',
    description: 'Added your first portfolio project.',
    icon: <Star className="w-7 h-7" />,
    check: (ctx) => ctx.projectCount >= 1,
    xp: 75,
    rarity: 'common',
  },
  {
    id: 'xp-500',
    title: 'XP Hunter',
    description: 'Earned 500 XP.',
    icon: <Zap className="w-7 h-7" />,
    check: (ctx) => ctx.xp >= 500,
    xp: 100,
    rarity: 'common',
  },
  {
    id: 'xp-2000',
    title: 'XP Master',
    description: 'Earned 2000 XP.',
    icon: <Zap className="w-7 h-7" />,
    check: (ctx) => ctx.xp >= 2000,
    xp: 300,
    rarity: 'rare',
  },
];

const rarityColors = {
  common: { bg: 'bg-slate-50', border: 'border-slate-200', icon: 'bg-slate-100 text-slate-500', badge: 'default' as const },
  rare: { bg: 'bg-primary-50', border: 'border-primary-200', icon: 'bg-primary-100 text-primary-600', badge: 'primary' as const },
  epic: { bg: 'bg-violet-50', border: 'border-violet-200', icon: 'bg-violet-100 text-violet-600', badge: 'primary' as const },
};

export default function AchievementsPage() {
  const { userRoadmap } = useRoadmapStore();
  const { assessment } = useAssessmentStore();

  const projectCount = (() => {
    try { return JSON.parse(localStorage.getItem('cc_projects') ?? '[]').length; } catch { return 0; }
  })();

  const completedCount = userRoadmap
    ? Object.values(userRoadmap.taskProgress).filter((t) => t.status === 'completed').length
    : 0;

  const ctx: AchievementContext = {
    completedCount,
    streak: userRoadmap?.streak ?? 0,
    xp: userRoadmap?.xp ?? 0,
    level: userRoadmap?.level ?? 1,
    hasRoadmap: !!userRoadmap,
    hasFinishedAssessment: !!assessment?.isComplete,
    projectCount,
  };

  const earned = ACHIEVEMENTS.filter((a) => a.check(ctx));
  const locked = ACHIEVEMENTS.filter((a) => !a.check(ctx));
  const totalXp = earned.reduce((sum, a) => sum + a.xp, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <Trophy className="w-7 h-7 text-amber-500" /> Achievements
        </h1>
        <p className="text-slate-500 mt-1">
          {earned.length} of {ACHIEVEMENTS.length} earned · {totalXp} bonus XP unlocked
        </p>
      </div>

      {earned.length > 0 && (
        <div>
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Earned ({earned.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {earned.map((a) => {
              const style = rarityColors[a.rarity];
              return (
                <div key={a.id} className={`rounded-xl border p-4 flex items-start gap-3 ${style.bg} ${style.border}`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${style.icon}`}>
                    {a.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-slate-900 text-sm">{a.title}</span>
                      <Badge variant={style.badge} size="sm">{a.rarity}</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{a.description}</p>
                    <p className="text-xs font-semibold text-primary-600 mt-1">+{a.xp} XP</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {locked.length > 0 && (
        <div>
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Locked ({locked.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {locked.map((a) => (
              <div key={a.id} className="rounded-xl border border-slate-100 bg-slate-50 p-4 flex items-start gap-3 opacity-60">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-slate-200 text-slate-400">
                  <Lock className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-500 text-sm">{a.title}</span>
                    <Badge variant="default" size="sm">{a.rarity}</Badge>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{a.description}</p>
                  <p className="text-xs font-semibold text-slate-400 mt-1">+{a.xp} XP</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
