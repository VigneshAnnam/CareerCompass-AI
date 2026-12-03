import type { DimensionScores, CareerMatch, UserProfile, Career, MatchWeights, AssessmentAnswer } from '../types';
import { CAREERS } from '../data/careers';
import { QUESTIONS } from '../data/assessment';

export const INITIAL_MATCH_WEIGHTS: MatchWeights = {
  interest: 0.30,
  aptitude: 0.20,
  skills: 0.15,
  workStyle: 0.10,
  values: 0.10,
  lifestyle: 0.10,
  trial: 0.05,
};

// ─── Normalize a raw score to 0–100 ──────────────────────────────────────────
export function normalize(value: number, max: number): number {
  if (max <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((value / max) * 100)));
}

// ─── Calculate dimension scores from assessment answers ───────────────────────
export function calculateDimensionScores(
  answers: { questionId: string; value: number; dimensions?: Partial<DimensionScores> }[]
): Partial<DimensionScores> {
  const totals: Record<string, number> = {};
  const maxTotals: Record<string, number> = {};

  for (const answer of answers) {
    // Ignore answers marked "I haven't tried this yet" or missing dimensions so untried items do not distort averages
    if (!answer.dimensions || answer.value <= 0 && Object.keys(answer.dimensions).length === 0) continue;
    const q = QUESTIONS.find((item) => item.id === answer.questionId);
    const maxVal = q ? Math.max(...q.options.map((o) => o.value), 4) : 4;

    for (const [dim, val] of Object.entries(answer.dimensions)) {
      if (val === undefined) continue;
      totals[dim] = (totals[dim] ?? 0) + (val as number) * answer.value;
      maxTotals[dim] = (maxTotals[dim] ?? 0) + (val as number) * maxVal;
    }
  }

  const scores: Partial<DimensionScores> = {};
  for (const dim of Object.keys(totals)) {
    scores[dim as keyof DimensionScores] = normalize(totals[dim], maxTotals[dim]);
  }

  return scores;
}

// ─── Map dimension score to 0–1 compatibility ─────────────────────────────────
function compat(userScore: number, required: number): number {
  if (required <= 0) return 1.0;
  if (userScore >= required) return 1.0;
  return Math.max(0, userScore / required);
}

interface ComponentResult {
  score: number;
  available: boolean;
}

function scoreCareerInterest(user: Partial<DimensionScores>, career: Partial<DimensionScores>): ComponentResult {
  const dims: (keyof DimensionScores)[] = [
    'realistic', 'investigative', 'artistic', 'social', 'enterprising', 'conventional',
    'technology', 'data', 'creative', 'business', 'communication', 'research', 'handsOn', 'organizational',
  ];
  let total = 0, count = 0;
  for (const d of dims) {
    if (career[d] !== undefined && user[d] !== undefined) {
      const weight = ['realistic', 'investigative', 'artistic', 'social', 'enterprising', 'conventional'].includes(d) ? 1.5 : 1.0;
      total += compat(user[d]!, career[d]!) * weight;
      count += weight;
    }
  }
  return count > 0 ? { score: (total / count) * 100, available: true } : { score: 0, available: false };
}

function scoreCareerAptitude(user: Partial<DimensionScores>, career: Partial<DimensionScores>): ComponentResult {
  const dims: (keyof DimensionScores)[] = ['logicalReasoning', 'numericalReasoning', 'attention', 'problemSolving'];
  let total = 0, count = 0;
  for (const d of dims) {
    if (career[d] !== undefined && user[d] !== undefined) {
      total += compat(user[d]!, career[d]!);
      count++;
    }
  }
  if (count > 0) return { score: (total / count) * 100, available: true };
  // Fallback to general aptitude dims measured on user if career didn't specify specific aptitude sub-keys
  const measured = dims.filter((d) => user[d] !== undefined);
  if (measured.length > 0) {
    const avg = measured.reduce((sum, d) => sum + user[d]!, 0) / measured.length;
    return { score: avg, available: true };
  }
  return { score: 0, available: false };
}

