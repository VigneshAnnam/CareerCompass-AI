// Shared TypeScript types for CareerCompass AI

export interface User {
  id: string;
  email: string;
  fullName: string;
  createdAt: string;
}

export interface UserProfile {
  id?: string;
  userId: string;
  ageRange?: string;
  country?: string;
  educationLevel?: string;
  degreeStream?: string;
  currentYear?: string;
  graduationYear?: string;
  employmentStatus?: string;
  technicalSkills?: string[];
  softSkills?: string[];
  experience?: string;
  certifications?: string[];
  projects?: string[];
  learningStyle?: string;
  careerGoal?: string;
  dailyLearningHours?: number;
  weeklyAvailableHours?: number;
  budget?: string;
  hasLaptop?: boolean;
  hasInternet?: boolean;
  willingToRelocate?: boolean;
  preferredWorkEnv?: string;
  onboardingComplete?: boolean;
}

export interface AssessmentAnswer {
  questionId: string;
  selectedOption: string;
  value: number;
  section: string;
}

export interface AssessmentData {
  userId?: string;
  answers: AssessmentAnswer[];
  currentSection: number;
  currentQuestion: number;
  completedSections: string[];
  isComplete: boolean;
  startedAt?: string;
  completedAt?: string;
}

export interface DimensionScores {
  // RIASEC
  realistic: number;
  investigative: number;
  artistic: number;
  social: number;
  enterprising: number;
  conventional: number;
  // Interest
  technology: number;
  data: number;
  creative: number;
  business: number;
  communication: number;
  research: number;
  handsOn: number;
  organizational: number;
  // Aptitude
  logicalReasoning: number;
  numericalReasoning: number;
  attention: number;
  problemSolving: number;
  // Work style
  independent: number;
  leadership: number;
  adaptability: number;
  // Values
  salary: number;
  workLifeBalance: number;
  continuousLearning: number;
  creativity: number;
  helping: number;
  security: number;
}

export type RiasecType = 'Realistic' | 'Investigative' | 'Artistic' | 'Social' | 'Enterprising' | 'Conventional';

export interface CareerDomain {
  id: string;
  number: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  primaryRiasec: RiasecType[];
}

export interface MatchWeights {
  interest: number;
  aptitude: number;
  skills: number;
  workStyle: number;
  values: number;
  lifestyle: number;
  trial: number;
}

export interface CareerMatch {
  careerId: string;
  score: number;
  confidence: 'high' | 'medium' | 'low';
  breakdown: {
    interest: number;
    aptitude: number;
    skills: number;
    workStyle: number;
    values: number;
    lifestyle: number;
    trial?: number;
  };
  strengths: string[];
  gaps: string[];
  whyMatch: string;
  relevantInterests?: RiasecType[];
  challenges?: string[];
  eligibilityWarnings?: string[];
  weightsUsed?: MatchWeights;
}

export type SkillLevel = 'none' | 'beginner' | 'basic' | 'intermediate' | 'advanced' | 'proficient';

export interface CareerSkill {
  name: string;
  level: SkillLevel;
  importance: 'required' | 'preferred' | 'bonus';
  category: 'technical' | 'soft' | 'tool';
}

export interface Career {
  id: string;
  domainId: string;
  title: string;
  category: string;
  description: string;
  whatTheyDo: string;
  dailyTasks: string[];
  responsibilities: string[];
  coreRiasec: RiasecType[];
  supportingRiasec: RiasecType[];
  strengths: string[];
  skills: CareerSkill[];
  tools: string[];
  educationRequirements: string[];
  eligibilityRequirements: string[];
  workEnvironment: string;
  careerProgression: string[];
  relatedCareers: string[];
  entryPathways: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration: string;
  pros: string[];
  cons: string[];
  futureOutlook: string;
  salaryNote: string;
  jobOpportunities: string;
  portfolioProjects: string[];
  interviewTopics: string[];
  prerequisites: string[];
  dimensionProfile: Partial<DimensionScores>;
  tags: string[];
  color: string;
  icon: string;
  sector?: 'government' | 'private' | 'both' | 'freelance';
  qualificationLevel?: 'no_degree' | 'school_12th' | 'diploma' | 'bachelors' | 'masters_phd';
  prepDurationRange?: 'short' | 'medium' | 'long';
  eligibilityVerifiedNote?: string;
  eligibilitySources?: { label: string; url: string }[];
}

