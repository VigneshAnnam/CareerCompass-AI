import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Compass, LayoutDashboard, Map, CheckSquare, BarChart3, Settings,
  BookOpen, User, LogOut, TrendingUp, ChevronLeft, ChevronRight,
  Target, FolderOpen, Sparkles, FileText, Trophy, GitCompare
} from 'lucide-react';
import { useAuthStore, useUIStore, useRoadmapStore } from '../../store';

interface NavItem {
  label: string;
  shortDesc: string;
  path: string;
  icon: typeof LayoutDashboard;
  tooltip: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    shortDesc: 'Activity overview',
    path: '/dashboard',
    icon: LayoutDashboard,
    tooltip: 'Overview of your career assessment, matches, and active roadmap progress',
  },
  {
    label: 'Career Assessment',
    shortDesc: 'RIASEC & aptitude',
    path: '/assessment',
    icon: BookOpen,
    tooltip: 'Take or resume the 6-dimension RIASEC interest and aptitude assessment',
  },
  {
    label: 'Career Explorer',
    shortDesc: '20 domains & roles',
    path: '/careers',
    icon: Compass,
    tooltip: 'Browse 72 careers across 20 domains, filter by interest, and save favorites',
  },
  {
    label: 'Compare Careers',
    shortDesc: 'Side-by-side matrix',
    path: '/careers/compare',
    icon: GitCompare,
    tooltip: 'Compare up to 3 careers side-by-side on interests, skills, and eligibility',
  },
  {
    label: 'My Roadmap',
    shortDesc: 'Phase-by-phase plan',
    path: '/roadmap',
    icon: Map,
    tooltip: 'Follow your personalized phase-by-phase learning and preparation roadmap',
  },
  {
    label: "Today's Tasks",
    shortDesc: 'Daily action list',
    path: '/tasks',
    icon: CheckSquare,
    tooltip: 'Complete daily tasks, record notes, and earn XP toward your goals',
  },
  {
    label: 'Skill Tracker',
    shortDesc: 'Skills & tools',
    path: '/skills',
    icon: TrendingUp,
    tooltip: 'Review required career skills and track progress against your dimension profile',
  },
  {
    label: 'Projects',
    shortDesc: 'Portfolio tracker',
    path: '/projects',
    icon: FolderOpen,
    tooltip: 'Build, edit, and document hands-on portfolio projects',
  },
  {
    label: 'Guidance Assistant',
    shortDesc: 'Guidance & Q&A',
    path: '/mentor',
    icon: Sparkles,
    tooltip: 'Ask questions about your career direction, roadmap phases, or preparation steps',
  },
  {
    label: 'Interview Prep',
    shortDesc: 'Practice questions',
    path: '/interview',
    icon: Target,
    tooltip: 'Practice technical, scenario, and behavioral interview questions',
  },
  {
    label: 'Resume Builder',
    shortDesc: 'Build & export PDF',
    path: '/resume',
    icon: FileText,
    tooltip: 'Create, preview, and print/export a resume tailored to your career path',
  },
  {
    label: 'Progress Analytics',
    shortDesc: 'Charts & milestones',
    path: '/progress',
    icon: BarChart3,
    tooltip: 'View charts of completed tasks, XP progression, and phase completion',
  },
  {
    label: 'Achievements',
    shortDesc: 'Earned badges',
    path: '/achievements',
    icon: Trophy,
    tooltip: 'Track badges and milestones unlocked from your real activity',
  },
  {
    label: 'Settings',
    shortDesc: 'Preferences & data',
    path: '/settings',
    icon: Settings,
    tooltip: 'Manage appearance preferences and local browser data',
  },
];

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { sidebarOpen, toggleSidebar, setSidebarOpen } = useUIStore();
  const { userRoadmap } = useRoadmapStore();
  const [hoveredTip, setHoveredTip] = useState<{ label: string; tooltip: string; top: number } | null>(null);

  useEffect(() => {
    const syncMobile = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      }
    };
    syncMobile();
    window.addEventListener('resize', syncMobile);
    return () => window.removeEventListener('resize', syncMobile);
  }, [setSidebarOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleNavClick = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && sidebarOpen) {
      toggleSidebar();
    }
  };

  const activeCareerTitle = userRoadmap?.careerTitle ?? userRoadmap?.roadmap?.careerTitle;

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full z-40 flex flex-col bg-white border-r border-slate-200 transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-16'
        } lg:relative lg:translate-x-0 ${!sidebarOpen ? '-translate-x-full lg:translate-x-0' : ''}`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-slate-200 flex-shrink-0">
          {sidebarOpen ? (
            <Link to="/" className="flex items-center gap-2" title="CareerCompass AI Home">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-slate-900 text-sm">CareerCompass</span>
                <span className="block text-primary-600 text-xs font-medium">AI</span>
              </div>
            </Link>
          ) : (
            <Link to="/" className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center" title="CareerCompass AI Home">
              <Compass className="w-5 h-5 text-white" />
            </Link>
          )}
          <button
            onClick={toggleSidebar}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hidden lg:flex"
            title={sidebarOpen ? 'Collapse navigation sidebar' : 'Expand navigation sidebar'}
            aria-label={sidebarOpen ? 'Collapse navigation sidebar' : 'Expand navigation sidebar'}
          >
            {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>

        {/* Career indicator */}
        {sidebarOpen && activeCareerTitle && (
          <div className="mx-3 mt-3 px-3 py-2 bg-primary-50 rounded-lg border border-primary-100 flex-shrink-0">
            <div className="text-xs text-primary-600 font-medium">Selected Career</div>
            <div className="text-sm font-semibold text-slate-800 truncate" title={activeCareerTitle}>{activeCareerTitle}</div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ label, shortDesc, path, icon: Icon, tooltip }) => {
            // Exact match for /careers vs /careers/compare so both don't highlight simultaneously
            const active =
              path === '/careers'
                ? location.pathname === '/careers' || (location.pathname.startsWith('/careers/') && !location.pathname.startsWith('/careers/compare'))
                : location.pathname === path || location.pathname.startsWith(path + '/');

            return (
              <Link
                key={path}
                to={path}
                onClick={handleNavClick}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setHoveredTip({ label, tooltip, top: rect.top + rect.height / 2 });
                }}
                onMouseLeave={() => setHoveredTip(null)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-150 group ${
                  active
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
                title={`${label} — ${tooltip}`}
                aria-label={`${label}: ${tooltip}`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                {sidebarOpen && (
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium leading-tight truncate">{label}</div>
                    <div className={`text-[11px] leading-tight truncate ${active ? 'text-primary-500' : 'text-slate-400'}`}>
                      {shortDesc}
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User / Local Session */}
        <div className="border-t border-slate-200 p-3 flex-shrink-0">
          {user ? (
            sidebarOpen ? (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-700 font-bold text-sm">
                    {user.fullName?.charAt(0).toUpperCase() ?? 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-900 truncate">{user.fullName}</div>
                  <div className="text-xs text-slate-500 truncate">{user.email}</div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors flex-shrink-0"
                  title="Sign out"
                  aria-label="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600"
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )
          ) : (
            sidebarOpen ? (
              <div className="flex items-center gap-2.5 px-1">
                <div className="w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-primary-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-slate-800 truncate">Explorer Session</div>
                  <div className="text-[11px] text-slate-500 truncate">Saved in browser storage</div>
                </div>
              </div>
            ) : (
              <div
                className="w-full flex items-center justify-center p-2 text-slate-400"
                title="Explorer Session — Progress saved automatically in browser localStorage"
              >
                <User className="w-4 h-4" />
              </div>
            )
          )}
        </div>
      </aside>

      {/* Fixed tooltip when sidebar is collapsed so it is never clipped by overflow-y-auto */}
      {!sidebarOpen && hoveredTip && (
        <div
          className="hidden lg:block pointer-events-none fixed left-16 ml-2.5 -translate-y-1/2 px-3 py-2 rounded-lg bg-slate-900 text-white text-xs max-w-xs z-[60] shadow-xl border border-slate-700"
          style={{ top: `${hoveredTip.top}px` }}
        >
          <div className="font-semibold text-white">{hoveredTip.label}</div>
          <div className="text-slate-300 mt-0.5 leading-snug">{hoveredTip.tooltip}</div>
        </div>
      )}
    </>
  );
}
