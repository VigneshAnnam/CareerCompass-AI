import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';
import { Plus, ExternalLink, GitBranch, Trash2, Edit3, FolderOpen } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import type { Project } from '../types';

const schema = z.object({
  title: z.string().min(2, 'Title required'),
  problemStatement: z.string().min(10, 'Describe the problem'),
  goal: z.string().min(5, 'Describe the goal'),
  technologies: z.string().min(1, 'At least one technology'),
  skills: z.string().min(1, 'At least one skill'),
  features: z.string().min(1, 'At least one feature'),
  githubUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  demoUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  status: z.enum(['in_progress', 'completed', 'paused']),
});
type FormData = z.infer<typeof schema>;

const statusColors: Record<string, 'success' | 'warning' | 'default'> = {
  completed: 'success', in_progress: 'warning', paused: 'default',
};
const statusLabels: Record<string, string> = {
  completed: 'Completed', in_progress: 'In Progress', paused: 'Paused',
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(() => {
    try { return JSON.parse(localStorage.getItem('cc_projects') ?? '[]'); } catch { return []; }
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const save = (ps: Project[]) => {
    setProjects(ps);
    localStorage.setItem('cc_projects', JSON.stringify(ps));
  };

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { status: 'in_progress' },
  });

  const openNew = () => {
    setEditingId(null);
    reset({ status: 'in_progress' });
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditingId(p.id);
    setValue('title', p.title);
    setValue('problemStatement', p.problemStatement);
    setValue('goal', p.goal);
    setValue('technologies', p.technologies.join(', '));
    setValue('skills', p.skills.join(', '));
    setValue('features', p.features.join(', '));
    setValue('githubUrl', p.githubUrl ?? '');
    setValue('demoUrl', p.demoUrl ?? '');
    setValue('status', p.status);
    setModalOpen(true);
  };

  const onSubmit = (data: FormData) => {
    if (editingId) {
      save(projects.map((p) =>
        p.id === editingId
          ? {
              ...p,
              ...data,
              technologies: data.technologies.split(',').map((s) => s.trim()).filter(Boolean),
              skills: data.skills.split(',').map((s) => s.trim()).filter(Boolean),
              features: data.features.split(',').map((s) => s.trim()).filter(Boolean),
              completedAt: data.status === 'completed' ? new Date().toISOString() : undefined,
            }
          : p,
      ));
      toast.success('Project updated!');
    } else {
      const newProject: Project = {
        id: `proj-${Date.now()}`,
        title: data.title,
        problemStatement: data.problemStatement,
        goal: data.goal,
        technologies: data.technologies.split(',').map((s) => s.trim()).filter(Boolean),
        skills: data.skills.split(',').map((s) => s.trim()).filter(Boolean),
        features: data.features.split(',').map((s) => s.trim()).filter(Boolean),
        githubUrl: data.githubUrl || undefined,
        demoUrl: data.demoUrl || undefined,
        status: data.status,
        createdAt: new Date().toISOString(),
        completedAt: data.status === 'completed' ? new Date().toISOString() : undefined,
      };
      save([newProject, ...projects]);
      toast.success('Project added!');
    }
    setModalOpen(false);
    reset();
  };

  const deleteProject = (id: string) => {
    if (!confirm('Delete this project?')) return;
    save(projects.filter((p) => p.id !== id));
    toast.success('Project deleted.');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Project Portfolio</h1>
          <p className="text-slate-500 mt-1">Build and showcase the projects from your learning roadmap</p>
        </div>
        <Button onClick={openNew} icon={<Plus className="w-4 h-4" />}>Add Project</Button>
      </div>

      {projects.length === 0 ? (
        <EmptyState
          icon={<FolderOpen className="w-8 h-8 text-primary-400" />}
          title="No projects yet"
          description="Add your first project to start building your portfolio."
          action={{ label: 'Add Project', onClick: openNew }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p) => (
            <Card key={p.id} className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-slate-900">{p.title}</h3>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-2">{p.problemStatement}</p>
                </div>
                <Badge variant={statusColors[p.status]}>{statusLabels[p.status]}</Badge>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase mb-1">Goal</div>
                <p className="text-sm text-slate-700">{p.goal}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {p.technologies.map((t, i) => (
                  <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">{t}</span>
                ))}
              </div>

              <div className="flex items-center gap-3 mt-auto pt-2 border-t border-slate-100">
                {p.githubUrl && (
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-slate-600 hover:text-primary-600">
                    <GitBranch className="w-3.5 h-3.5" /> GitHub
                  </a>
                )}
                {p.demoUrl && (
                  <a href={p.demoUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-slate-600 hover:text-primary-600">
                    <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                  </a>
                )}
                <div className="ml-auto flex gap-2">
                  <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-primary-600 transition-colors">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteProject(p.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-slate-500 hover:text-red-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Project' : 'Add New Project'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Project Title *</label>
            <input {...register('title')} className="input w-full" placeholder="e.g. Personal Finance Tracker" />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Problem Statement *</label>
            <textarea {...register('problemStatement')} className="input w-full min-h-[80px]" placeholder="What problem does this project solve?" />
            {errors.problemStatement && <p className="text-red-500 text-xs mt-1">{errors.problemStatement.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Goal *</label>
            <input {...register('goal')} className="input w-full" placeholder="What is the main outcome?" />
            {errors.goal && <p className="text-red-500 text-xs mt-1">{errors.goal.message}</p>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Technologies * <span className="text-slate-400 font-normal">(comma-separated)</span></label>
              <input {...register('technologies')} className="input w-full" placeholder="React, Node.js, PostgreSQL" />
              {errors.technologies && <p className="text-red-500 text-xs mt-1">{errors.technologies.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Skills Demonstrated *</label>
              <input {...register('skills')} className="input w-full" placeholder="API design, State management" />
              {errors.skills && <p className="text-red-500 text-xs mt-1">{errors.skills.message}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Key Features * <span className="text-slate-400 font-normal">(comma-separated)</span></label>
            <input {...register('features')} className="input w-full" placeholder="User auth, Dashboard, Export to CSV" />
            {errors.features && <p className="text-red-500 text-xs mt-1">{errors.features.message}</p>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">GitHub URL</label>
              <input {...register('githubUrl')} className="input w-full" placeholder="https://github.com/..." />
              {errors.githubUrl && <p className="text-red-500 text-xs mt-1">{errors.githubUrl.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Live Demo URL</label>
              <input {...register('demoUrl')} className="input w-full" placeholder="https://..." />
              {errors.demoUrl && <p className="text-red-500 text-xs mt-1">{errors.demoUrl.message}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select {...register('status')} className="input w-full">
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="paused">Paused</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Add Project'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
