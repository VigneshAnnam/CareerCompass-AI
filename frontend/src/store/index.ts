import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserProfile, AssessmentData, UserRoadmap, CareerMatch, DimensionScores, MatchWeights } from '../types';
import { CAREERS } from '../data/careers';
import api from '../lib/api';

export const DEFAULT_MATCH_WEIGHTS: MatchWeights = {
  interest: 0.30,
  aptitude: 0.20,
  skills: 0.15,
  workStyle: 0.10,
  values: 0.10,
  lifestyle: 0.10,
  trial: 0.05,
};

// ─── Auth Store ────────────────────────────────────────────────────────────────
interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (fullName: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password });
        localStorage.setItem('cc_token', data.token);
        set({ user: data.user, token: data.token, isAuthenticated: true });
      },
      signup: async (fullName, email, password) => {
        const { data } = await api.post('/auth/signup', { fullName, email, password });
        localStorage.setItem('cc_token', data.token);
        set({ user: data.user, token: data.token, isAuthenticated: true });
      },
      logout: () => {
        localStorage.removeItem('cc_token');
        localStorage.removeItem('cc_user');
        set({ user: null, token: null, isAuthenticated: false });
      },
      setUser: (user) => set({ user }),
    }),
    { name: 'cc_auth', partialize: (s) => ({ user: s.user, token: s.token, isAuthenticated: s.isAuthenticated }) }
  )
);

// ─── Profile Store ─────────────────────────────────────────────────────────────
interface ProfileStore {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  saveProfile: (profile: UserProfile) => Promise<void>;
}

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      profile: null,
      setProfile: (profile) => set({ profile }),
      saveProfile: async (profile) => {
        set({ profile });
        if (!localStorage.getItem('cc_token')) return;
        try {
          const { data } = await api.put('/user/profile', profile);
          set({ profile: data });
        } catch {
          // Keep localStorage state
        }
      },
    }),
    { name: 'cc_profile' }
  )
);

// ─── Assessment Store ──────────────────────────────────────────────────────────
interface AssessmentStore {
  assessment: AssessmentData;
  dimensionScores: Partial<DimensionScores> | null;
  careerMatches: CareerMatch[];
  trialScores: Record<string, number>;
  weights: MatchWeights;
  setAnswer: (questionId: string, selectedOption: string, value: number, section: string) => void;
  setSection: (section: number) => void;
  setQuestion: (question: number) => void;
  completeSection: (sectionId: string) => void;
  setComplete: () => void;
  setDimensionScores: (scores: Partial<DimensionScores>) => void;
  setCareerMatches: (matches: CareerMatch[]) => void;
  setTrialScore: (careerId: string, score: number) => void;
  setWeights: (weights: MatchWeights) => void;
  saveAssessment: () => Promise<void>;
  resetAssessment: () => void;
}

const defaultAssessment: AssessmentData = {
  answers: [],
  currentSection: 0,
  currentQuestion: 0,
  completedSections: [],
  isComplete: false,
};