function scoreCareerSkills(user: Partial<DimensionScores>, career: Career, profile?: UserProfile | null): ComponentResult {
  const userSkills = [
    ...(profile?.technicalSkills ?? []),
    ...(profile?.softSkills ?? []),
  ].filter((s) => s.toLowerCase() !== 'none yet').map((s) => s.toLowerCase());

  const signals: number[] = [];

  if (userSkills.length > 0 && career.skills.length > 0) {
    const matched = career.skills.filter((cs) =>
      userSkills.some((us) => cs.name.toLowerCase().includes(us) || us.includes(cs.name.toLowerCase()))
    ).length;
    signals.push(Math.min(100, 35 + (matched / Math.min(career.skills.length, 5)) * 65));
  }

  const domainDims: (keyof DimensionScores)[] = ['handsOn', 'communication', 'organizational', 'research', 'creative', 'business', 'technology', 'data'];
  let dimTotal = 0, dimCount = 0;
  for (const d of domainDims) {
    if (career.dimensionProfile[d] !== undefined && user[d] !== undefined) {
      dimTotal += compat(user[d]!, career.dimensionProfile[d]!);
      dimCount++;
    }
  }
  if (dimCount > 0) signals.push((dimTotal / dimCount) * 100);

  if (signals.length === 0) return { score: 0, available: false };
  const avg = signals.reduce((a, b) => a + b, 0) / signals.length;
  return { score: avg, available: true };
}

function scoreWorkStyle(user: Partial<DimensionScores>, career: Partial<DimensionScores>): ComponentResult {
  const dims: (keyof DimensionScores)[] = ['independent', 'leadership', 'adaptability'];
  let total = 0, count = 0;
  for (const d of dims) {
    if (career[d] !== undefined && user[d] !== undefined) {
      total += compat(user[d]!, career[d]!);
      count++;
    }
  }
  if (count > 0) return { score: (total / count) * 100, available: true };
  const measured = dims.filter((d) => user[d] !== undefined);
  if (measured.length > 0) {
    return { score: measured.reduce((s, d) => s + user[d]!, 0) / measured.length, available: true };
  }
  return { score: 0, available: false };
}

function scoreValues(user: Partial<DimensionScores>, career: Partial<DimensionScores>): ComponentResult {
  const dims: (keyof DimensionScores)[] = ['continuousLearning', 'helping', 'security', 'creativity', 'workLifeBalance'];
  let total = 0, count = 0;
  for (const d of dims) {
    if (career[d] !== undefined && user[d] !== undefined) {
      total += compat(user[d]!, career[d]!);
      count++;
    }
  }
  if (count > 0) return { score: (total / count) * 100, available: true };
  const measured = dims.filter((d) => user[d] !== undefined);
  if (measured.length > 0) {
    return { score: measured.reduce((s, d) => s + user[d]!, 0) / measured.length, available: true };
  }
  return { score: 0, available: false };
}

function scoreLifestyle(career: Career, profile?: UserProfile | null, answers?: AssessmentAnswer[]): ComponentResult {
  const i1 = answers?.find((a) => a.questionId === 'I1'); // daily learning hours: 1..4
  const i3 = answers?.find((a) => a.questionId === 'I3'); // budget: 1..4
  const i4 = answers?.find((a) => a.questionId === 'I4'); // computer access: 1..4

  const hrs = profile?.dailyLearningHours ?? i1?.value;
  if (hrs === undefined && profile?.willingToRelocate === undefined && !i3 && !i4) {
    return { score: 0, available: false };
  }

  let score = 78;
  if (hrs !== undefined) {
    if (career.difficulty === 'advanced' && hrs <= 1) score -= 18;
    if (career.difficulty === 'beginner' && hrs >= 1) score += 8;
  }
  if (i4 && i4.value === 1 && ['it-software-development', 'content-creation-media'].includes(career.domainId)) {
    score -= 15; // limited computer access constraint for computer-heavy careers
  }
  if (profile?.willingToRelocate === false && ['government-civil-services', 'police-defence-security', 'transportation-aviation-logistics'].includes(career.domainId)) {
    score -= 12;
  }
  return { score: Math.max(30, Math.min(100, score)), available: true };
}

