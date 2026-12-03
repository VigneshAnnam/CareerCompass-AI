import { useRef, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import {
  useAuthStore,
  useUIStore,
  useAssessmentStore,
  exportAllProgress,
  importAllProgress,
  resetAllProgress,
} from '../store';
import { useNavigate } from 'react-router-dom';
import { User, Moon, Sun, Trash2, Shield, Download, Upload, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, setUser } = useAuthStore();
  const { darkMode, toggleDarkMode } = useUIStore();
  const { resetAssessment } = useAssessmentStore();

  const [name, setName] = useState(user?.fullName ?? '');
  const [saved, setSaved] = useState(false);
  const [confirmAction, setConfirmAction] = useState<'assessment' | 'all' | null>(null);
  const [pendingImportJson, setPendingImportJson] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSaveName = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      toast.error('Please enter a display name.');
      return;
    }
    setUser(
      user
        ? { ...user, fullName: trimmed }
        : { id: 'local-user', fullName: trimmed, email: '', createdAt: new Date().toISOString() }
    );
    toast.success('Display name saved locally.');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExport = () => {
    try {
      const backup = exportAllProgress();
      const json = JSON.stringify(backup, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `careercompass-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('Progress backup downloaded as JSON.');
    } catch {
      toast.error('Could not export local progress.');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result ?? '');
        const parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== 'object' || !parsed.assessment || !parsed.roadmap) {
          toast.error('Invalid CareerCompass backup file.');
          return;
        }
        setPendingImportJson(text);
      } catch {
        toast.error('Could not parse JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmImport = () => {
    if (!pendingImportJson) return;
    try {
      importAllProgress(pendingImportJson);
      setPendingImportJson(null);
      toast.success('Progress restored from backup!');
    } catch {
      toast.error('Failed to import backup file.');
    }
  };

  const handleConfirmReset = () => {
    if (confirmAction === 'assessment') {
      resetAssessment();
      toast.success('Assessment reset. Your roadmap and tasks remain.');
      setConfirmAction(null);
      return;
    }
    if (confirmAction === 'all') {
      resetAllProgress();
      toast.success('All local progress cleared. Starting fresh.');
      setConfirmAction(null);
      navigate('/dashboard');
    }
  };

  return (
    <div className="space-y-6 max-w-2xl animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Settings &amp; Local Data</h1>
        <p className="text-slate-500 mt-1">Manage appearance preferences and browser data backup — no account required</p>
      </div>

      {/* Optional Display Name */}
      <Card>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Local Display Preferences</h2>
              <p className="text-xs text-slate-500">Stored strictly in your browser — zero sign-up needed</p>
            </div>
          </div>
          <Badge variant="success">Account-Free</Badge>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Display Name (Optional)</label>
            <input
              className="input w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Alex"
            />
          </div>
          <Button onClick={handleSaveName} loading={saved} size="sm">
            {saved ? 'Saved!' : 'Save Display Name'}
          </Button>
        </div>
      </Card>

      {/* Appearance */}
      <Card>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center">
            {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </div>
          <h2 className="font-bold text-slate-900">Appearance</h2>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-slate-800">Dark Mode</div>
            <div className="text-xs text-slate-500">Switch between light and dark theme</div>
          </div>
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-primary-600' : 'bg-slate-200'}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${darkMode ? 'translate-x-7' : 'translate-x-1'}`} />
          </button>
        </div>
      </Card>

      {/* Export, Import & Reset Progress */}
      <Card>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Backup, Restore &amp; Reset Progress</h2>
            <p className="text-xs text-slate-500">Export your assessment, matches, roadmap, skills, and portfolio to JSON or restore from a file</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-slate-100">
            <div>
              <div className="text-sm font-medium text-slate-800">Export Progress (JSON)</div>
              <div className="text-xs text-slate-500">Download a backup of your assessment, career selection, roadmap, tasks, and projects.</div>
            </div>
            <Button variant="secondary" size="sm" onClick={handleExport} icon={<Download className="w-3.5 h-3.5" />}>
              Export JSON
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-slate-100">
            <div>
              <div className="text-sm font-medium text-slate-800">Import Progress (JSON)</div>
              <div className="text-xs text-slate-500">Restore a previously exported CareerCompass JSON backup file.</div>
            </div>
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
                data-testid="import-progress-input"
              />
              <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} icon={<Upload className="w-3.5 h-3.5" />}>
                Import JSON
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-slate-100">
            <div>
              <div className="text-sm font-medium text-slate-800">Reset Assessment Only</div>
              <div className="text-xs text-slate-500">Clear assessment answers and career matches while keeping your roadmap and tasks.</div>
            </div>
            <Button variant="outline" size="sm" onClick={() => setConfirmAction('assessment')}>
              Reset Assessment
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div>
              <div className="text-sm font-medium text-red-700">Reset All Progress</div>
              <div className="text-xs text-slate-500">Permanently clears assessment, career selection, roadmap, tasks, skills, and portfolio from this browser.</div>
            </div>
            <Button variant="danger" size="sm" onClick={() => setConfirmAction('all')} icon={<Trash2 className="w-3.5 h-3.5" />}>
              Reset All Progress
            </Button>
          </div>
        </div>
      </Card>

      {/* Confirmation Modal for Reset */}
      <Modal
        open={confirmAction !== null}
        onClose={() => setConfirmAction(null)}
        title={confirmAction === 'all' ? 'Confirm Reset All Progress' : 'Confirm Reset Assessment'}
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 text-sm text-slate-700">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p>
              {confirmAction === 'all'
                ? 'This will remove all local assessment answers, career recommendations, selected roadmap, completed tasks, skill progress, and projects. Consider exporting a backup first.'
                : 'This will clear your assessment answers and career recommendations. Your active roadmap and completed tasks will stay intact.'}
            </p>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setConfirmAction(null)}>Cancel</Button>
            <Button variant="danger" size="sm" onClick={handleConfirmReset}>
              {confirmAction === 'all' ? 'Confirm Reset All' : 'Confirm Reset Assessment'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Confirmation Modal for Import */}
      <Modal
        open={pendingImportJson !== null}
        onClose={() => setPendingImportJson(null)}
        title="Confirm Import Backup"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-700">
            Importing this backup file will replace your current assessment, career recommendations, roadmap, and task progress in this browser.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setPendingImportJson(null)}>Cancel</Button>
            <Button size="sm" onClick={handleConfirmImport}>Restore Backup</Button>
          </div>
        </div>
      </Modal>

      <p className="text-xs text-center text-slate-400">CareerCompass AI · v1.0.0 · All data stored locally in your browser</p>
    </div>
  );
}