export const useAssessmentStore = create<AssessmentStore>()(
  persist(
    (set, get) => ({
      assessment: defaultAssessment,
      dimensionScores: null,
      careerMatches: [],
      trialScores: {},
      weights: DEFAULT_MATCH_WEIGHTS,
      setAnswer: (questionId, selectedOption, value, section) =>
        set((s) => {
          const existing = s.assessment.answers.findIndex((a) => a.questionId === questionId);
          const answers = [...s.assessment.answers];
          if (existing >= 0) answers[existing] = { questionId, selectedOption, value, section };
          else answers.push({ questionId, selectedOption, value, section });
          return {
            assessment: {
              ...s.assessment,
              answers,
              startedAt: s.assessment.startedAt ?? new Date().toISOString(),
            },
          };
        }),
      setSection: (n) => set((s) => ({ assessment: { ...s.assessment, currentSection: n } })),
      setQuestion: (n) => set((s) => ({ assessment: { ...s.assessment, currentQuestion: n } })),
      completeSection: (id) =>
        set((s) => ({
          assessment: {
            ...s.assessment,
            completedSections: s.assessment.completedSections.includes(id)
              ? s.assessment.completedSections
              : [...s.assessment.completedSections, id],
          },
        })),
      setComplete: () =>
        set((s) => ({ assessment: { ...s.assessment, isComplete: true, completedAt: new Date().toISOString() } })),
      setDimensionScores: (scores) => set({ dimensionScores: scores }),
      setCareerMatches: (matches) => set({ careerMatches: matches }),
      setTrialScore: (careerId, score) =>
        set((s) => ({ trialScores: { ...s.trialScores, [careerId]: score } })),
      setWeights: (weights) => set({ weights }),
      saveAssessment: async () => {
        if (!localStorage.getItem('cc_token')) return;
        try {
          const state = get();
          await api.put('/user/assessment', {
            answers: state.assessment.answers,
            dimensionScores: state.dimensionScores,
            careerMatches: state.careerMatches,
            trialScores: state.trialScores,
            isComplete: state.assessment.isComplete,
          });
        } catch { /* silent fail - data is persisted locally */ }
      },
      resetAssessment: () => set({ assessment: defaultAssessment, dimensionScores: null, careerMatches: [] }),
    }),
    { name: 'cc_assessment' }
  )
);

// ─── Roadmap Store ─────────────────────────────────────────────────────────────
function computeSkillProgress(roadmapState: UserRoadmap, taskProgress: UserRoadmap['taskProgress']): Record<string, number> {
  const career = CAREERS.find((c) => c.id === roadmapState.selectedCareerId);
  const allTasks = roadmapState.roadmap.phases.flatMap((p) => p.tasks);
  const completedTasks = allTasks.filter((t) => taskProgress[t.id]?.status === 'completed');
  const overallRatio = allTasks.length > 0 ? completedTasks.length / allTasks.length : 0;

  const progress: Record<string, number> = {};
  const existingSet = new Set((roadmapState.config?.existingSkills ?? []).map((s) => s.toLowerCase()));

  (career?.skills ?? []).forEach((sk) => {
    const skLower = sk.name.toLowerCase();
    const matchedTasks = allTasks.filter((t) =>
      t.module.toLowerCase().includes(skLower) ||
      skLower.includes(t.module.toLowerCase()) ||
      (t.topics ?? []).some((tp) => tp.toLowerCase().includes(skLower) || skLower.includes(tp.toLowerCase())) ||
      (t.requiredTools ?? []).some((tl) => tl.toLowerCase().includes(skLower) || skLower.includes(tl.toLowerCase()))
    );
    let pct = 0;
    if (matchedTasks.length > 0) {
      const doneMatched = matchedTasks.filter((t) => taskProgress[t.id]?.status === 'completed').length;
      pct = Math.round((doneMatched / matchedTasks.length) * 100);
    } else {
      pct = Math.round(overallRatio * 100);
    }
    if (existingSet.has(skLower)) {
      pct = Math.max(pct, 50);
    }
    progress[sk.name] = Math.min(100, pct);
  });

  return progress;
}

