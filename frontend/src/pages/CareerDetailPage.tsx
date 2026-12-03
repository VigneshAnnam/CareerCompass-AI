import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { CAREERS } from '../data/careers';
import { useAssessmentStore, useRoadmapStore, useFavoritesStore } from '../store';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { ProgressBar } from '../components/ui/ProgressBar';
import { RoadmapSetupWizard } from '../components/roadmap/RoadmapSetupWizard';
import {
  ArrowLeft, CheckCircle2, Clock, Heart, GitCompare,
  AlertTriangle, Target, Zap, ChevronDown, ChevronUp, ShieldAlert, TrendingUp, ExternalLink, Info
} from 'lucide-react';

export default function CareerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const autoSelect = searchParams.get('select') === 'true';

  const career = CAREERS.find((c) => c.id === id);
  const { careerMatches, assessment, trialScores } = useAssessmentStore();
  const { selectCareer } = useRoadmapStore();
  const { favorites, toggleFavorite, compareIds, toggleCompare } = useFavoritesStore();
  const [expanded, setExpanded] = useState<string[]>(['overview', 'eligibility']);
  const [setupOpen, setSetupOpen] = useState(false);

  const handleSelectCareer = useCallback(() => {
    if (!career) return;
    selectCareer(career.id);
    setSetupOpen(true);
  }, [career, selectCareer]);

  useEffect(() => {
    if (autoSelect && career) {
      selectCareer(career.id);
      setSetupOpen(true);
    }
  }, [autoSelect, career, selectCareer]);

  if (!career) return (
    <div className="text-center py-20">
      <p className="text-slate-500">Career not found.</p>
      <Button className="mt-4" onClick={() => navigate('/careers')}>Back to Careers</Button>
    </div>
  );

  const match = assessment.isComplete ? careerMatches.find((m) => m.careerId === career.id) : undefined;
  const isFav = favorites.includes(career.id);
  const isCompared = compareIds.includes(career.id);
  const relatedCareerObjs = career.relatedCareers
    .map((rid) => CAREERS.find((c) => c.id === rid))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const toggle = (section: string) =>
    setExpanded((prev) => prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]);
  const isOpen = (s: string) => expanded.includes(s);

  const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
    <Card padding="none" className="overflow-hidden">
      <button
        className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
        onClick={() => toggle(id)}
      >
        <h3 className="font-bold text-slate-900">{title}</h3>
        {isOpen(id) ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
      </button>
      {isOpen(id) && <div className="px-5 pb-5 border-t border-slate-100">{children}</div>}
    </Card>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back */}
      <Button variant="ghost" size="sm" onClick={() => navigate('/careers')} icon={<ArrowLeft className="w-4 h-4" />}>
        Back to Careers
      </Button>

      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-6 border border-primary-200">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="primary">{career.category}</Badge>
              <Badge variant={career.difficulty === 'beginner' ? 'success' : career.difficulty === 'intermediate' ? 'warning' : 'danger'}>
                {career.difficulty}
              </Badge>
            </div>
            <h1 className="text-3xl font-black text-slate-900 mb-2">{career.title}</h1>
            <p className="text-slate-600 max-w-2xl">{career.description}</p>
            <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-600">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-primary-500" />{career.estimatedDuration}</span>
            </div>
          </div>

          {match && (
            <div className="bg-white rounded-xl border border-primary-200 p-5 text-center min-w-[140px]">
              <div className="text-4xl font-black text-primary-600">{match.score}%</div>
              <div className="text-sm text-slate-500">Match Score</div>
              <Badge variant={match.confidence === 'high' ? 'success' : match.confidence === 'medium' ? 'warning' : 'default'} className="mt-2">
                {match.confidence} confidence
              </Badge>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3 mt-5">
          <Button onClick={handleSelectCareer} icon={<Target className="w-4 h-4" />}>
            Choose This Career & Configure Roadmap
          </Button>
          <Button variant="secondary" onClick={() => navigate(`/career-trial/${career.id}`)}>
            {trialScores[career.id] !== undefined
              ? `Retake Career Trial (${trialScores[career.id]}%)`
              : 'Try Career Simulation'}
          </Button>
          <Button
            variant="outline"
            onClick={() => toggleFavorite(career.id)}
            icon={<Heart className={`w-4 h-4 ${isFav ? 'fill-current text-red-500' : ''}`} />}
          >
            {isFav ? 'Saved' : 'Save Favorite'}
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              if (!isCompared) toggleCompare(career.id);
              navigate('/careers/compare');
            }}
            icon={<GitCompare className="w-4 h-4" />}
          >
            Compare
          </Button>
        </div>
      </div>

      {/* Match breakdown */}
      {match && (
        <Card>
          <h3 className="font-bold text-slate-900 mb-4">Why this career matches you</h3>
          <p className="text-slate-600 text-sm mb-4">{match.whyMatch}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
            {Object.entries(match.breakdown).map(([key, val]) => (
              <div key={key} className="bg-slate-50 rounded-lg p-3">
                <div className="text-xs text-slate-500 capitalize mb-1">{key}</div>
                <ProgressBar value={val} max={100} size="sm" color={val >= 70 ? 'primary' : val >= 50 ? 'success' : 'warning'} />
                <div className="text-xs font-bold text-slate-700 mt-1">{Math.round(val)}%</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {match.strengths.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-emerald-700 mb-2 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" />Your strengths here</div>
                <div className="flex flex-wrap gap-1">{match.strengths.map((s) => <Badge key={s} variant="success">{s}</Badge>)}</div>
              </div>
            )}
            {match.gaps.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-amber-700 mb-2 flex items-center gap-1"><AlertTriangle className="w-3 h-3" />Skills to develop</div>
                <div className="flex flex-wrap gap-1">{match.gaps.map((g) => <Badge key={g} variant="warning">{g}</Badge>)}</div>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Sections */}
      <Section id="overview" title={`What Does a ${career.title} Do?`}>
        <p className="text-slate-600 text-sm mt-4 leading-relaxed mb-4">{career.whatTheyDo}</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="bg-slate-50 rounded-xl p-3.5">
            <div className="text-xs font-bold uppercase text-slate-500 mb-1.5">Core & Supporting RIASEC Interests</div>
            <div className="flex flex-wrap gap-1.5">
              {career.coreRiasec.map((r) => <Badge key={r} variant="primary">{r} (Core)</Badge>)}
              {career.supportingRiasec.map((r) => <Badge key={r} variant="default">{r}</Badge>)}
            </div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3.5">
            <div className="text-xs font-bold uppercase text-slate-500 mb-1.5">Work Environment</div>
            <p className="text-sm text-slate-700">{career.workEnvironment}</p>
          </div>
        </div>
        <h4 className="font-semibold text-slate-800 mb-2">Typical Daily Activities</h4>
        <ul className="space-y-1.5">
          {career.dailyTasks.map((t) => (
            <li key={t} className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="eligibility" title="Education, Eligibility & Recruitment Requirements">
        <div className="mt-4 space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-amber-800">
            <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Important:</strong> Interest compatibility and official eligibility are separate. Even with high interest alignment, you must satisfy the formal educational, exam, physical, or licensing requirements below.
            </span>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 mb-2 text-sm">Educational Requirements</h4>
            <ul className="space-y-1">
              {career.educationRequirements.map((e) => (
                <li key={e} className="text-sm text-slate-600 flex gap-2"><span className="text-primary-500">•</span>{e}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 mb-2 text-sm">Eligibility, Exams & Licensing</h4>
            <ul className="space-y-1.5">
              {career.eligibilityRequirements.map((req) => (
                <li key={req} className="text-sm text-slate-700 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  {req}
                </li>
              ))}
            </ul>
          </div>
          {career.eligibilityVerifiedNote && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-blue-900">
              <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong>Verification Status & Scope:</strong> {career.eligibilityVerifiedNote}
              </div>
            </div>
          )}
          {career.eligibilitySources && career.eligibilitySources.length > 0 && (
            <div>
              <h4 className="font-semibold text-slate-800 mb-2 text-sm">Official Portals to Verify Exact Criteria</h4>
              <div className="flex flex-wrap gap-2">
                {career.eligibilitySources.map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-700 bg-primary-50 border border-primary-200 px-3 py-1.5 rounded-lg hover:bg-primary-100 transition-colors"
                  >
                    {src.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </Section>

      <Section id="skills" title="Skills Required">
        <div className="mt-4 space-y-2">
          {career.skills.map((skill) => (
            <div key={skill.name} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="flex-1">
                <div className="font-medium text-slate-800 text-sm">{skill.name}</div>
                <div className="text-xs text-slate-500 capitalize">{skill.category}</div>
              </div>
              <Badge variant={skill.importance === 'required' ? 'danger' : skill.importance === 'preferred' ? 'warning' : 'default'}>
                {skill.importance}
              </Badge>
              <Badge variant="default">{skill.level}</Badge>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <h4 className="font-semibold text-slate-800 mb-2 text-sm">Tools & Technologies</h4>
          <div className="flex flex-wrap gap-1.5">
            {career.tools.map((t) => <Badge key={t} variant="info">{t}</Badge>)}
          </div>
        </div>
      </Section>

      <Section id="pathway" title="How to Enter This Career">
        <div className="mt-4 space-y-2">
          {career.entryPathways.map((p) => (
            <div key={p} className="flex items-start gap-2 text-sm text-slate-600">
              <ArrowLeft className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0 rotate-180" />
              {p}
            </div>
          ))}
        </div>
        <div className="mt-4">
          <h4 className="font-semibold text-slate-800 mb-2 text-sm">Education</h4>
          <ul className="space-y-1">
            {career.educationRequirements.map((e) => <li key={e} className="text-sm text-slate-600 flex gap-2"><span className="text-primary-500">•</span>{e}</li>)}
          </ul>
        </div>
      </Section>

      <Section id="proscons" title="Pros & Cons">
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <div>
            <h4 className="font-semibold text-emerald-700 mb-2 text-sm">✓ Advantages</h4>
            <ul className="space-y-1.5">
              {career.pros.map((p) => <li key={p} className="text-sm text-slate-600 flex gap-2"><span className="text-emerald-500">+</span>{p}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-red-700 mb-2 text-sm">✗ Challenges</h4>
            <ul className="space-y-1.5">
              {career.cons.map((c) => <li key={c} className="text-sm text-slate-600 flex gap-2"><span className="text-red-400">−</span>{c}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="outlook" title="Career Progression, Outlook & Opportunities">
        <div className="mt-4 space-y-4">
          <div>
            <h4 className="font-semibold text-slate-800 mb-2 text-sm flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-primary-500" /> Typical Career Progression
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              {career.careerProgression.map((step, idx) => (
                <React.Fragment key={step}>
                  <Badge variant="default">{step}</Badge>
                  {idx < career.careerProgression.length - 1 && <span className="text-slate-400 text-xs">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed"><strong>Future Outlook:</strong> {career.futureOutlook}</p>
          <p className="text-sm text-slate-600 leading-relaxed"><strong>Job Opportunities:</strong> {career.jobOpportunities}</p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-700">
            <strong>Salary Note:</strong> {career.salaryNote}
          </div>
        </div>
      </Section>

      <Section id="portfolio" title="Portfolio Projects to Build">
        <ul className="space-y-2 mt-4">
          {career.portfolioProjects.map((p) => (
            <li key={p} className="flex items-start gap-2 text-sm text-slate-600">
              <Zap className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="interview" title="Interview Topics to Prepare">
        <div className="flex flex-wrap gap-2 mt-4">
          {career.interviewTopics.map((t) => <Badge key={t} variant="info">{t}</Badge>)}
        </div>
      </Section>

      {/* Related / Alternative Careers */}
      {relatedCareerObjs.length > 0 && (
        <Card>
          <h3 className="font-bold text-slate-900 mb-3">Related & Alternative Careers to Explore</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            {relatedCareerObjs.map((rel) => (
              <button
                key={rel.id}
                onClick={() => navigate(`/careers/${rel.id}`)}
                className="text-left p-3.5 rounded-xl border border-slate-200 hover:border-primary-300 hover:bg-primary-50/40 transition-colors"
              >
                <div className="text-xs text-primary-600 font-semibold mb-1">{rel.category}</div>
                <div className="font-bold text-slate-900 text-sm">{rel.title}</div>
                <div className="text-xs text-slate-500 mt-1 line-clamp-2">{rel.description}</div>
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* CTA */}
      <Card className="bg-primary-50 border-primary-200">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 mb-1">Ready to pursue {career.title}?</h3>
            <p className="text-sm text-slate-600">Configure your schedule, current skills, budget, and target date to generate a personalized roadmap.</p>
          </div>
          <Button onClick={handleSelectCareer} size="lg">
            Configure & Start Roadmap <ArrowLeft className="w-4 h-4 rotate-180 ml-1" />
          </Button>
        </div>
      </Card>

      <Modal
        open={setupOpen}
        onClose={() => setSetupOpen(false)}
        title={`Personalize Your ${career.title} Roadmap`}
        size="xl"
      >
        <RoadmapSetupWizard
          initialCareerId={career.id}
          onGenerated={() => {
            setSetupOpen(false);
            navigate('/roadmap');
          }}
          onCancel={() => setSetupOpen(false)}
        />
      </Modal>
    </div>
  );
}
