import { useState, useMemo } from 'react';
import { CAREERS } from '../../data/careers';
import { estimateRoadmapWeeks, generateRoadmap } from '../../data/roadmaps';
import { useProfileStore, useAssessmentStore, useRoadmapStore } from '../../store';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Calendar, Clock, Sparkles, AlertTriangle, Plus, X, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import type { RoadmapConfig } from '../../types';

interface Props {
  initialCareerId?: string;
  onGenerated?: () => void;
  onCancel?: () => void;
}

const EDUCATION_OPTIONS = [
  'High School / 10th or 12th Grade',
  'Vocational / ITI / Polytechnic Diploma',
  "Bachelor's Degree (Ongoing)",
  "Bachelor's Degree (Completed)",
  "Master's / PhD / Postgraduate",
  'Self-Taught / Career Switcher',
];

const BUDGET_OPTIONS: { value: RoadmapConfig['budget']; label: string; desc: string }[] = [
  { value: 'free_only', label: 'Free Resources Only', desc: 'Only free courses, open docs, and free tools' },
  { value: 'low', label: 'Low Budget (< ₹5,000)', desc: 'Free resources plus occasional affordable courses/books' },
  { value: 'moderate', label: 'Moderate Budget', desc: 'Paid exams, certs, or structured bootcamps if needed' },
  { value: 'flexible', label: 'Flexible Investment', desc: 'Full range of accredited programs & prep materials' },
];

const METHOD_OPTIONS: { value: RoadmapConfig['preferredMethod']; label: string }[] = [
  { value: 'mixed', label: 'Balanced Mix' },
  { value: 'hands_on_projects', label: 'Hands-On Projects First' },
  { value: 'video', label: 'Video Explanations' },
  { value: 'structured_courses', label: 'Structured Courses & Quizzes' },
  { value: 'reading', label: 'Books, Guides & Documentation' },
];

function defaultTargetDate(weeks: number): string {
  const d = new Date();
  d.setDate(d.getDate() + Math.max(28, weeks * 7));
  return d.toISOString().slice(0, 10);
}