export type TaskStatus = 'not_started' | 'in_progress' | 'completed' | 'needs_revision' | 'skipped';

export interface TaskResource {
  title: string;
  url: string;
  type: 'video' | 'article' | 'course' | 'docs' | 'practice' | 'book';
  free: boolean;
  provider?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  careerId: string;
  phase: number;
  module: string;
  week: number;
  day?: number;
  scheduledDate?: string;
  estimatedMinutes: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  objective: string;
  topics?: string[];
  requiredTools?: string[];
  practicalActivity?: string;
  instructions: string[];
  prerequisites: string[];
  resources: TaskResource[];
  deliverable: string;
  completionCriteria: string[];
  xpReward: number;
  hasQuiz: boolean;
  quizQuestions?: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface UserTask {
  taskId: string;
  status: TaskStatus;
  startedAt?: string;
  completedAt?: string;
  score?: number;
  notes?: string;
  attempts: number;
}

export interface RoadmapPhase {
  id: string;
  phase: number;
  title: string;
  description: string;
  duration: string;
  modules?: string[];
  projectTitle?: string;
  tasks: Task[];
  milestoneTitle: string;
  milestoneDescription: string;
}

export interface Roadmap {
  careerId: string;
  careerTitle: string;
  phases: RoadmapPhase[];
  totalWeeks: number;
  totalTasks: number;
}

export interface RoadmapConfig {
  careerId: string;
  currentEducation: string;
  skillLevel: 'complete_beginner' | 'some_basics' | 'intermediate' | 'advanced';
  existingSkills: string[];
  dailyHours: number;
  daysPerWeek: number;
  targetDate: string;
  budget: 'free_only' | 'low' | 'moderate' | 'flexible';
  preferredMethod: 'video' | 'reading' | 'hands_on_projects' | 'structured_courses' | 'mixed';
}

export interface UserRoadmap {
  userId?: string;
  selectedCareerId: string;
  careerTitle?: string;
  roadmap: Roadmap;
  config?: RoadmapConfig;
  startedAt: string;
  targetDate?: string;
  taskProgress: Record<string, UserTask>;
  skillProgress?: Record<string, number>;
  currentPhase: number;
  xp: number;
  level: number;
  streak: number;
  lastActivityDate?: string;
}

export interface Project {
  id: string;
  userId?: string;
  title: string;
  problemStatement: string;
  goal: string;
  technologies: string[];
  skills: string[];
  features: string[];
  challenges?: string;
  outcome?: string;
  githubUrl?: string;
  demoUrl?: string;
  status: 'in_progress' | 'completed' | 'paused';
  careerId?: string;
  createdAt: string;
  completedAt?: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedAt?: string;
  earned: boolean;
}

export interface ResumeData {
  userId?: string;
  fullName: string;
  email: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  summary: string;
  education: { institution: string; degree: string; year: string; gpa?: string }[];
  skills: string[];
  projects: { title: string; description: string; technologies: string[]; url?: string }[];
  experience: { company: string; role: string; duration: string; description: string }[];
  certifications: { name: string; issuer: string; year: string }[];
  achievements: string[];
}

export interface InterviewQuestion {
  id: string;
  careerId: string;
  question: string;
  type: 'technical' | 'behavioral' | 'hr' | 'scenario' | 'aptitude';
  difficulty: 'easy' | 'medium' | 'hard';
  hints: string[];
  modelAnswer: string;
  tags: string[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AssessmentQuestion {
  id: string;
  section: string;
  sectionLabel: string;
  text: string;
  type: 'single' | 'scale' | 'ranking' | 'aptitude';
  options: { label: string; value: number; dimensions?: Partial<DimensionScores> }[];
  required: boolean;
}
