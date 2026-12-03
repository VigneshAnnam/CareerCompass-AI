import { useMemo } from 'react';
import { useAssessmentStore, useRoadmapStore, useProfileStore } from '../store';
import { CAREERS } from '../data/careers';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState } from '../components/ui/EmptyState';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip,
} from 'recharts';
import { Zap, Target, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DIMENSION_LABELS: Record<string, string> = {
  technology: 'Technology', data: 'Data & Analysis', creative: 'Creativity',
  business: 'Business', communication: 'Communication', research: 'Research',
  logicalReasoning: 'Logic', problemSolving: 'Problem Solving',
  leadership: 'Leadership', adaptability: 'Adaptability',
};

export default function SkillsPage() {
  const navigate = useNavigate();
  const { userRoadmap } = useRoadmapStore();
  const { dimensionScores, careerMatches, assessment } = useAssessmentStore();
  const { profile } = useProfileStore();

  const career = useMemo(() => {
    if (!userRoadmap) return null;
    return CAREERS.find((c) => c.id === userRoadmap.selectedCareerId) ?? null;
  }, [userRoadmap]);

  const topMatch = careerMatches[0];

  if (!userRoadmap || !career) {
    return (
      <EmptyState
        icon={<Zap className="w-8 h-8 text-primary-400" />}
        title="No career selected yet"
        description="Complete the assessment and select a career to see your skill profile."
        action={{ label: 'Take Assessment', onClick: () => navigate('/assessment') }}
      />
    );
  }

  // Build radar data from dimensionScores
  const radarData = dimensionScores
    ? Object.entries(DIMENSION_LABELS).map(([key, label]) => ({
        subject: label,
        value: Math.round(((dimensionScores as any)[key] ?? 0) * 10),
        fullMark: 10,
      }))
    : [];

  // Completed tasks count
  const completedCount = Object.values(userRoadmap.taskProgress).filter(
    (t) => t.status === 'completed',
  ).length;
  const totalTasks = userRoadmap.roadmap.totalTasks;
  const pct = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Skill Tracker</h1>
        <p className="text-slate-500 mt-1">Track your skill development for <strong>{career.title}</strong></p>
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="text-3xl font-black text-primary-600">{pct}%</div>
          <div className="text-sm text-slate-500 mt-1">Roadmap Complete</div>
          <ProgressBar value={pct} className="mt-3" />
        </Card>
        <Card>
          <div className="text-3xl font-black text-emerald-600">{completedCount}</div>
          <div className="text-sm text-slate-500 mt-1">Tasks Completed</div>
          <div className="text-xs text-slate-400 mt-1">of {totalTasks} total</div>
        </Card>
        <Card>
          <div className="text-3xl font-black text-violet-600">{userRoadmap.xp}</div>
          <div className="text-sm text-slate-500 mt-1">XP Earned</div>
          <div className="text-xs text-slate-400 mt-1">Level {userRoadmap.level}</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar chart */}
        {radarData.length > 0 && (
          <Card>
            <h2 className="font-bold text-slate-900 mb-4">Your Dimension Profile</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Radar name="You" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} />
                  <Tooltip formatter={(v: any) => [`${v ?? 0}/10`, 'Score']} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        )}

        {/* Required skills for selected career */}
        <Card>
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Target className="w-4 h-4 text-primary-500" /> Required Skills — {career.title}
          </h2>
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {career.skills.map((skill, i) => {
              const userSkillSet = [
                ...(profile?.technicalSkills ?? []),
                ...(profile?.softSkills ?? []),
                ...(userRoadmap.config?.existingSkills ?? []),
              ].map((s) => s.toLowerCase());
              const hasBaseline = userSkillSet.some(
                (us) => skill.name.toLowerCase().includes(us) || us.includes(skill.name.toLowerCase())
              );
              const progress = userRoadmap.skillProgress?.[skill.name] ?? (hasBaseline ? Math.max(pct, 50) : pct);
              return (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-800">{skill.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-primary-600">{progress}%</span>
                      <Badge
                        variant={
                          skill.importance === 'required'
                            ? 'danger'
                            : skill.importance === 'preferred'
                            ? 'warning'
                            : 'default'
                        }
                        size="sm"
                      >
                        {skill.importance}
                      </Badge>
                    </div>
                  </div>
                  <ProgressBar value={progress} size="sm" color={skill.importance === 'required' ? 'primary' : 'success'} />
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Tools to learn */}
      <Card>
        <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary-500" /> Tools & Technologies to Learn
        </h2>
        <div className="flex flex-wrap gap-2">
          {career.tools.map((tool, i) => (
            <Badge key={i} variant="default">{tool}</Badge>
          ))}
        </div>
      </Card>

      {/* Match breakdown */}
      {assessment.isComplete && topMatch && topMatch.careerId === career.id && (
        <Card>
          <h2 className="font-bold text-slate-900 mb-4">Assessment Match Breakdown</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(topMatch.breakdown).map(([key, val]) => (
              <div key={key}>
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">{key}</div>
                <ProgressBar value={val} />
                <div className="text-xs text-slate-400 mt-1">{val}%</div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
