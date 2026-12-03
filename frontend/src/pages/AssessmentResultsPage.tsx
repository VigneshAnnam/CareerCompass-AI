import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer
} from 'recharts';
import {
  Trophy, ChevronRight, CheckCircle2,
  AlertCircle, TrendingUp, BookOpen, Target, Info, SlidersHorizontal,
  Clock, Play, RotateCcw, GraduationCap, Compass
} from 'lucide-react';
import { useAssessmentStore, useProfileStore, DEFAULT_MATCH_WEIGHTS } from '../store';
import { CAREERS } from '../data/careers';
import { QUESTIONS } from '../data/assessment';
import { computeCareerMatches } from '../lib/scoring';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState } from '../components/ui/EmptyState';
import type { MatchWeights } from '../types';

const RIASEC_LABELS: Record<string, string> = {
  realistic: 'Realistic', investigative: 'Investigative', artistic: 'Artistic',
  social: 'Social', enterprising: 'Enterprising', conventional: 'Conventional',
};
const INTEREST_LABELS: Record<string, string> = {
  technology: 'Technology', data: 'Data', creative: 'Creative', business: 'Business',
  communication: 'Communication', research: 'Research', handsOn: 'Hands-On', organizational: 'Organization',
};

function ConfidenceBadge({ level }: { level: 'high' | 'medium' | 'low' }) {
  const map = {
    high: { label: 'High Confidence', variant: 'success' as const },
    medium: { label: 'Medium Confidence', variant: 'warning' as const },
    low: { label: 'Low Confidence', variant: 'default' as const },
  };
  return <Badge variant={map[level].variant}>{map[level].label}</Badge>;
}

const WEIGHT_LABELS: { key: keyof MatchWeights; label: string; desc: string }[] = [
  { key: 'interest', label: 'Interests (RIASEC & Domain)', desc: 'Default 30%' },
  { key: 'aptitude', label: 'Aptitude & Reasoning', desc: 'Default 20%' },
  { key: 'skills', label: 'Current & Indicator Skills', desc: 'Default 15%' },
  { key: 'workStyle', label: 'Work Style', desc: 'Default 10%' },
  { key: 'values', label: 'Career Values', desc: 'Default 10%' },
  { key: 'lifestyle', label: 'Lifestyle & Constraints', desc: 'Default 10%' },
  { key: 'trial', label: 'Career Trials Completed', desc: 'Default 5%' },
];

