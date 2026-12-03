import type { Career, CareerSkill, DimensionScores, RiasecType } from '../../types';
import { getDomainById } from '../domains';

export interface CareerSeed {
  id: string;
  domainId: string;
  title: string;
  description: string;
  whatTheyDo: string;
  responsibilities: string[];
  dailyTasks: string[];
  coreRiasec: RiasecType[];
  supportingRiasec: RiasecType[];
  strengths: string[];
  skills: (string | CareerSkill)[];
  tools: string[];
  educationRequirements: string[];
  eligibilityRequirements: string[];
  workEnvironment: string;
  careerProgression: string[];
  relatedCareers: string[];
  entryPathways?: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration: string;
  pros: string[];
  cons: string[];
  futureOutlook: string;
  jobOpportunities: string;
  portfolioProjects?: string[];
  interviewTopics?: string[];
  prerequisites?: string[];
  dimensionProfile: Partial<DimensionScores>;
  tags: string[];
  icon?: string;
  sector?: 'government' | 'private' | 'both' | 'freelance';
  qualificationLevel?: 'no_degree' | 'school_12th' | 'diploma' | 'bachelors' | 'masters_phd';
  prepDurationRange?: 'short' | 'medium' | 'long';
  eligibilityVerifiedNote?: string;
  eligibilitySources?: { label: string; url: string }[];
}

function normalizeSkill(s: string | CareerSkill, idx: number): CareerSkill {
  if (typeof s !== 'string') return s;
  return {
    name: s,
    level: idx < 3 ? 'intermediate' : 'basic',
    importance: idx < 4 ? 'required' : 'preferred',
    category: idx % 3 === 2 ? 'soft' : 'technical',
  };
}

function inferSector(seed: CareerSeed): Career['sector'] {
  if (seed.sector) return seed.sector;
  if (seed.domainId === 'freelancing-independent-careers') return 'freelance';
  if (['civil-services-officer', 'diplomat-foreign-service', 'revenue-tax-officer', 'police-officer', 'defence-officer', 'air-traffic-controller'].includes(seed.id)) {
    return 'government';
  }
  const combined = (seed.eligibilityRequirements.join(' ') + ' ' + seed.jobOpportunities).toLowerCase();
  const hasGovt = combined.includes('government') || combined.includes('public sector') || combined.includes('upsc') || combined.includes('psc') || combined.includes('ibps') || combined.includes('tet') || combined.includes('ministry');
  const hasPriv = combined.includes('private') || combined.includes('startup') || combined.includes('corporate') || combined.includes('agencies') || combined.includes('firms') || combined.includes('hospitals');
  if (hasGovt && hasPriv) return 'both';
  if (hasGovt) return 'government';
  return 'private';
}

function inferQualificationLevel(seed: CareerSeed): Career['qualificationLevel'] {
  if (seed.qualificationLevel) return seed.qualificationLevel;
  const edu = seed.educationRequirements.join(' ').toLowerCase();
  if (edu.includes('no formal degree') || edu.includes('no degree') || edu.includes('no strict degree') || edu.includes('portfolio is key') || edu.includes('portfolio is primary') || edu.includes('prior track record')) {
    return 'no_degree';
  }
  if (edu.includes('phd') || edu.includes('m.sc') || edu.includes('master') || edu.includes('m.arch') || edu.includes('m.ed')) {
    return 'masters_phd';
  }
  if (edu.includes('bachelor') || edu.includes('mbbs') || edu.includes('b.arch') || edu.includes('b.tech') || edu.includes('b.e.') || edu.includes('b.sc') || edu.includes('bvsc') || edu.includes('ll.b') || edu.includes('b.pharm') || edu.includes('b.p.ed') || edu.includes('chartered') || edu.includes('bhm')) {
    return 'bachelors';
  }
  if (edu.includes('diploma') || edu.includes('iti') || edu.includes('certificate') || edu.includes('academy') || edu.includes('flight school')) {
    return 'diploma';
  }
  if (edu.includes('10th') || edu.includes('12th')) {
    return 'school_12th';
  }
  return 'bachelors';
}

function inferPrepDuration(seed: CareerSeed): Career['prepDurationRange'] {
  if (seed.prepDurationRange) return seed.prepDurationRange;
  const d = seed.estimatedDuration.toLowerCase();
  if (d.includes('year')) return 'long';
  const nums = d.match(/\d+/g)?.map(Number) ?? [];
  const maxNum = nums.length > 0 ? Math.max(...nums) : 12;
  if (maxNum <= 6) return 'short';
  if (maxNum <= 12) return 'medium';
  return 'long';
}

