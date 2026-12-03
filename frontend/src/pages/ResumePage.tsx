import { useState, useRef } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store';
import { Plus, Trash2, Printer, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import type { ResumeData } from '../types';

function useLocalResume(userId: string) {
  const key = `cc_resume_${userId}`;
  const [resume, setResume] = useState<ResumeData>(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored) return JSON.parse(stored);
    } catch {}
    return {
      fullName: '', email: '', phone: '', location: '', linkedin: '', github: '', portfolio: '',
      summary: '', education: [], skills: [], projects: [], experience: [], certifications: [], achievements: [],
    };
  });

  const save = (data: ResumeData) => {
    setResume(data);
    localStorage.setItem(key, JSON.stringify(data));
    toast.success('Resume saved!');
  };

  return { resume, save };
}

type Section = 'basics' | 'summary' | 'education' | 'skills' | 'projects' | 'experience' | 'certifications';

export default function ResumePage() {
  const { user } = useAuthStore();
  const { resume, save } = useLocalResume(user?.id ?? 'guest');
  const [data, setData] = useState<ResumeData>({ ...resume });
  const [activeSection, setActiveSection] = useState<Section>('basics');
  const printRef = useRef<HTMLDivElement>(null);

  const update = (fields: Partial<ResumeData>) => setData((d) => ({ ...d, ...fields }));

  const handlePrint = () => window.print();

  const sections: { id: Section; label: string }[] = [
    { id: 'basics', label: 'Contact' },
    { id: 'summary', label: 'Summary' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certifications' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Resume Builder</h1>
          <p className="text-slate-500 mt-1">Build a professional resume from your learning progress</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => save(data)} icon={<Download className="w-4 h-4" />}>Save</Button>
          <Button onClick={handlePrint} icon={<Printer className="w-4 h-4" />}>Print / Export PDF</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Editor Panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Section tabs */}
          <div className="flex flex-wrap gap-1.5">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeSection === s.id ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <Card>
            {activeSection === 'basics' && (
              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 mb-3">Contact Information</h3>
                {(['fullName', 'email', 'phone', 'location', 'linkedin', 'github', 'portfolio'] as const).map((field) => (
                  <div key={field}>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{field}</label>
                    <input
                      className="input w-full"
                      value={(data as any)[field] ?? ''}
                      onChange={(e) => update({ [field]: e.target.value })}
                      placeholder={field}
                    />
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'summary' && (
              <div>
                <h3 className="font-bold text-slate-900 mb-3">Professional Summary</h3>
                <textarea
                  className="input w-full min-h-[160px]"
                  value={data.summary}
                  onChange={(e) => update({ summary: e.target.value })}
                  placeholder="A brief, impactful summary of your skills and goals (3-4 sentences)…"
                />
              </div>
            )}

            {activeSection === 'education' && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-slate-900">Education</h3>
                  <Button size="sm" variant="ghost" onClick={() => update({ education: [...data.education, { institution: '', degree: '', year: '', gpa: '' }] })} icon={<Plus className="w-3.5 h-3.5" />}>Add</Button>
                </div>
                {data.education.map((edu, i) => (
                  <div key={i} className="border border-slate-100 rounded-lg p-3 mb-3 space-y-2">
                    <div className="flex justify-end">
                      <button onClick={() => update({ education: data.education.filter((_, j) => j !== i) })} className="text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                    {(['institution', 'degree', 'year', 'gpa'] as const).map((f) => (
                      <input key={f} className="input w-full" placeholder={f} value={edu[f] ?? ''} onChange={(e) => {
                        const updated = [...data.education];
                        updated[i] = { ...updated[i], [f]: e.target.value };
                        update({ education: updated });
                      }} />
                    ))}
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'skills' && (
              <div>
                <h3 className="font-bold text-slate-900 mb-3">Skills</h3>
                <textarea
                  className="input w-full min-h-[120px]"
                  value={data.skills.join(', ')}
                  onChange={(e) => update({ skills: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })}
                  placeholder="React, Python, SQL, Figma, Git, … (comma-separated)"
                />
              </div>
            )}

            {activeSection === 'projects' && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-slate-900">Projects</h3>
                  <Button size="sm" variant="ghost" onClick={() => update({ projects: [...data.projects, { title: '', description: '', technologies: [], url: '' }] })} icon={<Plus className="w-3.5 h-3.5" />}>Add</Button>
                </div>
                {data.projects.map((proj, i) => (
                  <div key={i} className="border border-slate-100 rounded-lg p-3 mb-3 space-y-2">
                    <div className="flex justify-end">
                      <button onClick={() => update({ projects: data.projects.filter((_, j) => j !== i) })} className="text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                    <input className="input w-full" placeholder="Project title" value={proj.title} onChange={(e) => { const p = [...data.projects]; p[i] = { ...p[i], title: e.target.value }; update({ projects: p }); }} />
                    <textarea className="input w-full" placeholder="Short description" value={proj.description} onChange={(e) => { const p = [...data.projects]; p[i] = { ...p[i], description: e.target.value }; update({ projects: p }); }} />
                    <input className="input w-full" placeholder="Technologies (comma-separated)" value={proj.technologies.join(', ')} onChange={(e) => { const p = [...data.projects]; p[i] = { ...p[i], technologies: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) }; update({ projects: p }); }} />
                    <input className="input w-full" placeholder="URL (optional)" value={proj.url ?? ''} onChange={(e) => { const p = [...data.projects]; p[i] = { ...p[i], url: e.target.value }; update({ projects: p }); }} />
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'experience' && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-slate-900">Experience</h3>
                  <Button size="sm" variant="ghost" onClick={() => update({ experience: [...data.experience, { company: '', role: '', duration: '', description: '' }] })} icon={<Plus className="w-3.5 h-3.5" />}>Add</Button>
                </div>
                {data.experience.map((exp, i) => (
                  <div key={i} className="border border-slate-100 rounded-lg p-3 mb-3 space-y-2">
                    <div className="flex justify-end">
                      <button onClick={() => update({ experience: data.experience.filter((_, j) => j !== i) })} className="text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                    {(['company', 'role', 'duration'] as const).map((f) => (
                      <input key={f} className="input w-full" placeholder={f} value={exp[f]} onChange={(e) => { const ex = [...data.experience]; ex[i] = { ...ex[i], [f]: e.target.value }; update({ experience: ex }); }} />
                    ))}
                    <textarea className="input w-full" placeholder="Description of responsibilities" value={exp.description} onChange={(e) => { const ex = [...data.experience]; ex[i] = { ...ex[i], description: e.target.value }; update({ experience: ex }); }} />
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'certifications' && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-slate-900">Certifications</h3>
                  <Button size="sm" variant="ghost" onClick={() => update({ certifications: [...data.certifications, { name: '', issuer: '', year: '' }] })} icon={<Plus className="w-3.5 h-3.5" />}>Add</Button>
                </div>
                {data.certifications.map((cert, i) => (
                  <div key={i} className="border border-slate-100 rounded-lg p-3 mb-3 space-y-2">
                    <div className="flex justify-end">
                      <button onClick={() => update({ certifications: data.certifications.filter((_, j) => j !== i) })} className="text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                    {(['name', 'issuer', 'year'] as const).map((f) => (
                      <input key={f} className="input w-full" placeholder={f} value={cert[f]} onChange={(e) => { const c = [...data.certifications]; c[i] = { ...c[i], [f]: e.target.value }; update({ certifications: c }); }} />
                    ))}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-3">
          <div ref={printRef} id="resume-preview" className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm print:shadow-none print:border-none print:rounded-none font-sans text-sm space-y-5">
            {/* Header */}
            <div className="border-b-2 border-primary-600 pb-4">
              <h1 className="text-2xl font-black text-slate-900">{data.fullName || 'Your Name'}</h1>
              <div className="flex flex-wrap gap-3 text-slate-600 text-xs mt-1">
                {data.email && <span>{data.email}</span>}
                {data.phone && <span>· {data.phone}</span>}
                {data.location && <span>· {data.location}</span>}
                {data.linkedin && <a href={data.linkedin} className="text-primary-600">{data.linkedin}</a>}
                {data.github && <a href={data.github} className="text-primary-600">{data.github}</a>}
                {data.portfolio && <a href={data.portfolio} className="text-primary-600">{data.portfolio}</a>}
              </div>
            </div>

            {/* Summary */}
            {data.summary && (
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-primary-600 mb-1">Summary</h2>
                <p className="text-slate-700 leading-relaxed">{data.summary}</p>
              </div>
            )}

            {/* Skills */}
            {data.skills.length > 0 && (
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-primary-600 mb-2">Skills</h2>
                <div className="flex flex-wrap gap-1.5">
                  {data.skills.map((s, i) => <span key={i} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">{s}</span>)}
                </div>
              </div>
            )}

            {/* Education */}
            {data.education.length > 0 && (
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-primary-600 mb-2">Education</h2>
                {data.education.map((e, i) => (
                  <div key={i} className="mb-2">
                    <div className="flex justify-between font-semibold text-slate-900">
                      <span>{e.institution}</span><span>{e.year}</span>
                    </div>
                    <div className="text-slate-600">{e.degree}{e.gpa ? ` · GPA: ${e.gpa}` : ''}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Experience */}
            {data.experience.length > 0 && (
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-primary-600 mb-2">Experience</h2>
                {data.experience.map((e, i) => (
                  <div key={i} className="mb-3">
                    <div className="flex justify-between font-semibold text-slate-900">
                      <span>{e.role} · {e.company}</span><span>{e.duration}</span>
                    </div>
                    <p className="text-slate-600 mt-0.5">{e.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Projects */}
            {data.projects.length > 0 && (
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-primary-600 mb-2">Projects</h2>
                {data.projects.map((p, i) => (
                  <div key={i} className="mb-2">
                    <div className="font-semibold text-slate-900">{p.title}</div>
                    <p className="text-slate-600">{p.description}</p>
                    <div className="text-xs text-slate-400 mt-0.5">{p.technologies.join(', ')}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Certifications */}
            {data.certifications.length > 0 && (
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-primary-600 mb-2">Certifications</h2>
                {data.certifications.map((c, i) => (
                  <div key={i} className="text-slate-700">{c.name} · {c.issuer} · {c.year}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
