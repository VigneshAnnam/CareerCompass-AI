import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CAREERS } from '../data/careers';
import { useAssessmentStore, useFavoritesStore } from '../store';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ArrowLeft, GitCompare, CheckCircle2, XCircle, ChevronRight } from 'lucide-react';

export default function CareerComparisonPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { careerMatches, assessment } = useAssessmentStore();
  const { compareIds } = useFavoritesStore();

  const aId = searchParams.get('a') ?? compareIds[0] ?? CAREERS[0]?.id;
  const bId = searchParams.get('b') ?? compareIds[1] ?? CAREERS[1]?.id;
  const cId = searchParams.get('c') ?? compareIds[2] ?? '';

  const [selectedIds, setSelectedIds] = useState<[string, string, string]>([aId, bId, cId]);

  const selectedCareers = useMemo(
    () => selectedIds.map((id) => (id ? CAREERS.find((c) => c.id === id) ?? null : null)),
    [selectedIds]
  );

  const activeCareers = selectedCareers.filter((c): c is NonNullable<typeof c> => c !== null);

  const updateSlot = (idx: number, val: string) => {
    setSelectedIds((prev) => {
      const next: [string, string, string] = [...prev] as [string, string, string];
      next[idx] = val;
      return next;
    });
  };

  const rows = [
    { label: 'Domain', render: (c: NonNullable<typeof selectedCareers[0]>) => <span className="text-slate-800">{c.category}</span> },
    { label: 'Core RIASEC', render: (c: NonNullable<typeof selectedCareers[0]>) => <div className="flex flex-wrap gap-1">{c.coreRiasec.map((r) => <Badge key={r} variant="primary" size="sm">{r}</Badge>)}</div> },
    { label: 'Difficulty', render: (c: NonNullable<typeof selectedCareers[0]>) => <Badge variant={c.difficulty === 'beginner' ? 'success' : c.difficulty === 'intermediate' ? 'warning' : 'danger'}>{c.difficulty}</Badge> },
    { label: 'Est. Duration', render: (c: NonNullable<typeof selectedCareers[0]>) => <span className="text-slate-800">{c.estimatedDuration}</span> },
    {
      label: 'Your Match',
      render: (c: NonNullable<typeof selectedCareers[0]>) => {
        const match = assessment.isComplete ? careerMatches.find((m) => m.careerId === c.id) : undefined;
        return match ? (
          <div>
            <div className="text-primary-700 font-bold">{match.score}%</div>
            <ProgressBar value={match.score} size="sm" className="w-24" />
          </div>
        ) : <span className="text-slate-400">Not assessed</span>;
      },
    },
    { label: 'Work Environment', render: (c: NonNullable<typeof selectedCareers[0]>) => <span className="text-xs text-slate-700">{c.workEnvironment}</span> },
    { label: 'Education', render: (c: NonNullable<typeof selectedCareers[0]>) => <span className="text-xs text-slate-700">{c.educationRequirements[0]}</span> },
    { label: 'Eligibility / Exams', render: (c: NonNullable<typeof selectedCareers[0]>) => <span className="text-xs text-amber-800">{c.eligibilityRequirements[0]}</span> },
    { label: 'Future Outlook', render: (c: NonNullable<typeof selectedCareers[0]>) => <span className="text-xs text-slate-700">{c.futureOutlook}</span> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <Button variant="ghost" size="sm" onClick={() => navigate('/careers')} icon={<ArrowLeft className="w-4 h-4" />}>
          Back to Careers
        </Button>
        <h1 className="text-2xl font-black text-slate-900 mt-2 flex items-center gap-2">
          <GitCompare className="w-6 h-6 text-primary-500" /> Career Comparison
        </h1>
        <p className="text-slate-500 mt-1">Compare up to 3 careers side-by-side across interests, eligibility, and growth.</p>
      </div>

      {/* Career selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[0, 1, 2].map((idx) => (
          <div key={idx}>
            <label className="block text-sm font-semibold text-slate-600 mb-1">
              Career {String.fromCharCode(65 + idx)} {idx === 2 ? '(Optional)' : ''}
            </label>
            <select
              className="input w-full"
              value={selectedIds[idx]}
              onChange={(e) => updateSlot(idx, e.target.value)}
            >
              {idx === 2 && <option value="">— None —</option>}
              {CAREERS.map((c) => (
                <option key={c.id} value={c.id}>{c.title} ({c.category})</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {activeCareers.length >= 2 && (
        <>
          {/* Header cards */}
          <div className={`grid grid-cols-1 ${activeCareers.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'} gap-4`}>
            {activeCareers.map((career, i) => {
              const match = assessment.isComplete ? careerMatches.find((m) => m.careerId === career.id) : undefined;
              return (
                <div key={career.id} className={`rounded-2xl border p-5 ${i === 0 ? 'bg-primary-50 border-primary-200' : i === 1 ? 'bg-violet-50 border-violet-200' : 'bg-emerald-50 border-emerald-200'}`}>
                  <div className="text-xs font-semibold text-slate-500 mb-1">{career.category}</div>
                  <h2 className="text-lg font-black text-slate-900 mb-1">{career.title}</h2>
                  <p className="text-xs text-slate-600 mb-3 line-clamp-2">{career.description}</p>
                  {match && (
                    <div className="text-2xl font-black text-primary-600">{match.score}%<span className="text-xs font-medium text-slate-500 ml-1">match</span></div>
                  )}
                  <Button size="sm" className="mt-3" onClick={() => navigate(`/careers/${career.id}`)}>
                    View Details <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </div>
              );
            })}
          </div>

          {/* Comparison table */}
          <Card padding="none" className="overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left p-4 font-bold text-slate-500 w-44">Attribute</th>
                  {activeCareers.map((c) => (
                    <th key={c.id} className="text-left p-4 font-bold text-slate-900">{c.title}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                    <td className="p-4 font-semibold text-slate-500 align-top">{row.label}</td>
                    {activeCareers.map((c) => (
                      <td key={c.id} className="p-4 align-top">{row.render(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* Pros & Cons side by side */}
          <div className={`grid grid-cols-1 ${activeCareers.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'} gap-5`}>
            {activeCareers.map((career) => (
              <Card key={career.id}>
                <h3 className="font-bold text-slate-900 mb-3">{career.title}</h3>
                <div className="mb-4">
                  <div className="text-xs font-semibold text-green-700 uppercase mb-2">Pros</div>
                  <ul className="space-y-1.5">
                    {career.pros.slice(0, 3).map((p, pi) => (
                      <li key={pi} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-xs font-semibold text-red-600 uppercase mb-2">Challenges</div>
                  <ul className="space-y-1.5">
                    {career.cons.slice(0, 3).map((c, ci) => (
                      <li key={ci} className="flex items-start gap-2 text-xs text-slate-700">
                        <XCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