function addDaysISO(baseDateStr: string, days: number): string {
  const d = new Date(baseDateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

interface RoadmapStore {
  selectedCareerId: string | null;
  userRoadmap: UserRoadmap | null;
  selectCareer: (careerId: string | null) => void;
  setRoadmap: (roadmap: UserRoadmap | null) => void;
  completeTask: (taskId: string, score?: number, notes?: string) => void;
  updateTaskStatus: (taskId: string, status: string) => void;
  saveTaskNotes: (taskId: string, notes: string) => void;
  rescheduleMissedTasks: () => number;
  rescheduleTask: (taskId: string, newDate: string) => void;
  addXp: (amount: number) => void;
  updateStreak: () => void;
  saveRoadmap: () => Promise<void>;
}

export const useRoadmapStore = create<RoadmapStore>()(
  persist(
    (set, get) => ({
      selectedCareerId: null,
      userRoadmap: null,
      selectCareer: (careerId) => set({ selectedCareerId: careerId }),
      setRoadmap: (roadmap) =>
        set(() => {
          if (!roadmap) return { userRoadmap: null, selectedCareerId: null };
          const skillProgress = computeSkillProgress(roadmap, roadmap.taskProgress);
          return {
            selectedCareerId: roadmap.selectedCareerId,
            userRoadmap: { ...roadmap, skillProgress },
          };
        }),
      completeTask: (taskId, score, notes) =>
        set((s) => {
          if (!s.userRoadmap) return s;
          const prev = s.userRoadmap.taskProgress[taskId];
          const taskProgress = {
            ...s.userRoadmap.taskProgress,
            [taskId]: {
              ...prev,
              taskId,
              status: 'completed' as const,
              completedAt: new Date().toISOString(),
              score: score ?? prev?.score,
              notes: notes !== undefined ? notes : prev?.notes,
              attempts: (prev?.attempts ?? 0) + 1,
            },
          };
          let currentPhase = 1;
          for (const ph of s.userRoadmap.roadmap.phases) {
            const doneInPhase = ph.tasks.filter((t) => taskProgress[t.id]?.status === 'completed').length;
            if (ph.tasks.length > 0 && doneInPhase >= Math.ceil(ph.tasks.length * 0.5)) {
              currentPhase = Math.min(s.userRoadmap.roadmap.phases.length, ph.phase + 1);
            } else {
              currentPhase = ph.phase;
              break;
            }
          }
          const skillProgress = computeSkillProgress(s.userRoadmap, taskProgress);
          return { userRoadmap: { ...s.userRoadmap, taskProgress, currentPhase, skillProgress } };
        }),
      updateTaskStatus: (taskId, status) =>
        set((s) => {
          if (!s.userRoadmap) return s;
          const existing = s.userRoadmap.taskProgress[taskId];
          return {
            userRoadmap: {
              ...s.userRoadmap,
              taskProgress: {
                ...s.userRoadmap.taskProgress,
                [taskId]: {
                  ...existing,
                  taskId,
                  status: status as any,
                  startedAt: existing?.startedAt ?? new Date().toISOString(),
                  attempts: existing?.attempts ?? 0,
                },
              },
            },
          };
        }),
      saveTaskNotes: (taskId, notes) =>
        set((s) => {
          if (!s.userRoadmap) return s;
          const existing = s.userRoadmap.taskProgress[taskId];
          return {
            userRoadmap: {
              ...s.userRoadmap,
              taskProgress: {
                ...s.userRoadmap.taskProgress,
                [taskId]: {
                  ...existing,
                  taskId,
                  status: existing?.status ?? 'in_progress',
                  notes,
                  attempts: existing?.attempts ?? 0,
                },
              },
            },
          };
        }),
      rescheduleMissedTasks: () => {
        const cur = get().userRoadmap;
        if (!cur) return 0;
        const todayStr = new Date().toISOString().slice(0, 10);
        const dailyMinutes = Math.max(30, (cur.config?.dailyHours ?? 2) * 60);
        const daysPerWeek = Math.min(7, Math.max(1, cur.config?.daysPerWeek ?? 5));
        const stepDays = Math.max(1, Math.round(7 / daysPerWeek));

        let shiftedCount = 0;
        let offsetDays = 0;
        let bucketMinutes = 0;

        const phases = cur.roadmap.phases.map((ph) => ({
          ...ph,
          tasks: ph.tasks.map((t) => {
            const done = cur.taskProgress[t.id]?.status === 'completed';
            if (!done && t.scheduledDate && t.scheduledDate < todayStr) {
              shiftedCount++;
              if (bucketMinutes + t.estimatedMinutes > dailyMinutes && bucketMinutes > 0) {
                offsetDays += stepDays;
                bucketMinutes = 0;
              }
              const newDate = addDaysISO(todayStr, offsetDays);
              bucketMinutes += t.estimatedMinutes;
              return { ...t, scheduledDate: newDate };
            }
            return t;
          }),
        }));

        if (shiftedCount > 0) {
          set({
            userRoadmap: {
              ...cur,
              roadmap: { ...cur.roadmap, phases },
            },
          });
        }
        return shiftedCount;
      },
      rescheduleTask: (taskId, newDate) =>
        set((s) => {
          if (!s.userRoadmap) return s;
          const phases = s.userRoadmap.roadmap.phases.map((ph) => ({
            ...ph,
            tasks: ph.tasks.map((t) => (t.id === taskId ? { ...t, scheduledDate: newDate } : t)),
          }));
          return {
            userRoadmap: {
              ...s.userRoadmap,
              roadmap: { ...s.userRoadmap.roadmap, phases },
            },
          };
        }),
      addXp: (amount) =>
        set((s) => {
          if (!s.userRoadmap) return s;
          const xp = s.userRoadmap.xp + amount;
          const level = Math.floor(xp / 500) + 1;
          return { userRoadmap: { ...s.userRoadmap, xp, level } };
        }),
      updateStreak: () =>
        set((s) => {
          if (!s.userRoadmap) return s;
          const today = new Date().toDateString();
          const last = s.userRoadmap.lastActivityDate;
          const yesterday = new Date(Date.now() - 86400000).toDateString();
          let streak = s.userRoadmap.streak;
          if (last !== today) {
            streak = last === yesterday ? streak + 1 : 1;
          }
          return { userRoadmap: { ...s.userRoadmap, streak, lastActivityDate: today } };
        }),
      saveRoadmap: async () => {
        if (!localStorage.getItem('cc_token')) return;
        try {
          const { userRoadmap } = get();
          if (userRoadmap) await api.put('/user/roadmap', userRoadmap);
        } catch { /* silent */ }
      },
    }),
    { name: 'cc_roadmap' }
  )
);

// ─── UI Store ──────────────────────────────────────────────────────────────────
interface UIStore {
  sidebarOpen: boolean;
  darkMode: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (v: boolean) => void;
  toggleDarkMode: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      sidebarOpen: typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
      darkMode: false,
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSidebarOpen: (v) => set({ sidebarOpen: v }),
      toggleDarkMode: () =>
        set((s) => {
          const next = !s.darkMode;
          document.documentElement.classList.toggle('dark', next);
          return { darkMode: next };
        }),
    }),
    {
      name: 'cc_ui',
      onRehydrateStorage: () => (state) => {
        if (state?.darkMode) document.documentElement.classList.add('dark');
        if (state && typeof window !== 'undefined' && window.innerWidth < 1024) {
          state.setSidebarOpen(false);
        }
      },
    }
  )
);

