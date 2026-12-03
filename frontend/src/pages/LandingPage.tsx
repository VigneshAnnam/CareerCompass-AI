import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, Compass, TrendingUp, Target, CheckCircle2,
  BookOpen, Zap, Shield, Brain, ChevronRight, Users, Briefcase,
  Code2, GraduationCap, Landmark, Hotel, Video, Wrench, ChevronDown
} from 'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const HOW_IT_WORKS = [
  { step: '01', icon: BookOpen, title: 'Complete the Assessment', desc: 'Answer 60+ plain-language questions across 10 sections covering RIASEC interests, aptitude, strengths, values, work style, and lifestyle.' },
  { step: '02', icon: Brain, title: 'Review Transparent Matches', desc: 'A deterministic weighted scoring engine ranks your Top 5 careers across 20 domains while separating interest fit from official eligibility.' },
  { step: '03', icon: Target, title: 'Test & Compare Options', desc: 'Explore detailed role profiles, verify official exam or license portals, compare up to 3 careers side by side, and try 5-scenario career trials.' },
  { step: '04', icon: TrendingUp, title: 'Follow Your Schedule', desc: 'Configure your education, budget, daily hours, and target date to generate a career-specific roadmap with tasks, quizzes, and local progress saving.' },
];

const FEATURES = [
  { icon: Brain, title: 'Transparent RIASEC Scoring', desc: 'Balanced assessment across Realistic, Investigative, Artistic, Social, Enterprising & Conventional dimensions with configurable weights' },
  { icon: Target, title: 'Schedule-Aware Roadmaps', desc: 'Career-specific phases, modules, topics, tools, practical exercises, and milestones adapted to your hours, budget, and target date' },
  { icon: CheckCircle2, title: 'Daily Task & Skill Engine', desc: 'Actionable tasks with prerequisites, quizzes, deliverables, completion criteria, skill progress bars, and missed-task rescheduling' },
  { icon: TrendingUp, title: 'Eligibility vs. Fit Clarity', desc: 'Distinguishes personal interest suitability from formal degrees, exams, licenses, and official portal sources' },
  { icon: Zap, title: 'Interactive Career Trials', desc: 'Try short scenario-based career simulations whose results can feed into your match weights before committing' },
  { icon: Shield, title: 'Account-Free & Exportable', desc: 'Use all features immediately without sign-up, saved locally in your browser with JSON export, import, and reset controls' },
];

const CAREER_PREVIEWS = [
  { icon: Code2, title: 'Software Developer', category: 'IT & Software Development', color: 'bg-blue-50 text-blue-700' },
  { icon: GraduationCap, title: 'School Teacher', category: 'Teaching & Education', color: 'bg-amber-50 text-amber-700' },
  { icon: Landmark, title: 'Civil Services Officer', category: 'Government & Civil Services', color: 'bg-indigo-50 text-indigo-700' },
  { icon: Hotel, title: 'Hotel & Hospitality Manager', category: 'Hospitality & Tourism', color: 'bg-rose-50 text-rose-700' },
  { icon: Wrench, title: 'Hardware Repair Specialist', category: 'Hardware & Electronics', color: 'bg-cyan-50 text-cyan-700' },
  { icon: Video, title: 'Digital Content Creator', category: 'Content Creation & Media', color: 'bg-pink-50 text-pink-700' },
];

const AUDIENCES = [
  {
    icon: GraduationCap,
    title: 'High School & College Students',
    desc: 'Clarify which career fields match what you genuinely enjoy before committing to a major, diploma, or competitive entrance track.',
    tag: 'Early Exploration',
  },
  {
    icon: Briefcase,
    title: 'Fresh Graduates & Job Seekers',
    desc: 'Identify skill gaps across 72 roles in 20 domains, verify formal eligibility criteria, and build a realistic daily preparation schedule.',
    tag: 'Structured Transition',
  },
  {
    icon: Users,
    title: 'Career Switchers & Practical Learners',
    desc: 'Compare trades, healthcare, public sector, finance, creative media, and tech side by side and test work scenarios via interactive trials.',
    tag: 'Multi-Domain',
  },
];

