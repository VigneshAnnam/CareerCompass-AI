import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Compass, CheckCircle2 } from 'lucide-react';
import { useAuthStore, useProfileStore } from '../store';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import toast from 'react-hot-toast';
import type { UserProfile } from '../types';

const STEPS = [
  { id: 1, title: 'About You', subtitle: 'Tell us a bit about yourself' },
  { id: 2, title: 'Education', subtitle: 'Your academic background' },
  { id: 3, title: 'Current Skills', subtitle: 'What you already know' },
  { id: 4, title: 'Learning Setup', subtitle: 'How you learn best' },
  { id: 5, title: 'Career Goals', subtitle: 'What you are aiming for' },
  { id: 6, title: 'Practical Details', subtitle: 'Your available resources' },
];

const AGE_RANGES = ['Under 18', '18–22', '23–27', '28–35', '36–45', '46+'];
const EDUCATION_LEVELS = ['High School', 'Diploma / Polytechnic', "Bachelor's Degree (ongoing)", "Bachelor's Degree (completed)", "Master's Degree", 'PhD', 'Self-taught', 'Other'];
const EMPLOYMENT_STATUSES = ['Student', 'Fresh Graduate', 'Working Professional', 'Unemployed (looking)', 'Freelancer', 'Entrepreneur'];
const LEARNING_STYLES = ['Video tutorials', 'Reading documentation / books', 'Hands-on projects', 'Structured courses with exercises', 'Mentorship or coaching', 'Mix of everything'];
const WORK_ENVS = ['Remote (fully)', 'Office (fully)', 'Hybrid (mix)', 'Flexible / Not decided yet'];
const BUDGETS = ['No budget — free resources only', 'Small (< ₹5,000 for courses)', 'Moderate (₹5,000–20,000)', 'Flexible — willing to invest significantly'];
const DAILY_HOURS = ['Less than 1 hour', '1–2 hours', '2–4 hours', '4+ hours'];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { saveProfile } = useProfileStore();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState<Partial<UserProfile>>({
    technicalSkills: [],
    softSkills: [],
  });

  const update = (field: keyof UserProfile, value: unknown) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleSkill = (field: 'technicalSkills' | 'softSkills', skill: string) => {
    setData((prev) => {
      const existing = (prev[field] ?? []) as string[];
      return {
        ...prev,
        [field]: existing.includes(skill) ? existing.filter((s) => s !== skill) : [...existing, skill],
      };
    });
  };

  const TECH_SKILLS = ['Python', 'JavaScript', 'SQL', 'HTML/CSS', 'Java', 'C/C++', 'Excel', 'Figma', 'Photoshop', 'React', 'Node.js', 'None yet'];
  const SOFT_SKILLS = ['Communication', 'Leadership', 'Problem Solving', 'Creativity', 'Teamwork', 'Attention to Detail', 'Time Management', 'Research', 'Adaptability'];

  const handleFinish = async () => {
    setSaving(true);
    try {
      const profile: UserProfile = {
        ...data,
        userId: user?.id ?? '',
        onboardingComplete: true,
      } as UserProfile;
      await saveProfile(profile);
      toast.success('Profile saved! Now take your career assessment.');
      navigate('/assessment');
    } catch {
      toast.error('Could not save profile, but you can continue.');
      navigate('/assessment');
    } finally {
      setSaving(false);
    }
  };

  const OptionButton = ({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) => (
    <button
      type="button"
      onClick={onClick}
      className={`text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-150 ${
        selected
          ? 'border-primary-500 bg-primary-50 text-primary-700'
          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
      }`}
    >
      {selected && <CheckCircle2 className="w-4 h-4 inline mr-1.5 text-primary-600" />}
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-2xl animate-fade-in">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
              <Compass className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-sm">CareerCompass AI</span>
          </div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{STEPS[step - 1].title}</h2>
              <p className="text-slate-500 text-sm">{STEPS[step - 1].subtitle}</p>
            </div>
            <span className="text-sm text-slate-500">Step {step} of {STEPS.length}</span>
          </div>
          <ProgressBar value={step} max={STEPS.length} />
        </div>

        {/* Step content */}
        <div className="p-6 min-h-64">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Country / Location</label>
                <input
                  type="text"
                  placeholder="e.g. India, Nigeria, Philippines..."
                  value={data.country ?? ''}
                  onChange={(e) => update('country', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Age Range (optional)</label>
                <div className="grid grid-cols-3 gap-2">
                  {AGE_RANGES.map((r) => (
                    <OptionButton key={r} label={r} selected={data.ageRange === r} onClick={() => update('ageRange', r)} />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Current Employment Status</label>
                <div className="grid grid-cols-2 gap-2">
                  {EMPLOYMENT_STATUSES.map((s) => (
                    <OptionButton key={s} label={s} selected={data.employmentStatus === s} onClick={() => update('employmentStatus', s)} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Education Level</label>
                <div className="grid grid-cols-2 gap-2">
                  {EDUCATION_LEVELS.map((e) => (
                    <OptionButton key={e} label={e} selected={data.educationLevel === e} onClick={() => update('educationLevel', e)} />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Degree / Stream (optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Computer Science, Commerce, BCA..."
                  value={data.degreeStream ?? ''}
                  onChange={(e) => update('degreeStream', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Graduation Year (optional)</label>
                <input
                  type="text"
                  placeholder="e.g. 2024, 2025..."
                  value={data.graduationYear ?? ''}
                  onChange={(e) => update('graduationYear', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Technical Skills</label>
                <p className="text-xs text-slate-500 mb-3">Select all that apply — be honest, this helps personalize your roadmap</p>
                <div className="grid grid-cols-3 gap-2">
                  {TECH_SKILLS.map((s) => (
                    <OptionButton
                      key={s} label={s}
                      selected={(data.technicalSkills ?? []).includes(s)}
                      onClick={() => toggleSkill('technicalSkills', s)}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Soft Skills</label>
                <div className="grid grid-cols-3 gap-2">
                  {SOFT_SKILLS.map((s) => (
                    <OptionButton
                      key={s} label={s}
                      selected={(data.softSkills ?? []).includes(s)}
                      onClick={() => toggleSkill('softSkills', s)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Learning Style</label>
                <div className="grid grid-cols-2 gap-2">
                  {LEARNING_STYLES.map((s) => (
                    <OptionButton key={s} label={s} selected={data.learningStyle === s} onClick={() => update('learningStyle', s)} />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Daily Learning Time Available</label>
                <div className="grid grid-cols-2 gap-2">
                  {DAILY_HOURS.map((h) => (
                    <OptionButton key={h} label={h} selected={data.dailyLearningHours === DAILY_HOURS.indexOf(h) + 1} onClick={() => update('dailyLearningHours', DAILY_HOURS.indexOf(h) + 1)} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">What is your main career goal?</label>
                <textarea
                  rows={3}
                  placeholder="e.g. I want to become a software developer and work at a tech company within 1 year..."
                  value={data.careerGoal ?? ''}
                  onChange={(e) => update('careerGoal', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Work Environment</label>
                <div className="grid grid-cols-2 gap-2">
                  {WORK_ENVS.map((e) => (
                    <OptionButton key={e} label={e} selected={data.preferredWorkEnv === e} onClick={() => update('preferredWorkEnv', e)} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Learning Budget</label>
                <div className="space-y-2">
                  {BUDGETS.map((b) => (
                    <OptionButton key={b} label={b} selected={data.budget === b} onClick={() => update('budget', b)} />
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-3 p-3 border rounded-lg flex-1 cursor-pointer hover:border-primary-300 transition-colors">
                  <input
                    type="checkbox"
                    checked={data.hasLaptop ?? false}
                    onChange={(e) => update('hasLaptop', e.target.checked)}
                    className="w-4 h-4 text-primary-600 rounded"
                  />
                  <span className="text-sm font-medium text-slate-700">I have a laptop/computer</span>
                </label>
                <label className="flex items-center gap-3 p-3 border rounded-lg flex-1 cursor-pointer hover:border-primary-300 transition-colors">
                  <input
                    type="checkbox"
                    checked={data.hasInternet ?? false}
                    onChange={(e) => update('hasInternet', e.target.checked)}
                    className="w-4 h-4 text-primary-600 rounded"
                  />
                  <span className="text-sm font-medium text-slate-700">I have reliable internet</span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="p-6 border-t border-slate-200 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1}
            icon={<ChevronLeft className="w-4 h-4" />}
          >
            Back
          </Button>

          <div className="flex gap-1.5">
            {STEPS.map((s) => (
              <div key={s.id} className={`w-2 h-2 rounded-full transition-colors ${s.id <= step ? 'bg-primary-600' : 'bg-slate-300'}`} />
            ))}
          </div>

          {step < STEPS.length ? (
            <Button onClick={() => setStep((s) => s + 1)} iconRight={<ChevronRight className="w-4 h-4" />}>
              Next
            </Button>
          ) : (
            <Button onClick={handleFinish} loading={saving} iconRight={<CheckCircle2 className="w-4 h-4" />}>
              Finish & Start Assessment
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
