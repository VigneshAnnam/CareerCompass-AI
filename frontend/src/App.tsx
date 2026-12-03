import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { PublicOnlyRoute } from './components/layout/ProtectedRoute';
import { AppLayout } from './components/layout/AppLayout';

// ── Eager-loaded public pages ──────────────────────────────────────────────────
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// ── Lazy-loaded public pages ───────────────────────────────────────────────────
const ExplorePage = lazy(() => import('./pages/ExplorePage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

// ── Lazy-loaded protected pages ────────────────────────────────────────────────
const OnboardingPage = lazy(() => import('./pages/OnboardingPage'));
const AssessmentPage = lazy(() => import('./pages/AssessmentPage'));
const AssessmentResultsPage = lazy(() => import('./pages/AssessmentResultsPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const CareerExplorerPage = lazy(() => import('./pages/CareerExplorerPage'));
const CareerDetailPage = lazy(() => import('./pages/CareerDetailPage'));
const CareerComparisonPage = lazy(() => import('./pages/CareerComparisonPage'));
const CareerTrialPage = lazy(() => import('./pages/CareerTrialPage'));
const RoadmapPage = lazy(() => import('./pages/RoadmapPage'));
const TasksPage = lazy(() => import('./pages/TasksPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const MentorPage = lazy(() => import('./pages/MentorPage'));
const InterviewPage = lazy(() => import('./pages/InterviewPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const ProgressPage = lazy(() => import('./pages/ProgressPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      <p className="text-sm text-slate-500">Loading…</p>
    </div>
  </div>
);

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ── Public Routes ─────────────────────────────────────────────── */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/about" element={<AboutPage />} />

        {/* Auth routes — redirect to dashboard if already logged in */}
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        {/* ── App Routes inside AppLayout (Guest & Authenticated) ──────── */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/assessment" element={<AssessmentPage />} />
          <Route path="/assessment/results" element={<AssessmentResultsPage />} />
          <Route path="/careers" element={<CareerExplorerPage />} />
          <Route path="/careers/:id" element={<CareerDetailPage />} />
          <Route path="/careers/compare" element={<CareerComparisonPage />} />
          <Route path="/career-trial/:id" element={<CareerTrialPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/mentor" element={<MentorPage />} />
          <Route path="/interview" element={<InterviewPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
