import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Compass, Target, Zap, Shield } from 'lucide-react';

const values = [
  { icon: <Compass className="w-6 h-6" />, title: 'Clarity', description: 'We help people move from confusion to clear, actionable direction.' },
  { icon: <Target className="w-6 h-6" />, title: 'Personalisation', description: 'No two users are alike. Every roadmap and recommendation is unique.' },
  { icon: <Zap className="w-6 h-6" />, title: 'Momentum', description: 'Small daily steps compound into transformational career change.' },
  { icon: <Shield className="w-6 h-6" />, title: 'Trust', description: 'We only surface free or vetted resources, and are transparent about limitations.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">About Us</span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            Built for people who don't know where to start
          </h1>
          <p className="text-lg text-slate-600">
            CareerCompass AI was created to solve one of the most common problems facing students and early-career professionals — the gap between "I want a good career" and "I know exactly what to do next."
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-4">Our Mission</h2>
            <p className="text-slate-600 mb-4">
              We believe career guidance shouldn't be reserved for people who can afford expensive coaching or who happen to know the right people.
            </p>
            <p className="text-slate-600 mb-4">
              Every person deserves a structured, personalised plan that takes their unique interests, aptitude, and situation into account — and shows them exactly what to do next.
            </p>
            <p className="text-slate-600">
              CareerCompass AI makes that possible through transparent rule-based RIASEC matching, structured career-specific roadmaps, and interactive exploration workflows — saved privately without mandatory sign-up.
            </p>
          </div>
          <div className="bg-primary-50 rounded-2xl p-8">
            <div className="text-5xl font-black text-primary-600 mb-2">60+</div>
            <div className="text-slate-700 mb-6">Balanced assessment questions across 10 sections</div>
            <div className="text-5xl font-black text-primary-600 mb-2">72</div>
            <div className="text-slate-700 mb-6">Career roles across 20 diverse domains</div>
            <div className="text-5xl font-black text-primary-600 mb-2">100%</div>
            <div className="text-slate-700">Account-free exploration with local data export</div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-slate-900 text-center mb-10">What we stand for</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm text-center">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  {v.icon}
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-600">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <h3 className="font-bold text-amber-900 mb-2">Assessment Disclaimer</h3>
          <p className="text-sm text-amber-800">
            CareerCompass AI assessments are designed for self-exploration and career discovery. They are not clinical psychometric instruments and should not replace professional career counselling, psychological evaluation, or academic advising. Use the platform as a starting point for reflection and exploration.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 text-white py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-4">Start discovering your direction</h2>
          <p className="text-primary-100 mb-8">Free to use. No sign-up required. Saved locally in your browser.</p>
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-8 py-4 rounded-xl hover:bg-primary-50 transition-colors"
          >
            Start Career Assessment
          </Link>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 text-center py-6 text-sm">
        © {new Date().getFullYear()} CareerCompass AI. All rights reserved.
      </footer>
    </div>
  );
}