function buildEligibilityWarnings(career: Career, profile?: UserProfile | null, answers?: AssessmentAnswer[]): string[] {
  const warnings: string[] = [];
  const reqText = career.eligibilityRequirements.join(' ').toLowerCase();

  if (reqText.includes('exam') || reqText.includes('upsc') || reqText.includes('ibps') || reqText.includes('tet') || reqText.includes('bar') || reqText.includes('net')) {
    warnings.push('Separate eligibility: requires qualifying competitive or licensing exams.');
  }
  if (reqText.includes('physical') || reqText.includes('medical') || reqText.includes('vision')) {
    warnings.push('Separate eligibility: formal physical fitness and medical standards apply.');
  }

  // Check actual education answer (profile or assessment I2: value 1=high school, 2=diploma, 3=bachelors, 4=masters)
  const i2Val = answers?.find((a) => a.questionId === 'I2')?.value;
  const eduStr = (profile?.educationLevel ?? '').toLowerCase();
  const belowBachelors =
    (eduStr && (eduStr.includes('high school') || eduStr.includes('diploma'))) ||
    (i2Val !== undefined && i2Val <= 2);

  if (career.qualificationLevel === 'bachelors' && belowBachelors) {
    warnings.push('Educational eligibility: typically requires a completed Bachelor’s degree.');
  } else if (career.qualificationLevel === 'masters_phd' && (belowBachelors || i2Val === 3)) {
    warnings.push('Educational eligibility: typically requires a Master’s degree or PhD.');
  }

  if (reqText.includes('license') || reqText.includes('registration') || reqText.includes('board')) {
    warnings.push('Statutory license or professional council registration is required to practice.');
  }
  return warnings.slice(0, 3);
}