const FAQS = [
  { q: 'Is this scientifically validated?', a: 'No. CareerCompass AI is an exploratory self-reflection and career planning tool powered by deterministic matching formulas — not a clinical or scientifically validated psychometric test, and it does not guarantee admission, selection, or career success.' },
  { q: 'How long does the assessment take?', a: 'The assessment has 10 short sections taking about 10–15 minutes. Every answer saves automatically, you can mark unfamiliar activities as "I haven\'t tried this yet", move backward to edit answers, or pause and resume anytime.' },
  { q: 'Does CareerCompass AI separate suitability from eligibility?', a: 'Yes. Scoring well on interest compatibility does not mean you meet formal education, age, physical, or licensing criteria. Every recommendation and career detail page calls out official requirements separately and provides official portal links to verify.' },
  { q: 'Do I need to create an account or know coding?', a: 'No. No registration or login is required, and our 72 roles span 20 non-IT and technical domains including civil services, police/defence, teaching, banking, healthcare, law, architecture, trades, hospitality, and freelancing.' },
  { q: 'Is everything really free and how is my data saved?', a: 'Yes — every assessment, recommendation, exploration, and roadmap feature works free without an account. Progress is saved in browser localStorage, and you can export, import, or reset your data cleanly from Settings.' },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white pt-16 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.08),rgba(255,255,255,0))]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="primary" size="md" className="mb-6">
              <Zap className="w-3 h-3" /> Transparent multi-dimensional career discovery
            </Badge>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
              Your future career<br />
              <span className="text-primary-600">shouldn't be a guess.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Discover careers that match your interests, strengths, and personality.
              Get a personalized learning roadmap and know exactly what to do — every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => navigate('/assessment')} iconRight={<ArrowRight className="w-5 h-5" />}>
                Start Career Assessment
              </Button>
              <Button size="lg" variant="secondary" onClick={() => navigate('/dashboard')}>
                Open Dashboard
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/explore')}>
                Explore 20 Domains
              </Button>
            </div>
            <p className="mt-5 text-sm text-slate-500">Free to explore · No sign-up required · Progress saved in your browser</p>
          </div>

          {/* Hero visual — real platform capabilities overview without fake numbers */}
          <div className="mt-16 relative max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
              <div className="bg-slate-900 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 bg-slate-800 rounded-md px-3 py-1 text-xs text-slate-400 mx-4">careercompass.ai/dashboard</div>
              </div>
              <div className="p-6 bg-slate-50">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  {[
                    { label: 'Career Domains', value: '20 Domains', desc: 'Tech, Govt, Police, Medicine, Trades & more', color: 'text-primary-600' },
                    { label: 'Profiled Roles', value: '72 Careers', desc: 'Responsibilities, skills & eligibility criteria', color: 'text-emerald-600' },
                    { label: 'Interest Framework', value: '6 Dimensions', desc: 'Realistic, Investigative, Artistic, Social, Enterprising, Conventional', color: 'text-violet-600' },
                  ].map((item) => (
                    <div key={item.label} className="bg-white rounded-xl border border-slate-200 p-4">
                      <div className="text-xs text-slate-500 mb-1">{item.label}</div>
                      <div className={`text-xl font-bold ${item.color}`}>{item.value}</div>
                      <div className="text-xs text-slate-500 mt-1">{item.desc}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Your Personalized Career Matches Appear Here After Assessment</div>
                    <div className="text-xs text-slate-500 mt-0.5">Complete the assessment to see real compatibility scores, eligibility notes, and tailored roadmaps.</div>
                  </div>
                  <Button size="sm" onClick={() => navigate('/assessment')} iconRight={<ArrowRight className="w-4 h-4" />}>
                    Start Career Assessment
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="primary" className="mb-4">How It Works</Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">From uncertainty to clarity in 4 steps</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">CareerCompass takes you through a structured journey — not a quick quiz with shallow results.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map(({ step, icon: Icon, title, desc }) => (
              <div key={step} className="relative">
                <div className="text-6xl font-black text-slate-100 mb-4">{step}</div>
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career previews */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="primary" className="mb-4">Career Library</Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">72+ career paths across 20 domains</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Every career includes day-to-day responsibilities, required skills, eligibility rules, structured roadmaps, and portfolio milestones.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {CAREER_PREVIEWS.map(({ icon: Icon, title, category, color }) => (
              <Card key={title} hover className="flex items-center gap-4 !p-5" onClick={() => navigate('/explore')}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color.split(' ')[0]}`}>
                  <Icon className={`w-6 h-6 ${color.split(' ')[1]}`} />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{title}</div>
                  <div className="text-sm text-slate-500">{category}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 ml-auto" />
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button variant="secondary" onClick={() => navigate('/explore')}>View All Careers</Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="primary" className="mb-4">Features</Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Not just a quiz — a complete career platform</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-6 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-sm transition-all duration-200">
                <div className="w-11 h-11 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who is CareerCompass AI for? */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="primary" className="mb-4">Audience &amp; Use Cases</Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-2">Who is CareerCompass AI for?</h2>
            <p className="text-slate-500 text-sm max-w-2xl mx-auto">
              Built for anyone comparing career options across public service, healthcare, engineering, creative fields, skilled trades, or tech.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {AUDIENCES.map(({ icon: Icon, title, desc, tag }) => (
              <Card key={title}>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <Badge variant="default" size="sm">{tag}</Badge>
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-medium text-slate-900">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to discover your direction?</h2>
          <p className="text-primary-200 text-lg mb-10">
            Explore 72 roles across 20 domains, understand why options fit you, and configure a structured roadmap saved locally in your browser.
          </p>
          <Button
            size="lg"
            className="bg-white text-primary-700 hover:bg-primary-50"
            onClick={() => navigate('/assessment')}
            iconRight={<ArrowRight className="w-5 h-5" />}
          >
            Start Career Assessment
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
                <Compass className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">CareerCompass AI</span>
            </div>
            <p className="text-sm text-center">Discover your direction. Build your future.</p>
            <p className="text-xs">© {new Date().getFullYear()} CareerCompass AI. Exploratory career guidance — not scientifically validated.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