const DOMAIN_OFFICIAL_SOURCES: Record<string, { label: string; url: string }[]> = {
  'government-civil-services': [
    { label: 'Union Public Service Commission (UPSC)', url: 'https://upsc.gov.in' },
    { label: 'Staff Selection Commission (SSC)', url: 'https://ssc.gov.in' },
    { label: 'National Career Service (NCS)', url: 'https://www.ncs.gov.in' },
  ],
  'police-defence-security': [
    { label: 'UPSC Defence & CAPF Portals', url: 'https://upsc.gov.in' },
    { label: 'Join Indian Army / Defence Notifications', url: 'https://joinindianarmy.nic.in' },
    { label: 'BLS Police & Detectives Occupational Outlook', url: 'https://www.bls.gov/ooh/protective-service/police-and-detectives.htm' },
  ],
  'teaching-education': [
    { label: 'National Council for Teacher Education (NCTE)', url: 'https://ncte.gov.in' },
    { label: 'Central Teacher Eligibility Test (CTET)', url: 'https://ctet.nic.in' },
    { label: 'UGC NET Portal', url: 'https://ugcnet.nta.ac.in' },
  ],
  'banking-finance-accounting': [
    { label: 'Institute of Banking Personnel Selection (IBPS)', url: 'https://www.ibps.in' },
    { label: 'Institute of Chartered Accountants (ICAI)', url: 'https://www.icai.org' },
    { label: 'CFA Institute', url: 'https://www.cfainstitute.org' },
  ],
  'healthcare-medicine-life-sciences': [
    { label: 'National Medical Commission (NMC)', url: 'https://www.nmc.org.in' },
    { label: 'Indian Nursing Council (INC)', url: 'https://www.indiannursingcouncil.org' },
    { label: 'Pharmacy Council of India (PCI)', url: 'https://www.pci.nic.in' },
  ],
  'law-legal-services': [
    { label: 'Bar Council of India (BCI)', url: 'https://www.barcouncilofindia.org' },
    { label: 'Consortium of NLUs (CLAT)', url: 'https://consortiumofnlus.ac.in' },
  ],
  'architecture-design-construction': [
    { label: 'Council of Architecture (COA)', url: 'https://www.coa.gov.in' },
    { label: 'National Skill Development Corporation (NSDC)', url: 'https://nsdcindia.org' },
  ],
  'transportation-aviation-logistics': [
    { label: 'Directorate General of Civil Aviation (DGCA)', url: 'https://www.dgca.gov.in' },
    { label: 'Airports Authority of India (AAI)', url: 'https://www.aai.aero' },
  ],
};

function inferSources(seed: CareerSeed): { label: string; url: string }[] {
  if (seed.eligibilitySources) return seed.eligibilitySources;
  if (DOMAIN_OFFICIAL_SOURCES[seed.domainId]) return DOMAIN_OFFICIAL_SOURCES[seed.domainId];
  return [
    { label: 'National Career Service (NCS)', url: 'https://www.ncs.gov.in' },
    { label: 'US BLS Occupational Outlook Handbook', url: 'https://www.bls.gov/ooh/' },
  ];
}

function inferVerificationNote(seed: CareerSeed): string {
  if (seed.eligibilityVerifiedNote) return seed.eligibilityVerifiedNote;
  const sector = inferSector(seed);
  if (sector === 'government' || sector === 'both' || seed.eligibilityRequirements.some((r) => /exam|license|medical|physical|bar|council/i.test(r))) {
    return 'Needs verification: Age cutoffs, exam schedules, reservation/category rules, physical standards, and licensing norms vary by state, country, and recruiting cycle. Always verify against the latest official notification linked below.';
  }
  return 'Portfolio and practical skill requirements vary by employer and region. Verify local certification or degree preferences directly with target employers.';
}

export function buildCareer(seed: CareerSeed): Career {
  const domain = getDomainById(seed.domainId);
  return {
    id: seed.id,
    domainId: seed.domainId,
    title: seed.title,
    category: domain?.name ?? seed.domainId,
    description: seed.description,
    whatTheyDo: seed.whatTheyDo,
    dailyTasks: seed.dailyTasks,
    responsibilities: seed.responsibilities,
    coreRiasec: seed.coreRiasec,
    supportingRiasec: seed.supportingRiasec,
    strengths: seed.strengths,
    skills: seed.skills.map(normalizeSkill),
    tools: seed.tools,
    educationRequirements: seed.educationRequirements,
    eligibilityRequirements: seed.eligibilityRequirements,
    workEnvironment: seed.workEnvironment,
    careerProgression: seed.careerProgression,
    relatedCareers: seed.relatedCareers,
    entryPathways: seed.entryPathways ?? seed.educationRequirements,
    difficulty: seed.difficulty,
    estimatedDuration: seed.estimatedDuration,
    pros: seed.pros,
    cons: seed.cons,
    futureOutlook: seed.futureOutlook,
    salaryNote: 'Salary data not available. Compensation varies by region, organization, and experience.',
    jobOpportunities: seed.jobOpportunities,
    portfolioProjects: seed.portfolioProjects ?? [
      `Case study or practical project in ${seed.title}`,
      'Documented skill demonstration or mock assignment',
    ],
    interviewTopics: seed.interviewTopics ?? [
      `Core concepts in ${seed.title}`,
      'Scenario-based problem solving',
      'Communication & ethics',
    ],
    prerequisites: seed.prerequisites ?? seed.educationRequirements.slice(0, 2),
    dimensionProfile: seed.dimensionProfile,
    tags: seed.tags,
    color: domain?.color ?? 'bg-slate-100 text-slate-800',
    icon: seed.icon ?? domain?.icon ?? 'Briefcase',
    sector: inferSector(seed),
    qualificationLevel: inferQualificationLevel(seed),
    prepDurationRange: inferPrepDuration(seed),
    eligibilitySources: inferSources(seed),
    eligibilityVerifiedNote: inferVerificationNote(seed),
  };
}