// ─── Main Deterministic Career Matching Function ──────────────────────────────
export function computeCareerMatches(
  userScores: Partial<DimensionScores>,
  profile?: UserProfile | null,
  options?: {
    weights?: MatchWeights;
    trialScores?: Record<string, number>;
    answers?: AssessmentAnswer[];
  }
): CareerMatch[] {
  const weights = options?.weights ?? INITIAL_MATCH_WEIGHTS;
  const trialScores = options?.trialScores ?? {};
  const answers = options?.answers;

  const matches: CareerMatch[] = CAREERS.map((career) => {
    const dimProfile = career.dimensionProfile;

    const interest = scoreCareerInterest(userScores, dimProfile);
    const aptitude = scoreCareerAptitude(userScores, dimProfile);
    const skills = scoreCareerSkills(userScores, career, profile);
    const workStyle = scoreWorkStyle(userScores, dimProfile);
    const values = scoreValues(userScores, dimProfile);
    const lifestyle = scoreLifestyle(career, profile, answers);
    const trialScore = trialScores[career.id];
    const trial: ComponentResult =
      trialScore !== undefined ? { score: trialScore, available: true } : { score: 0, available: false };

    // Normalize across ONLY available (answered/measured) weighted dimensions
    const components: { key: keyof MatchWeights; comp: ComponentResult; weight: number }[] = [
      { key: 'interest', comp: interest, weight: weights.interest },
      { key: 'aptitude', comp: aptitude, weight: weights.aptitude },
      { key: 'skills', comp: skills, weight: weights.skills },
      { key: 'workStyle', comp: workStyle, weight: weights.workStyle },
      { key: 'values', comp: values, weight: weights.values },
      { key: 'lifestyle', comp: lifestyle, weight: weights.lifestyle },
      { key: 'trial', comp: trial, weight: weights.trial },
    ];

    const availableWeightSum = components.reduce((sum, c) => (c.comp.available ? sum + c.weight : sum), 0);
    const weightedRaw = components.reduce(
      (sum, c) => (c.comp.available ? sum + c.comp.score * c.weight : sum),
      0
    );

    const normalizedScore = availableWeightSum > 0 ? Math.round(weightedRaw / availableWeightSum) : 50;

    // Identify real strengths and gaps
    const strengths: string[] = [];
    const gaps: string[] = [];

    if (interest.available && interest.score >= 70) {
      strengths.push(`Matches your ${career.coreRiasec.join(' & ')} interests`);
    }
    if (aptitude.available && aptitude.score >= 70) {
      strengths.push('Solid analytical & problem-solving aptitude');
    }
    if (skills.available && skills.score >= 70) {
      strengths.push('Relevant baseline skill indicators');
    }
    if ((userScores.helping ?? 0) >= 70 && (dimProfile.helping ?? 0) >= 70) {
      strengths.push('People-helping motivation');
    }
    if ((userScores.handsOn ?? 0) >= 70 && (dimProfile.handsOn ?? 0) >= 70) {
      strengths.push('Practical hands-on inclination');
    }
    if (trial.available && trial.score >= 60) {
      strengths.push(`Strong career trial score (${trial.score}%)`);
    }
    if (strengths.length === 0) strengths.push(...career.strengths.slice(0, 2));

    if (interest.available && interest.score < 55) {
      gaps.push(`Explore ${career.coreRiasec.join('/')} activities before committing`);
    }
    if (aptitude.available && aptitude.score < 55) {
      gaps.push('Build reasoning & scenario-solving foundations');
    }
    const userSkillSet = new Set(
      [...(profile?.technicalSkills ?? []), ...(profile?.softSkills ?? [])].map((s) => s.toLowerCase())
    );
    career.skills
      .filter((s) => s.importance === 'required')
      .filter((s) => !Array.from(userSkillSet).some((us) => s.name.toLowerCase().includes(us) || us.includes(s.name.toLowerCase())))
      .slice(0, 2)
      .forEach((s) => gaps.push(s.name));

    const confidence: 'high' | 'medium' | 'low' =
      availableWeightSum >= 0.75 && normalizedScore >= 72
        ? 'high'
        : availableWeightSum >= 0.5 && normalizedScore >= 52
          ? 'medium'
          : 'low';

    const eligibilityWarnings = buildEligibilityWarnings(career, profile, answers);

    let whyMatch = '';
    if (normalizedScore >= 75) {
      whyMatch = `Your ${career.coreRiasec.join(' & ')} interest alignment and work preferences fit ${career.title} well based on the dimensions you answered.`;
    } else if (normalizedScore >= 55) {
      whyMatch = `You share several aligned preferences with ${career.title}, alongside clear skill areas to build through structured preparation.`;
    } else {
      whyMatch = `Your current assessment pattern differs from typical ${career.title} profiles, though you can still explore and prepare for it manually.`;
    }

    return {
      careerId: career.id,
      score: Math.min(98, Math.max(10, normalizedScore)),
      confidence,
      breakdown: {
        interest: interest.available ? Math.round(interest.score) : 0,
        aptitude: aptitude.available ? Math.round(aptitude.score) : 0,
        skills: skills.available ? Math.round(skills.score) : 0,
        workStyle: workStyle.available ? Math.round(workStyle.score) : 0,
        values: values.available ? Math.round(values.score) : 0,
        lifestyle: lifestyle.available ? Math.round(lifestyle.score) : 0,
        trial: trial.available ? Math.round(trial.score) : undefined,
      },
      strengths: strengths.slice(0, 3),
      gaps: gaps.slice(0, 3),
      whyMatch,
      relevantInterests: [...career.coreRiasec, ...career.supportingRiasec].slice(0, 3),
      challenges: career.cons.slice(0, 2),
      eligibilityWarnings,
      weightsUsed: weights,
    };
  });

  return matches.sort((a, b) => b.score - a.score);
}

// ─── Calculate RIASEC profile summary ────────────────────────────────────────
export function getRiasecSummary(scores: Partial<DimensionScores>): { code: string; dominant: string[] } {
  const riasec = [
    { key: 'realistic' as keyof DimensionScores, label: 'Realistic' },
    { key: 'investigative' as keyof DimensionScores, label: 'Investigative' },
    { key: 'artistic' as keyof DimensionScores, label: 'Artistic' },
    { key: 'social' as keyof DimensionScores, label: 'Social' },
    { key: 'enterprising' as keyof DimensionScores, label: 'Enterprising' },
    { key: 'conventional' as keyof DimensionScores, label: 'Conventional' },
  ];

  const sorted = riasec
    .map((r) => ({ ...r, score: scores[r.key] ?? 0 }))
    .sort((a, b) => b.score - a.score);

  const code = sorted.slice(0, 3).map((r) => r.label[0]).join('');
  const dominant = sorted.slice(0, 3).map((r) => r.label);

  return { code, dominant };
}
