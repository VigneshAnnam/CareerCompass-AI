import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Search, ClipboardList, BarChart2, Map, CheckSquare, TrendingUp, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: <ClipboardList className="w-7 h-7" />,
    step: '01',
    title: 'Explore Immediately — No Account Required',
    description: 'Start exploring right away in your browser with local persistence. Share your education, schedule, budget, and preferences in the assessment or roadmap configurator.',
    details: ['Education & background', 'Existing skills', 'Time availability', 'Learning preferences'],
  },
  {
    icon: <Search className="w-7 h-7" />,
    step: '02',
    title: 'Take the Balanced Assessment',
    description: 'Complete a beginner-friendly 10-section assessment covering all six RIASEC dimensions, aptitude, strengths, work style, values, and lifestyle — including an "I haven\'t tried this yet" option.',
    details: ['6 RIASEC interest dimensions', 'Aptitude & scenario checks', 'Values & work-style', 'Pause, resume & edit anytime'],
  },
  {
    icon: <BarChart2 className="w-7 h-7" />,
    step: '03',
    title: 'Review Transparent Top 5 Matches',
    description: 'Our deterministic weighted scoring engine ranks your top matches across 72 roles in 20 domains while clearly separating suitability from official eligibility requirements.',
    details: ['Configurable weighted scoring', 'Skill gap & strengths summary', 'Formal eligibility vs. fit notes', '5-scenario career trials'],
  },
  {
    icon: <Map className="w-7 h-7" />,
    step: '04',
    title: 'Configure Your Personalized Roadmap',
    description: 'Choose your direction and enter your education, current level, existing skills, hours/days per week, budget, and target date to generate a career-specific roadmap.',
    details: ['Career-specific phases & modules', 'Budget-filtered resources', 'Realistic target-date checks', 'Deliverables & completion rules'],
  },
  {
    icon: <CheckSquare className="w-7 h-7" />,
    step: '05',
    title: 'Complete Daily Tasks',
    description: 'Work through scheduled tasks with tool lists, practical activities, mini-quizzes, and notes. Reschedule missed tasks anytime without losing completed progress.',
    details: ['Today\'s scheduled plan', 'Skill progress auto-updates', 'Streak & XP tracking', 'Missed-task rescheduling'],
  },
  {
    icon: <TrendingUp className="w-7 h-7" />,
    step: '06',
    title: 'Track Skills, Projects & Backup',
    description: 'Monitor real skill progression from completed tasks, log portfolio projects, prepare interview answers, and export or import your local browser backup anytime.',
    details: ['Skill tracker', 'Portfolio builder', 'Interview prep', 'Guidance assistant & JSON backup'],
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">How It Works</span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            From confusion to clarity — in 6 steps
          </h1>
          <p className="text-lg text-slate-600">
            CareerCompass AI guides you through a structured journey to discover, plan, and launch the career that fits you best.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="space-y-12">
          {steps.map((s, i) => (
            <div key={i} className={`flex flex-col md:flex-row gap-8 items-start ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-shrink-0 flex flex-col items-center md:items-start">
                <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mb-3">
                  {s.icon}
                </div>
                <span className="text-5xl font-black text-slate-100 select-none">{s.step}</span>
              </div>
              <div className="flex-1 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-600 mb-4">{s.description}</p>
                <ul className="grid grid-cols-2 gap-2">
                  {s.details.map((d, di) => (
                    <li key={di} className="flex items-center gap-2 text-sm text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 text-white py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-4">Ready to find your direction?</h2>
          <p className="text-primary-100 mb-8">Start your free assessment today — no sign-up or credit card required.</p>
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-8 py-4 rounded-xl hover:bg-primary-50 transition-colors"
          >
            Start Career Assessment <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 text-center py-6 text-sm">
        © {new Date().getFullYear()} CareerCompass AI. All rights reserved.
      </footer>
    </div>
  );
}
