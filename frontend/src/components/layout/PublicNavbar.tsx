import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { label: 'Home', path: '/' },
    { label: 'Explore Careers', path: '/explore' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'About', path: '/about' },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-900">CareerCompass <span className="text-primary-600">AI</span></span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {links.map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === path ? 'text-primary-600' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* CTA — No registration required */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="secondary" onClick={() => navigate('/dashboard')} size="sm">
              Dashboard
            </Button>
            <Button onClick={() => navigate('/assessment')} size="sm">
              Start Assessment
            </Button>
          </div>

          {/* Mobile menu */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          {links.map(({ label, path }) => (
            <Link key={path} to={path} className="block text-sm font-medium text-slate-700 py-2" onClick={() => setMobileOpen(false)}>
              {label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-200 space-y-2">
            <Button variant="secondary" onClick={() => { setMobileOpen(false); navigate('/dashboard'); }} className="w-full">
              Dashboard
            </Button>
            <Button onClick={() => { setMobileOpen(false); navigate('/assessment'); }} className="w-full">
              Start Assessment
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