export function RoadmapSetupWizard({ initialCareerId, onGenerated, onCancel }: Props) {
  const { profile } = useProfileStore();
  const { assessment } = useAssessmentStore();
  const { selectedCareerId: storeCareerId, setRoadmap, saveRoadmap } = useRoadmapStore();

  const startingCareerId = initialCareerId ?? storeCareerId ?? CAREERS[0].id;
  const [careerId, setCareerId] = useState(startingCareerId);

  const selectedCareer = useMemo(
    () => CAREERS.find((c) => c.id === careerId) ?? CAREERS[0],
    [careerId]
  );

  // Pull sensible defaults from onboarding profile or Section I answers
  const i1Hrs = assessment.answers.find((a) => a.questionId === 'I1')?.value;
  const initialDailyHours = profile?.dailyLearningHours ?? (i1Hrs ? Math.max(1, i1Hrs) : 1.5);

  const [currentEducation, setCurrentEducation] = useState(
    profile?.educationLevel ?? EDUCATION_OPTIONS[0]
  );
  const [skillLevel, setSkillLevel] = useState<RoadmapConfig['skillLevel']>('complete_beginner');
  const [existingSkills, setExistingSkills] = useState<string[]>(
    [...(profile?.technicalSkills ?? []), ...(profile?.softSkills ?? [])].filter((s) => s !== 'None yet')
  );
  const [customSkill, setCustomSkill] = useState('');
  const [dailyHours, setDailyHours] = useState<number>(initialDailyHours);
  const [daysPerWeek, setDaysPerWeek] = useState<number>(5);
  const estimatedWeeks = useMemo(
    () => estimateRoadmapWeeks(careerId, dailyHours, daysPerWeek),
    [careerId, dailyHours, daysPerWeek]
  );
  const [targetDate, setTargetDate] = useState<string>(() => defaultTargetDate(estimatedWeeks));
  const [budget, setBudget] = useState<RoadmapConfig['budget']>('free_only');
  const [preferredMethod, setPreferredMethod] = useState<RoadmapConfig['preferredMethod']>('mixed');
  const [generating, setGenerating] = useState(false);

  const suggestedSkills = useMemo(
    () => selectedCareer.skills.map((s) => s.name).slice(0, 8),
    [selectedCareer]
  );

  const toggleSkill = (sk: string) => {
    setExistingSkills((prev) =>
      prev.includes(sk) ? prev.filter((item) => item !== sk) : [...prev, sk]
    );
  };

  const addCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!existingSkills.includes(trimmed)) {
      setExistingSkills((prev) => [...prev, trimmed]);
    }
    setCustomSkill('');
  };

  // Compare user target date vs realistic estimate
  const targetWeeks = useMemo(() => {
    const diffMs = new Date(targetDate + 'T00:00:00').getTime() - Date.now();
    return Math.max(1, Math.round(diffMs / (7 * 86400000)));
  }, [targetDate]);
  const timelineTight = targetWeeks < Math.round(estimatedWeeks * 0.65);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const config: RoadmapConfig = {
        careerId,
        currentEducation,
        skillLevel,
        existingSkills,
        dailyHours,
        daysPerWeek,
        targetDate,
        budget,
        preferredMethod,
      };
      const roadmap = generateRoadmap(careerId, config);
      const userRoadmap = {
        selectedCareerId: careerId,
        careerTitle: selectedCareer.title,
        roadmap,
        config,
        startedAt: new Date().toISOString(),
        targetDate,
        taskProgress: {},
        currentPhase: 1,
        xp: 0,
        level: 1,
        streak: 0,
      };
      setRoadmap(userRoadmap);
      await saveRoadmap();
      toast.success(`Personalized ${selectedCareer.title} roadmap generated!`);
      onGenerated?.();
    } catch {
      toast.error('Could not generate roadmap. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <Card className="border-primary-200">
      <div className="mb-6">
        <Badge variant="primary" className="mb-2">Step-by-Step Roadmap Setup</Badge>
        <h2 className="text-xl font-bold text-slate-900">Personalize Your Career Roadmap</h2>
        <p className="text-sm text-slate-500 mt-1">
          Provide your current background, schedule, and preferences so we schedule tasks realistically around your time.
        </p>
      </div>

      <div className="space-y-6">
        {/* 1. Selected Career + 2. Current Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Selected Career</label>
            <select
              className="input w-full"
              value={careerId}
              onChange={(e) => {
                const nextId = e.target.value;
                setCareerId(nextId);
                setTargetDate(defaultTargetDate(estimateRoadmapWeeks(nextId, dailyHours, daysPerWeek)));
              }}
            >
              {CAREERS.map((c) => (
                <option key={c.id} value={c.id}>{c.title} ({c.category})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Current Education</label>
            <select
              className="input w-full"
              value={currentEducation}
              onChange={(e) => setCurrentEducation(e.target.value)}
            >
              {EDUCATION_OPTIONS.map((ed) => (
                <option key={ed} value={ed}>{ed}</option>
              ))}
            </select>
          </div>
        </div>

        {/* 3. Current Skill Level */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Current Skill Level in {selectedCareer.title}</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'complete_beginner', label: 'Complete Beginner', sub: 'Starting from zero' },
              { id: 'some_basics', label: 'Some Basics', sub: 'Studied fundamentals' },
              { id: 'intermediate', label: 'Intermediate', sub: 'Practical familiarity' },
              { id: 'advanced', label: 'Advanced', sub: 'Ready for mastery/exams' },
            ].map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setSkillLevel(lvl.id as RoadmapConfig['skillLevel'])}
                className={`p-3 rounded-xl border text-left transition-colors ${
                  skillLevel === lvl.id
                    ? 'border-primary-500 bg-primary-50 text-primary-800'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="text-xs font-bold">{lvl.label}</div>
                <div className="text-[11px] opacity-80 mt-0.5">{lvl.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 4. Existing Skills */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Existing Skills (select any you already know)</label>
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {suggestedSkills.map((sk) => {
              const active = existingSkills.includes(sk);
              return (
                <button
                  key={sk}
                  type="button"
                  onClick={() => toggleSkill(sk)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300'
                  }`}
                >
                  {active ? '✓ ' : '+ '}{sk}
                </button>
              );
            })}
            {existingSkills
              .filter((sk) => !suggestedSkills.includes(sk))
              .map((sk) => (
                <button
                  key={sk}
                  type="button"
                  onClick={() => toggleSkill(sk)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-primary-600 text-white"
                >
                  {sk} <X className="w-3 h-3" />
                </button>
              ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              className="input flex-1 text-sm"
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addCustomSkill(); } }}
              placeholder="Add another existing skill (optional)..."
            />
            <Button type="button" variant="outline" size="sm" onClick={addCustomSkill} icon={<Plus className="w-4 h-4" />}>
              Add
            </Button>
          </div>
        </div>

        {/* 5. Daily Hours + 6. Days Per Week + 7. Target Completion Date */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-primary-500" /> Daily Learning Hours
            </label>
            <select
              className="input w-full"
              value={dailyHours}
              onChange={(e) => setDailyHours(Number(e.target.value))}
            >
              {[0.5, 1, 1.5, 2, 3, 4, 6].map((h) => (
                <option key={h} value={h}>{h} {h === 1 ? 'hour' : 'hours'} / day</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Available Days / Week</label>
            <select
              className="input w-full"
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(Number(e.target.value))}
            >
              {[2, 3, 4, 5, 6, 7].map((d) => (
                <option key={d} value={d}>{d} days / week</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-primary-500" /> Target Completion Date
            </label>
            <input
              type="date"
              className="input w-full"
              min={new Date().toISOString().slice(0, 10)}
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
            />
          </div>
        </div>

        <div className={`rounded-xl p-3.5 text-xs flex items-start gap-2.5 border ${
          timelineTight
            ? 'bg-amber-50 border-amber-200 text-amber-800'
            : 'bg-slate-50 border-slate-200 text-slate-600'
        }`}>
          {timelineTight && <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />}
          <div>
            At <strong>{dailyHours} hrs/day × {daysPerWeek} days/week</strong> ({Math.round(dailyHours * daysPerWeek * 10) / 10} hrs/week), realistic job-readiness for <strong>{selectedCareer.title}</strong> is typically around <strong>{estimatedWeeks} weeks</strong> ({selectedCareer.estimatedDuration}).
            {timelineTight && ' Your chosen target date is much tighter — consider allowing extra daily hours or adjusting expectations.'}
          </div>
        </div>

        {/* 8. Learning Budget + 9. Preferred Learning Method */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Learning Budget</label>
            <select
              className="input w-full"
              value={budget}
              onChange={(e) => setBudget(e.target.value as RoadmapConfig['budget'])}
            >
              {BUDGET_OPTIONS.map((b) => (
                <option key={b.value} value={b.value}>{b.label} — {b.desc}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Preferred Learning Method</label>
            <select
              className="input w-full"
              value={preferredMethod}
              onChange={(e) => setPreferredMethod(e.target.value as RoadmapConfig['preferredMethod'])}
            >
              {METHOD_OPTIONS.map((m) => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-3 pt-2 border-t border-slate-100">
          {onCancel && (
            <Button type="button" variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <Button
            size="lg"
            onClick={handleGenerate}
            loading={generating}
            icon={<Sparkles className="w-4 h-4" />}
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            Generate Personalized Roadmap
          </Button>
        </div>
      </div>
    </Card>
  );
}
