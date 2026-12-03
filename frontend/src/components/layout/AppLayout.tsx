import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

const PAGE_TITLES: Record<string, { title: string; subtitle?: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Your career discovery & learning overview' },
  '/onboarding': { title: 'Profile Setup', subtitle: 'Customize your background and learning preferences' },
  '/careers': { title: 'Career Explorer', subtitle: 'Browse 72 careers across 20 domains' },
  '/careers/compare': { title: 'Career Comparison', subtitle: 'Compare careers side-by-side' },
  '/assessment': { title: 'Career Assessment', subtitle: '6-dimension RIASEC interest & aptitude assessment' },
  '/assessment/results': { title: 'Assessment Results', subtitle: 'Your personalized career matches' },
  '/roadmap': { title: 'My Roadmap', subtitle: 'Your personalized learning & preparation path' },
  '/tasks': { title: "Today's Tasks", subtitle: 'Your daily actionable learning plan' },
  '/skills': { title: 'Skill Tracker', subtitle: 'Track your skill development' },
  '/projects': { title: 'Project Portfolio', subtitle: 'Showcase what you have built' },
  '/mentor': { title: 'Career Guidance Assistant', subtitle: 'Rule-based guidance & optional AI Q&A' },
  '/interview': { title: 'Interview Preparation', subtitle: 'Practice role-specific & behavioral questions' },
  '/resume': { title: 'Resume Builder', subtitle: 'Create a job-ready resume' },
  '/progress': { title: 'Progress & Analytics', subtitle: 'Track your learning journey' },
  '/achievements': { title: 'Achievements', subtitle: 'Your milestones and badges' },
  '/settings': { title: 'Settings', subtitle: 'Manage your preferences and local data' },
};

function getPageInfo(pathname: string) {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  if (pathname.startsWith('/careers/')) return { title: 'Career Details', subtitle: 'Responsibilities, skills, eligibility & roadmap' };
  if (pathname.startsWith('/career-trial/')) return { title: 'Career Simulation', subtitle: 'Scenario-based career trial' };
  return { title: 'CareerCompass AI' };
}

export function AppLayout() {
  const location = useLocation();
  const pageInfo = getPageInfo(location.pathname);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar title={pageInfo.title} subtitle={pageInfo.subtitle} />
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 lg:p-6 max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