// ─── Favorites & Comparison Store ─────────────────────────────────────────────
interface FavoritesStore {
  favorites: string[];
  compareIds: string[];
  toggleFavorite: (careerId: string) => void;
  toggleCompare: (careerId: string) => void;
  clearCompare: () => void;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set) => ({
      favorites: [],
      compareIds: [],
      toggleFavorite: (careerId) =>
        set((s) => ({
          favorites: s.favorites.includes(careerId)
            ? s.favorites.filter((id) => id !== careerId)
            : [...s.favorites, careerId],
        })),
      toggleCompare: (careerId) =>
        set((s) => {
          if (s.compareIds.includes(careerId)) {
            return { compareIds: s.compareIds.filter((id) => id !== careerId) };
          }
          if (s.compareIds.length >= 3) {
            return { compareIds: [...s.compareIds.slice(1), careerId] };
          }
          return { compareIds: [...s.compareIds, careerId] };
        }),
      clearCompare: () => set({ compareIds: [] }),
    }),
    { name: 'cc_favorites' }
  )
);

// ─── Local Progress Export / Import / Reset Helpers ───────────────────────────
export interface CareerCompassBackup {
  version: number;
  exportedAt: string;
  profile: UserProfile | null;
  assessment: {
    assessment: AssessmentData;
    dimensionScores: Partial<DimensionScores> | null;
    careerMatches: CareerMatch[];
    trialScores: Record<string, number>;
    weights: MatchWeights;
  };
  roadmap: {
    selectedCareerId: string | null;
    userRoadmap: UserRoadmap | null;
  };
  favorites: {
    favorites: string[];
    compareIds: string[];
  };
  projects: unknown[];
  resume: unknown | null;
}

