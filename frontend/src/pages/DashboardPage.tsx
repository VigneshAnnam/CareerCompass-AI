import type { ElementType } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore, useAssessmentStore, useRoadmapStore, useFavoritesStore } from '../store';
import { CAREERS } from '../data/careers';
import { QUESTIONS, ASSESSMENT_SECTIONS } from '../data/assessment';
import { getAllTasks } from '../data/roadmaps';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import {
  ArrowRight, BookOpen, Target, CheckCircle2, Flame,
  Star, TrendingUp, Map, Zap, Clock, ChevronRight, Compass, Heart,
  Award, Calendar, RefreshCw, AlertTriangle
} from 'lucide-react';
import toast from 'react-hot-toast';

function StatCard({ label, value, icon: Icon, color }: { label: string; value: string | number; icon: ElementType; color: string }) {
  return (
    <Card padding="sm">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <div className="text-2xl font-black text-slate-900">{value}</div>
          <div className="text-xs text-slate-500">{label}</div>
        </div>
      </div>
    </Card>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { careerMatches, assessment } = useAssessmentStore();
  const { userRoadmap, selectedCareerId, selectCareer, rescheduleMissedTasks } = useRoadmapStore();
  const { favorites } = useFavoritesStore();

  const firstName = user?.fullName?.split(' ')[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const hasStartedAssessment = assessment.answers.length > 0;
  const hasCompletedAssessment = Boolean(assessment.isComplete && careerMatches.length > 0);
  const hasSelectedCareer = Boolean(selectedCareerId);
  const isFirstTimeUser = !hasStartedAssessment && !hasCompletedAssessment && !hasSelectedCareer && !userRoadmap;

  const welcomeHeadline = firstName
    ? `Welcome back, ${firstName}`
    : isFirstTimeUser
      ? 'Welcome to CareerCompass AI'
      : 'Welcome back to CareerCompass AI';

  const activeCareerId = userRoadmap?.selectedCareerId ?? selectedCareerId ?? null;
  const career = activeCareerId ? CAREERS.find((c) => c.id === activeCareerId) : null;
  const allTasks = userRoadmap ? getAllTasks(userRoadmap.roadmap) : [];
  const completedCount = Object.values(userRoadmap?.taskProgress ?? {}).filter((t) => t.status === 'completed').length;
  const totalTasks = allTasks.length;
  const roadmapPct = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const assessmentPct = Math.min(100, Math.round((assessment.answers.length / QUESTIONS.length) * 100));

  const todayIso = new Date().toISOString().slice(0, 10);
  const overdueTasks = allTasks.filter((t) => {
    const done = userRoadmap?.taskProgress[t.id]?.status === 'completed';
    return !done && t.scheduledDate && t.scheduledDate < todayIso;
  });

  // Today's tasks — overdue or scheduled up to today first, otherwise next 3 incomplete tasks
  const todayTasks = allTasks
    .filter((t) => userRoadmap?.taskProgress[t.id]?.status !== 'completed')
    .sort((a, b) => {
      const aDue = a.scheduledDate && a.scheduledDate <= todayIso ? 0 : 1;
      const bDue = b.scheduledDate && b.scheduledDate <= todayIso ? 0 : 1;
      return aDue - bDue;
    })
    .slice(0, 3);

  // Career recommendations ONLY after assessment completion
  const topMatches = hasCompletedAssessment ? careerMatches.slice(0, 5) : [];

  // Milestones unlocked & skill progress when roadmap exists
  const unlockedMilestones = userRoadmap
    ? userRoadmap.roadmap.phases.filter((ph) =>
        ph.tasks.length > 0 && ph.tasks.every((t) => userRoadmap.taskProgress[t.id]?.status === 'completed')
      )
    : [];

  const skillEntries = userRoadmap?.skillProgress
    ? Object.entries(userRoadmap.skillProgress).sort((a, b) => b[1] - a[1]).slice(0, 6)
    : [];

  const handleRescheduleMissed = () => {
    const moved = rescheduleMissedTasks();
    if (moved > 0) {
      toast.success(`Rescheduled ${moved} missed task${moved === 1 ? '' : 's'} starting today without losing your progress.`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner — adapts to all 6 user stages */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-primary-200 text-sm mb-1">{greeting}</div>
            <h1 className="text-2xl font-bold mb-1">{welcomeHeadline}</h1>
            {userRoadmap && career ? (
              <p className="text-primary-100 text-sm">
                {completedCount > 0
                  ? `Active Roadmap: ${career.title} — ${completedCount} of ${totalTasks} tasks completed (${roadmapPct}%)`
                  : `Roadmap Ready for ${career.title} — start your first daily task below`}
              </p>
            ) : career ? (
              <p className="text-primary-100 text-sm">
                Selected Career: <strong className="text-white">{career.title}</strong> — configure your schedule and inputs to generate a personalized roadmap.
              </p>
            ) : hasCompletedAssessment ? (
              <p className="text-primary-100 text-sm">
                Your career assessment is complete. Explore your Top 5 recommendations and choose a direction.
              </p>
            ) : hasStartedAssessment ? (
              <p className="text-primary-100 text-sm">
                Assessment in progress — {assessment.answers.length} of {QUESTIONS.length} questions answered ({assessmentPct}%).
              </p>
            ) : (
              <p className="text-primary-100 text-sm">
                Discover careers aligned with your interests, strengths, and goals — no account required.
              </p>
            )}
          </div>

          {userRoadmap ? (
            <div className="text-right">
              <div className="text-3xl font-black">{userRoadmap.xp}</div>
              <div className="text-primary-200 text-sm">XP earned · Level {userRoadmap.level}</div>
            </div>
          ) : career ? (
            <Button variant="secondary" onClick={() => navigate('/roadmap')} iconRight={<ArrowRight className="w-4 h-4" />}>
              Generate Personalized Roadmap
            </Button>
          ) : (
            <Button
              variant="secondary"
              onClick={() => navigate(hasCompletedAssessment ? '/assessment/results' : '/assessment')}
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              {hasCompletedAssessment
                ? 'View Top 5 Recommendations'
                : hasStartedAssessment
                  ? 'Resume Career Assessment'
                  : 'Start Career Assessment'}
            </Button>
          )}
        </div>
      </div>

      {/* Stage 1: New User Onboarding CTA */}
      {isFirstTimeUser && (
        <Card className="border-primary-200 bg-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-2">
            <div className="space-y-2 max-w-2xl">
              <Badge variant="primary">Get Started</Badge>
              <h2 className="text-xl font-bold text-slate-900">Find the career direction that fits you</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Complete the 6-dimension RIASEC interest and aptitude assessment to unlock personalized career
                recommendations across 20 domains and generate a tailored roadmap. Your progress is automatically saved in your browser.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Button size="lg" onClick={() => navigate('/assessment')} iconRight={<ArrowRight className="w-4 h-4" />}>
                Start Career Assessment
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/careers')} icon={<Compass className="w-4 h-4" />}>
                Explore 20 Domains
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Stage 2: Assessment In Progress CTA */}
      {hasStartedAssessment && !hasCompletedAssessment && !userRoadmap && (
        <Card className="border-primary-200 bg-primary-50/40">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="primary">Assessment In Progress</Badge>
                <span className="text-xs text-slate-600">
                  {assessment.completedSections.length} of {ASSESSMENT_SECTIONS.length} sections completed
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Resume Career Assessment ({assessmentPct}% complete)
              </h2>
              <ProgressBar value={assessment.answers.length} max={QUESTIONS.length} showPercent />
              <p className="text-xs text-slate-600">
                All previous answers are saved locally. You can jump to any section or edit earlier answers anytime.
              </p>
            </div>
            <Button size="lg" onClick={() => navigate('/assessment')} iconRight={<ArrowRight className="w-4 h-4" />}>
              Resume Career Assessment
            </Button>
          </div>
        </Card>
      )}

      {/* Stage 4: Career Selected Without Roadmap CTA */}
      {!userRoadmap && career && (
        <Card className="border-primary-300 bg-primary-50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Badge variant="primary">Career Selected</Badge>
                <Badge variant="default">{career.category}</Badge>
              </div>
              <h2 className="text-xl font-bold text-slate-900">Next Step: Generate Your {career.title} Roadmap</h2>
              <p className="text-sm text-slate-600 max-w-2xl">
                Tell us your current education, skill level, available hours/days per week, budget, and target date so we can schedule daily tasks tailored to you.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 flex-shrink-0">
              <Button size="lg" onClick={() => navigate('/roadmap')} iconRight={<ArrowRight className="w-4 h-4" />}>
                Generate Personalized Roadmap
              </Button>
              <Button variant="outline" onClick={() => navigate('/careers')}>
                Change Career
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Overdue / Missed Tasks Alert (Stages 5 & 6) */}
      {userRoadmap && overdueTasks.length > 0 && (
        <Card className="border-amber-300 bg-amber-50">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-amber-900 text-sm">
                  {overdueTasks.length} scheduled task{overdueTasks.length === 1 ? ' is' : 's are'} past due
                </div>
                <div className="text-xs text-amber-800">
                  Reschedule unfinished overdue tasks forward from today without losing any completed progress.
                </div>
              </div>
            </div>
            <Button size="sm" variant="secondary" onClick={handleRescheduleMissed} icon={<RefreshCw className="w-3.5 h-3.5" />}>
              Reschedule Missed Tasks
            </Button>
          </div>
        </Card>
      )}

      {/* Real Activity Stats — only shown when user has actual activity */}
      {(userRoadmap || hasStartedAssessment || hasCompletedAssessment || favorites.length > 0) && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {userRoadmap ? (
            <>
              <StatCard label="Roadmap Progress" value={`${roadmapPct}%`} icon={Map} color="bg-primary-100 text-primary-600" />
              <StatCard label="Tasks Completed" value={`${completedCount}/${totalTasks}`} icon={CheckCircle2} color="bg-emerald-100 text-emerald-600" />
              <StatCard label="Learning Streak" value={`${userRoadmap.streak} ${userRoadmap.streak === 1 ? 'day' : 'days'}`} icon={Flame} color="bg-orange-100 text-orange-600" />
            </>
          ) : (
            <StatCard
              label="Assessment Progress"
              value={`${assessmentPct}%`}
              icon={BookOpen}
              color="bg-primary-100 text-primary-600"
            />
          )}

          {hasCompletedAssessment && (
            <StatCard
              label="Career Matches"
              value={careerMatches.length}
              icon={Star}
              color="bg-violet-100 text-violet-600"
            />
          )}

          {favorites.length > 0 && (
            <StatCard
              label="Saved Careers"
              value={favorites.length}
              icon={Heart}
              color="bg-rose-100 text-rose-600"
            />
          )}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Learning Plan */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {userRoadmap ? "Today's Learning Plan" : 'Your Next Step'}
              </h2>
              {userRoadmap && (
                <Button size="sm" variant="ghost" onClick={() => navigate('/tasks')}>
                  View all <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>

            {!userRoadmap ? (
              <Card className="text-center py-8">
                <Target className="w-10 h-10 text-primary-400 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-800 mb-2">
                  {hasCompletedAssessment
                    ? 'Select a career to generate your roadmap'
                    : hasStartedAssessment
                      ? 'Continue your career assessment'
                      : 'Start your career assessment'}
                </h3>
                <p className="text-sm text-slate-500 mb-5 max-w-md mx-auto">
                  {hasCompletedAssessment
                    ? 'Review your top career matches or browse all 20 domains to choose your path.'
                    : hasStartedAssessment
                      ? `You have answered ${assessment.answers.length} of ${QUESTIONS.length} questions. Finish to unlock your career matches.`
                      : 'Answer practical questions about what you enjoy to discover matching careers.'}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button onClick={() => navigate(hasCompletedAssessment ? '/assessment/results' : '/assessment')}>
                    {hasCompletedAssessment
                      ? 'View Career Matches'
                      : hasStartedAssessment
                        ? 'Resume Career Assessment'
                        : 'Start Career Assessment'}
                  </Button>
                  <Button variant="outline" onClick={() => navigate('/careers')}>
                    Browse Careers Manually
                  </Button>
                </div>
              </Card>
            ) : todayTasks.length === 0 ? (
              <Card className="text-center py-8">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-800 mb-2">All roadmap tasks completed</h3>
                <p className="text-sm text-slate-500 mb-4">You have completed every task in your current roadmap.</p>
                <Button variant="outline" onClick={() => navigate('/progress')}>View Progress Analytics</Button>
              </Card>
            ) : (
              <div className="space-y-3">
                {todayTasks.map((task, i) => {
                  const prog = userRoadmap.taskProgress[task.id];
                  const isInProgress = prog?.status === 'in_progress';
                  return (
                    <Card key={task.id} padding="sm" className={`flex items-center gap-4 ${i === 0 ? 'border-primary-200 bg-primary-50' : ''}`}>
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${i === 0 ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                        {i === 0 ? <Zap className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-slate-900 text-sm truncate">{task.title}</div>
                        <div className="flex flex-wrap items-center gap-2 mt-0.5">
                          <span className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" />{task.estimatedMinutes} min</span>
                          {task.scheduledDate && (
                            <span className="text-xs text-slate-500 flex items-center gap-1"><Calendar className="w-3 h-3" />{task.scheduledDate}</span>
                          )}
                          <Badge variant={task.difficulty === 'beginner' ? 'success' : task.difficulty === 'intermediate' ? 'warning' : 'danger'}>
                            {task.difficulty}
                          </Badge>
                          {isInProgress && <Badge variant="primary">In Progress</Badge>}
                        </div>
                      </div>
                      <Button size="sm" onClick={() => navigate(`/tasks?task=${task.id}`)}>
                        {i === 0 ? 'Start' : 'View'}
                      </Button>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {/* Roadmap Phase Progress */}
          {userRoadmap && (
            <Card>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-slate-900">Roadmap Progress</h3>
                <Button size="sm" variant="ghost" onClick={() => navigate('/roadmap')}>
                  View Roadmap <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              <ProgressBar value={roadmapPct} max={100} label={`Phase ${userRoadmap.currentPhase} of ${userRoadmap.roadmap.phases.length}`} showPercent />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4">
                {userRoadmap.roadmap.phases.slice(0, 3).map((phase) => {
                  const phaseTasks = phase.tasks;
                  const done = phaseTasks.filter((t) => userRoadmap.taskProgress[t.id]?.status === 'completed').length;
                  const pct = phaseTasks.length > 0 ? Math.round((done / phaseTasks.length) * 100) : 0;
                  return (
                    <div key={phase.id} className="bg-slate-50 rounded-lg p-3">
                      <div className="text-xs text-slate-500 mb-1 truncate" title={phase.title}>{phase.title}</div>
                      <div className="text-sm font-bold text-slate-800">{pct}%</div>
                      <ProgressBar value={pct} max={100} size="sm" className="mt-1" />
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          {/* Stage 6: Real Skill Development & Milestones Unlocked */}
          {userRoadmap && (completedCount > 0 || skillEntries.length > 0) && (
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-slate-900 text-sm">Skill Development</h3>
                  <Button size="sm" variant="ghost" onClick={() => navigate('/skills')}>
                    Skills <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
                {completedCount === 0 ? (
                  <p className="text-xs text-slate-500">
                    Complete your first roadmap task to start measuring progress across core career skills.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {skillEntries.map(([skillName, pct]) => (
                      <ProgressBar key={skillName} label={skillName} value={pct} max={100} size="sm" showPercent />
                    ))}
                  </div>
                )}
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-primary-600" /> Milestones
                  </h3>
                  <Button size="sm" variant="ghost" onClick={() => navigate('/achievements')}>
                    All Milestones <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
                {unlockedMilestones.length > 0 ? (
                  <div className="space-y-2">
                    {unlockedMilestones.map((m) => (
                      <div key={m.id} className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-xs">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span className="font-semibold text-emerald-900">{m.milestoneTitle}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    Finish all tasks in Phase 1 ({userRoadmap.roadmap.phases[0]?.milestoneTitle}) to unlock your first phase milestone.
                  </p>
                )}
              </Card>
            </div>
          )}

          {/* Career Recommendations — ONLY shown after assessment completion */}
          {hasCompletedAssessment && topMatches.length > 0 && (
            <Card>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-slate-900">Your Top 5 Career Recommendations</h3>
                  <p className="text-xs text-slate-500">Ranked deterministically from your completed profile — click Choose Career to configure a roadmap</p>
                </div>
                <Button size="sm" variant="ghost" onClick={() => navigate('/assessment/results')}>
                  Full Breakdown <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-3">
                {topMatches.map((m, idx) => {
                  const c = CAREERS.find((item) => item.id === m.careerId);
                  if (!c) return null;
                  return (
                    <div key={c.id} className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-slate-100 hover:border-primary-200 transition-colors">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-primary-600">#{idx + 1}</span>
                          <span className="font-semibold text-slate-900 text-sm">{c.title}</span>
                          <Badge variant="default" size="sm" className="whitespace-normal">{c.category}</Badge>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">{m.whyMatch}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-sm font-black text-primary-600 mr-1">{m.score}%</span>
                        <Button size="sm" variant="outline" onClick={() => navigate(`/careers/${c.id}`)}>
                          Explore
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => {
                            selectCareer(c.id);
                            navigate('/roadmap');
                          }}
                        >
                          Choose Career
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-4">
          {career && (
            <Card>
              <div className="text-xs text-slate-500 mb-1">{userRoadmap ? 'Active Roadmap Career' : 'Selected Career'}</div>
              <div className="font-bold text-slate-900 text-lg mb-2">{career.title}</div>
              <Badge variant="default" className="whitespace-normal">{career.category}</Badge>
              {userRoadmap?.config && (
                <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                  <div>Schedule: <strong>{userRoadmap.config.dailyHours} hrs/day</strong> · <strong>{userRoadmap.config.daysPerWeek} days/wk</strong></div>
                  <div>Target Date: <strong>{userRoadmap.config.targetDate}</strong></div>
                </div>
              )}
              <div className="mt-3 pt-3 border-t border-slate-100">
                <div className="text-xs text-slate-500 mb-1">Estimated Duration</div>
                <div className="text-sm font-medium text-slate-700">{career.estimatedDuration}</div>
              </div>
              <Button size="sm" variant="secondary" className="w-full mt-3" onClick={() => navigate('/roadmap')}>
                {userRoadmap ? 'View Roadmap' : 'Generate Roadmap'}
              </Button>
            </Card>
          )}

          {/* Quick Actions */}
          <Card>
            <h3 className="font-bold text-slate-900 mb-3">Quick Actions</h3>
            <div className="space-y-1.5">
              {[
                {
                  label: hasCompletedAssessment
                    ? 'View Assessment Results'
                    : hasStartedAssessment
                      ? 'Resume Career Assessment'
                      : 'Start Career Assessment',
                  path: hasCompletedAssessment ? '/assessment/results' : '/assessment',
                  icon: BookOpen,
                },
                { label: 'Explore 20 Career Domains', path: '/careers', icon: Compass },
                { label: 'Compare Careers', path: '/careers/compare', icon: Target },
                { label: 'View My Roadmap', path: '/roadmap', icon: Map },
                { label: 'Practice Interview', path: '/interview', icon: TrendingUp },
              ].map(({ label, path, icon: Icon }) => (
                <button
                  key={path}
                  onClick={() => navigate(path)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition-colors text-left"
                >
                  <Icon className="w-4 h-4 text-primary-500 flex-shrink-0" />
                  <span className="flex-1 truncate">{label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" />
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