export default function AssessmentResultsPage() {
  const navigate = useNavigate();
  const { profile } = useProfileStore();
  const {
    dimensionScores,
    careerMatches,
    assessment,
    trialScores,
    weights,
    setWeights,
    setCareerMatches,
  } = useAssessmentStore();
  const [showTop10, setShowTop10] = useState(false);
  const [showWeights, setShowWeights] = useState(false);

  if (!assessment.isComplete || !dimensionScores || careerMatches.length === 0) {
    return (
      <EmptyState
        icon={<AlertCircle className="w-16 h-16" />}
        title="No assessment results yet"
        description="Complete the career assessment to unlock personalized career recommendations and insights."
        action={{ label: assessment.answers.length > 0 ? 'Resume Career Assessment' : 'Start Career Assessment', onClick: () => navigate('/assessment') }}
        className="mt-20"
      />
    );
  }

  const handleWeightChange = (key: keyof MatchWeights, pctValue: number) => {
    const updated: MatchWeights = { ...weights, [key]: Math.max(0, Math.min(1, pctValue / 100)) };
    setWeights(updated);
    const recomputed = computeCareerMatches(dimensionScores, profile, {
      weights: updated,
      trialScores,
      answers: assessment.answers,
    });
    setCareerMatches(recomputed);
  };

  const handleResetWeights = () => {
    setWeights(DEFAULT_MATCH_WEIGHTS);
    const recomputed = computeCareerMatches(dimensionScores, profile, {
      weights: DEFAULT_MATCH_WEIGHTS,
      trialScores,
      answers: assessment.answers,
    });
    setCareerMatches(recomputed);
  };

  // Build RIASEC radar data
  const radarData = Object.entries(RIASEC_LABELS).map(([key, name]) => ({
    subject: name,
    score: dimensionScores[key as keyof typeof dimensionScores] ?? 0,
    fullMark: 100,
  }));

  // Build interest bar data
  const interestData = Object.entries(INTEREST_LABELS).map(([key, name]) => ({
    name,
    score: dimensionScores[key as keyof typeof dimensionScores] ?? 0,
  })).sort((a, b) => b.score - a.score);

  const visibleLimit = showTop10 ? 10 : 5;
  const topMatches = careerMatches.slice(0, visibleLimit);
  const topCareer = topMatches[0];
  const topCareerInfo = CAREERS.find((c) => c.id === topCareer?.careerId);
  const totalWeightPct = Math.round(Object.values(weights).reduce((s, w) => s + w * 100, 0));

  const completionPct = Math.min(100, Math.round((assessment.answers.length / QUESTIONS.length) * 100));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-6 h-6 text-primary-200" />
              <span className="text-primary-200 text-sm font-medium">Your Career Profile</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Your Career Match Profile Is Ready</h1>
            <p className="text-primary-200">Based on {assessment.answers.length} answers across {assessment.completedSections.length} completed sections</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-black">{completionPct}%</div>
            <div className="text-primary-200 text-sm">Assessment complete</div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">
          <strong>Important Notice:</strong> These matches come from a transparent, rule-based exploratory scoring engine —
          not a scientifically validated psychometric test, and they do not guarantee admission, selection, or career success.
          Career suitability (interest &amp; preference fit) is separate from formal eligibility rules (degrees, competitive exams, licenses, or physical criteria).
        </p>
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* RIASEC Radar */}
        <Card>
          <h2 className="text-lg font-bold text-slate-900 mb-1">Interest Profile (RIASEC)</h2>
          <p className="text-sm text-slate-500 mb-6">Your six interest dimensions</p>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748b' }} />
              <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {radarData.sort((a,b) => b.score - a.score).slice(0,4).map((d) => (
              <div key={d.subject} className="flex items-center justify-between text-sm bg-slate-50 rounded-lg px-3 py-2">
                <span className="text-slate-600">{d.subject}</span>
                <span className="font-bold text-primary-600">{d.score}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Interest bar chart */}
        <Card>
          <h2 className="text-lg font-bold text-slate-900 mb-1">Interest Dimensions</h2>
          <p className="text-sm text-slate-500 mb-4">Scores 0–100 by area</p>
          <div className="space-y-3">
            {interestData.map((d, i) => (
              <ProgressBar
                key={d.name}
                label={d.name}
                value={d.score}
                max={100}
                showPercent
                color={i < 3 ? 'primary' : 'success'}
              />
            ))}
          </div>
        </Card>
      </div>

      {/* Top career matches */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Your Top {visibleLimit} Career Recommendations</h2>
            <p className="text-slate-500 text-sm">
              Ranked deterministically across all 20 domains. Unanswered dimensions and untaken trials are automatically normalized.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowWeights((s) => !s)}
              icon={<SlidersHorizontal className="w-4 h-4" />}
            >
              {showWeights ? 'Hide Scoring Weights' : 'Configure Weights'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowTop10((s) => !s)}
            >
              {showTop10 ? 'Show Top 5' : 'Show Top 10'}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate('/careers')}>
              Browse All Careers <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Configurable Weights Panel */}
        {showWeights && (
          <Card className="mb-5 border-primary-200 bg-primary-50/40">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Recommendation Weight Configuration</h3>
                <p className="text-xs text-slate-600">
                  Adjust how much each factor contributes. Final scores are normalized across only the dimensions you completed (current sum: {totalWeightPct}%).
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={handleResetWeights} icon={<RotateCcw className="w-3.5 h-3.5" />}>
                Reset Defaults
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {WEIGHT_LABELS.map(({ key, label, desc }) => {
                const pctVal = Math.round((weights[key] ?? 0) * 100);
                return (
                  <div key={key} className="bg-white rounded-xl border border-slate-200 p-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-800">{label}</span>
                      <span className="font-bold text-primary-600">{pctVal}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={50}
                      step={5}
                      value={pctVal}
                      onChange={(e) => handleWeightChange(key, Number(e.target.value))}
                      className="w-full accent-primary-600"
                      aria-label={label}
                    />
                    <div className="text-[11px] text-slate-400">{desc}</div>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        <div className="space-y-4">
          {topMatches.map((match, index) => {
            const career = CAREERS.find((c) => c.id === match.careerId);
            if (!career) return null;
            const trialScore = trialScores[career.id];
            const relatedObjs = career.relatedCareers
              .map((rid) => CAREERS.find((c) => c.id === rid))
              .filter((c): c is NonNullable<typeof c> => Boolean(c));

            return (
              <Card key={match.careerId} className="hover:border-primary-200 transition-colors">
                <div className="flex items-start gap-5 flex-wrap">
                  {/* Rank + score */}
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg ${index === 0 ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                      #{index + 1}
                    </div>
                    <div className="text-sm font-black text-primary-600 mt-1 text-center">{match.score}%</div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-slate-900">{career.title}</h3>
                      <Badge variant="default" className="whitespace-normal">{career.category}</Badge>
                      <ConfidenceBadge level={match.confidence} />
                      <Badge variant="info">
                        <Clock className="w-3 h-3 mr-1 inline" />{career.estimatedDuration}
                      </Badge>
                      {trialScore !== undefined && (
                        <Badge variant="success">Career Trial: {trialScore}%</Badge>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{match.whyMatch}</p>

                    {/* Score bar */}
                    <div className="mb-3">
                      <ProgressBar value={match.score} max={100} color={match.score >= 70 ? 'primary' : match.score >= 50 ? 'success' : 'warning'} />
                    </div>

                    {/* Breakdown */}
                    <div className="grid grid-cols-3 sm:grid-cols-7 gap-2 mb-3">
                      {Object.entries(match.breakdown).map(([key, val]) => {
                        if (key === 'trial' && val === undefined) return (
                          <div key={key} className="text-center bg-slate-50 rounded-lg py-1.5 px-1 border border-dashed border-slate-200">
                            <div className="text-xs font-semibold text-slate-400">N/A</div>
                            <div className="text-[11px] text-slate-400">trial</div>
                          </div>
                        );
                        return (
                          <div key={key} className="text-center bg-slate-50 rounded-lg py-1.5 px-1">
                            <div className="text-xs font-bold text-primary-600">{Math.round(val ?? 0)}%</div>
                            <div className="text-[11px] text-slate-500 capitalize">{key}</div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Matching Interests, Strengths, Skill Gaps */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-4">
                        {match.relevantInterests && match.relevantInterests.length > 0 && (
                          <div>
                            <div className="text-xs font-semibold text-primary-700 mb-1">Matching Interests (RIASEC)</div>
                            <div className="flex flex-wrap gap-1">
                              {match.relevantInterests.map((r) => <Badge key={r} variant="primary">{r}</Badge>)}
                            </div>
                          </div>
                        )}
                        {match.strengths.length > 0 && (
                          <div>
                            <div className="text-xs font-semibold text-emerald-700 mb-1 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> Matching Strengths
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {match.strengths.map((s) => <Badge key={s} variant="success">{s}</Badge>)}
                            </div>
                          </div>
                        )}
                        {match.gaps.length > 0 && (
                          <div>
                            <div className="text-xs font-semibold text-amber-700 mb-1 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> Skill Gaps to Build
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {match.gaps.map((g) => <Badge key={g} variant="warning">{g}</Badge>)}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Educational Eligibility & Disadvantages/Challenges */}
                      <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700">
                          <div className="font-semibold text-slate-800 mb-1 flex items-center gap-1">
                            <GraduationCap className="w-3.5 h-3.5 text-primary-600" /> Educational &amp; Formal Eligibility
                          </div>
                          <div>{career.educationRequirements[0] ?? 'Check official eligibility portals'}</div>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700">
                          <div className="font-semibold text-slate-800 mb-1">Challenges &amp; Trade-offs</div>
                          <div>{(match.challenges && match.challenges.length > 0 ? match.challenges : career.cons).slice(0, 2).join(' · ')}</div>
                        </div>
                      </div>

                      {match.eligibilityWarnings && match.eligibilityWarnings.length > 0 && (
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-xs text-amber-800 flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong>Eligibility &amp; Recruitment Notice (Separate from Fit):</strong> {match.eligibilityWarnings.join(' ')}
                          </div>
                        </div>
                      )}

                      {/* Alternative Careers */}
                      {relatedObjs.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="font-semibold text-slate-600 flex items-center gap-1">
                            <Compass className="w-3.5 h-3.5 text-slate-400" /> Alternatives:
                          </span>
                          {relatedObjs.slice(0, 3).map((rel) => (
                            <button
                              key={rel.id}
                              onClick={() => navigate(`/careers/${rel.id}`)}
                              className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-primary-50 hover:text-primary-700 text-slate-700 transition-colors"
                            >
                              {rel.title}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 w-full sm:w-auto">
                    <Button size="sm" onClick={() => navigate(`/careers/${career.id}`)}>
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => navigate(`/career-trial/${career.id}`)}
                      icon={<Play className="w-3.5 h-3.5" />}
                    >
                      {trialScore !== undefined ? 'Retake Trial' : 'Try Career Trial'}
                    </Button>
                    <Button size="sm" variant="secondary" onClick={() => navigate(`/careers/${career.id}?select=true`)}>
                      Configure Roadmap
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Next steps */}
      <Card className="bg-primary-50 border-primary-200">
        <h2 className="text-lg font-bold text-slate-900 mb-4">What to do next</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: BookOpen, title: 'Explore all 20 domains', desc: 'Browse all career domains manually regardless of match score', action: () => navigate('/careers') },
            { icon: Target, title: 'Compare careers', desc: 'Compare 2–3 careers side by side before deciding', action: () => navigate('/careers/compare') },
            { icon: TrendingUp, title: 'Start your roadmap', desc: 'Select a career and generate your personalized plan', action: () => navigate(`/careers/${topCareerInfo?.id}`) },
          ].map(({ icon: Icon, title, desc, action }) => (
            <button
              key={title}
              onClick={action}
              className="text-left p-4 bg-white rounded-xl border border-primary-200 hover:border-primary-400 hover:shadow-sm transition-all group"
            >
              <Icon className="w-6 h-6 text-primary-600 mb-2" />
              <div className="font-semibold text-slate-900 mb-1">{title}</div>
              <div className="text-sm text-slate-600">{desc}</div>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