export function exportAllProgress(): CareerCompassBackup {
  const prof = useProfileStore.getState().profile;
  const assessState = useAssessmentStore.getState();
  const roadState = useRoadmapStore.getState();
  const favState = useFavoritesStore.getState();
  const userId = useAuthStore.getState().user?.id ?? 'guest';

  let projects: unknown[] = [];
  let resume: unknown | null = null;
  try {
    projects = JSON.parse(localStorage.getItem('cc_projects') ?? '[]');
    const r = localStorage.getItem(`cc_resume_${userId}`) ?? localStorage.getItem('cc_resume_guest');
    resume = r ? JSON.parse(r) : null;
  } catch { /* ignore */ }

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    profile: prof,
    assessment: {
      assessment: assessState.assessment,
      dimensionScores: assessState.dimensionScores,
      careerMatches: assessState.careerMatches,
      trialScores: assessState.trialScores,
      weights: assessState.weights,
    },
    roadmap: {
      selectedCareerId: roadState.selectedCareerId,
      userRoadmap: roadState.userRoadmap,
    },
    favorites: {
      favorites: favState.favorites,
      compareIds: favState.compareIds,
    },
    projects,
    resume,
  };
}

export function importAllProgress(rawJson: string): void {
  const parsed = JSON.parse(rawJson) as Partial<CareerCompassBackup>;
  if (!parsed || typeof parsed !== 'object' || !parsed.assessment || !parsed.roadmap) {
    throw new Error('Invalid CareerCompass progress backup file.');
  }

  if (parsed.profile !== undefined) {
    useProfileStore.setState({ profile: parsed.profile });
  }
  useAssessmentStore.setState({
    assessment: parsed.assessment.assessment ?? defaultAssessment,
    dimensionScores: parsed.assessment.dimensionScores ?? null,
    careerMatches: parsed.assessment.careerMatches ?? [],
    trialScores: parsed.assessment.trialScores ?? {},
    weights: parsed.assessment.weights ?? DEFAULT_MATCH_WEIGHTS,
  });
  useRoadmapStore.setState({
    selectedCareerId: parsed.roadmap.selectedCareerId ?? null,
    userRoadmap: parsed.roadmap.userRoadmap ?? null,
  });
  if (parsed.favorites) {
    useFavoritesStore.setState({
      favorites: parsed.favorites.favorites ?? [],
      compareIds: parsed.favorites.compareIds ?? [],
    });
  }
  if (Array.isArray(parsed.projects)) {
    localStorage.setItem('cc_projects', JSON.stringify(parsed.projects));
  }
  if (parsed.resume) {
    const userId = useAuthStore.getState().user?.id ?? 'guest';
    localStorage.setItem(`cc_resume_${userId}`, JSON.stringify(parsed.resume));
  }
}

export function resetAllProgress(): void {
  useProfileStore.setState({ profile: null });
  useAssessmentStore.setState({
    assessment: defaultAssessment,
    dimensionScores: null,
    careerMatches: [],
    trialScores: {},
    weights: DEFAULT_MATCH_WEIGHTS,
  });
  useRoadmapStore.setState({ selectedCareerId: null, userRoadmap: null });
  useFavoritesStore.setState({ favorites: [], compareIds: [] });
  ['cc_roadmap', 'cc_assessment', 'cc_profile', 'cc_favorites', 'cc_projects', 'cc_resume_guest'].forEach((k) =>
    localStorage.removeItem(k)
  );
  const userId = useAuthStore.getState().user?.id;
  if (userId) localStorage.removeItem(`cc_resume_${userId}`);
}
