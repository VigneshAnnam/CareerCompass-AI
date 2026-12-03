import type { Career, Roadmap, RoadmapPhase, Task, TaskResource } from '../types';

function r(title: string, url: string, type: TaskResource['type'], free = true): TaskResource {
  return { title, url, type, free };
}

interface PhaseBlueprint {
  title: string;
  description: string;
  duration: string;
  milestoneTitle: string;
  milestoneDescription: string;
  tasks: {
    title: string;
    description: string;
    module: string;
    week: number;
    estimatedMinutes: number;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    objective: string;
    instructions: string[];
    deliverable: string;
    completionCriteria: string[];
    xpReward: number;
    resources?: TaskResource[];
  }[];
}

// ── Role-specific overrides for key flagship careers ───────────────────────────
const ROLE_BLUEPRINTS: Record<string, { totalWeeks: number; phases: PhaseBlueprint[] }> = {
  'police-officer': {
    totalWeeks: 36,
    phases: [
      {
        title: 'Eligibility & Medical Verification',
        description: 'Verify age, educational qualification, vision, and physical measurement standards.',
        duration: '2 weeks',
        milestoneTitle: 'Eligibility Confirmed',
        milestoneDescription: 'Official notification & medical checklist verified',
        tasks: [
          {
            title: 'Verify official police recruitment eligibility',
            description: 'Check height, chest, vision, age limits, and degree requirements for your target Constable/Sub-Inspector exam.',
            module: 'Eligibility', week: 1, estimatedMinutes: 90, difficulty: 'beginner',
            objective: 'Confirm full eligibility before committing months to preparation.',
            instructions: ['Download the latest State Police / SSC CPO notification', 'Verify age bracket, category rules, and educational degree cutoff', 'Measure height, weight, and eyesight against official PST standards', 'Organize ID, domicile, and education certificates'],
            deliverable: 'Completed eligibility checklist with target exam dates',
            completionCriteria: ['Physical & age standards verified', 'Required documents listed'],
            xpReward: 100,
          },
        ],
      },
      {
        title: 'Physical Endurance & PET Preparation',
        description: 'Build running stamina, sprint speed, long jump, and strength for the Physical Efficiency Test.',
        duration: '12 weeks',
        milestoneTitle: 'PET Ready',
        milestoneDescription: 'Clearing timed running & physical test benchmarks',
        tasks: [
          {
            title: 'Structured running & endurance training',
            description: 'Train progressively for timed 1600m/5km runs, high jump, and long jump.',
            module: 'Physical Prep', week: 4, estimatedMinutes: 300, difficulty: 'intermediate',
            objective: 'Meet or beat official Physical Efficiency Test (PET) timing.',
            instructions: ['Baseline your current 1600m run time and jump distance', 'Follow a 5-day/week schedule combining endurance jogs, interval sprints, and core work', 'Track weekly timings and ensure proper hydration and recovery', 'Run a full mock PET under exam-day conditions'],
            deliverable: '4-week physical training log with timed run benchmarks',
            completionCriteria: ['Timed run within cutoff', 'Injury-free warm-up routine established'],
            xpReward: 200,
          },
        ],
      },
      {
        title: 'Written Exam & Law Preparation',
        description: 'Master general awareness, reasoning, quantitative aptitude, constitution, and criminal law basics.',
        duration: '14 weeks',
        milestoneTitle: 'Written Exam Ready',
        milestoneDescription: 'Consistent 75%+ scores on full-length mock tests',
        tasks: [
          {
            title: 'General knowledge, reasoning & basic law study',
            description: 'Cover Indian/Constitutional polity, criminal procedure basics, reasoning, and previous-year papers.',
            module: 'Exam Prep', week: 15, estimatedMinutes: 480, difficulty: 'intermediate',
            objective: 'Score consistently above cutoff in timed mock exams.',
            instructions: ['Map syllabus topics and weightage from past 5 years of papers', 'Study daily current affairs, polity, and reasoning sets', 'Take 2 timed full-length mock tests each week', 'Maintain an error notebook for weak topics'],
            deliverable: 'Score log of 5+ full-length mock papers',
            completionCriteria: ['Past papers analyzed', 'Mock score trend improving'],
            xpReward: 300,
          },
        ],
      },
      {
        title: 'Recruitment, Interview & Academy Training',
        description: 'Prepare for document verification, medical board, interview, and police academy induction.',
        duration: '8 weeks',
        milestoneTitle: 'Selection & Induction Ready',
        milestoneDescription: 'Ready for final board and academy training',
        tasks: [
          {
            title: 'Personality interview & situational policing prep',
            description: 'Practice situational judgment, ethical policing scenarios, and document verification.',
            module: 'Recruitment', week: 30, estimatedMinutes: 180, difficulty: 'intermediate',
            objective: 'Handle board interviews calmly and ethically.',
            instructions: ['Prepare answers on motivation for joining policing and integrity', 'Practice ethical law-and-order crisis scenarios', 'Double-check original certificates for verification', 'Prepare physically for academy drill routines'],
            deliverable: 'Mock interview Q&A notes and document folder',
            completionCriteria: ['Documents verified', '5+ situational scenarios practiced'],
            xpReward: 200,
          },
        ],
      },
    ],
  },
  'school-teacher': {
    totalWeeks: 32,
    phases: [
      {
        title: 'Teaching Qualification & Eligibility',
        description: 'Understand degree, B.Ed./teaching credential, and Teacher Eligibility Test (TET/CTET) requirements.',
        duration: '4 weeks',
        milestoneTitle: 'Qualification Path Mapped',
        milestoneDescription: 'Credential and licensing plan finalized',
        tasks: [
          {
            title: 'Map degree, B.Ed. & TET/CTET requirements',
            description: 'Identify the exact teaching credential and state/central licensing exam needed for your target grade level.',
            module: 'Qualification', week: 1, estimatedMinutes: 90, difficulty: 'beginner',
            objective: 'Know exact academic and exam prerequisites for primary vs. secondary teaching.',
            instructions: ['Compare Primary (PRT), Trained Graduate (TGT), and Post Graduate (PGT) eligibility', 'Check CTET / State TET syllabus and exam dates', 'Review subject-combination rules for your degree'],
            deliverable: 'Teaching qualification & exam timeline plan',
            completionCriteria: ['Target grade level chosen', 'Exam syllabus downloaded'],
            xpReward: 100,
          },
        ],
      },
      {
        title: 'Subject Mastery & Curriculum Depth',
        description: 'Deepen mastery of your core teaching subjects and NCERT/board curriculum standards.',
        duration: '10 weeks',
        milestoneTitle: 'Subject Mastery',
        milestoneDescription: 'Complete concept notes for target grades',
        tasks: [
          {
            title: 'Master core subject textbooks & misconceptions',
            description: 'Study standard textbooks for your subject and identify where students commonly get confused.',
            module: 'Subject Knowledge', week: 5, estimatedMinutes: 360, difficulty: 'intermediate',
            objective: 'Explain foundational concepts clearly from multiple angles.',
            instructions: ['Review standard curriculum textbooks for your target grades', 'List the 10 hardest concepts in your subject and write simple analogies for each', 'Solve all textbook exercises to ensure zero blind spots'],
            deliverable: 'Concept bank with 10 clear student-friendly analogies',
            completionCriteria: ['All core chapters reviewed', 'Analogies documented'],
            xpReward: 250,
          },
        ],
      },
      {
        title: 'Pedagogy, Lesson Planning & Classroom Skills',
        description: 'Learn child psychology, active teaching methods, inclusive classrooms, and digital teaching tools.',
        duration: '10 weeks',
        milestoneTitle: 'Teaching Portfolio Ready',
        milestoneDescription: '5 structured lesson plans & demo classes recorded',
        tasks: [
          {
            title: 'Design 5 structured lesson plans & record a demo',
            description: 'Build interactive lesson plans with learning objectives, activities, and formative quizzes.',
            module: 'Teaching Skills', week: 15, estimatedMinutes: 240, difficulty: 'intermediate',
            objective: 'Deliver an engaging 15-minute demo lesson.',
            instructions: ['Use Bloom’s Taxonomy to write clear learning objectives', 'Design 5 lesson plans with warm-ups, explanation, and checks for understanding', 'Record a 10–15 minute demo class and self-critique pacing and clarity'],
            deliverable: '5 lesson plans + recorded demo teaching video',
            completionCriteria: ['5 lesson plans completed', 'Demo lesson recorded and reviewed'],
            xpReward: 300,
          },
        ],
      },
      {
        title: 'TET/Recruitment Exams & School Interviews',
        description: 'Clear Teacher Eligibility Tests and prepare for school demo classes and panel interviews.',
        duration: '8 weeks',
        milestoneTitle: 'Recruitment Ready',
        milestoneDescription: 'Ready for TET/CTET and school hiring',
        tasks: [
          {
            title: 'Practice TET/CTET mock tests & demo interviews',
            description: 'Solve past pedagogy & subject papers and rehearse classroom management interview questions.',
            module: 'Recruitment', week: 26, estimatedMinutes: 240, difficulty: 'intermediate',
            objective: 'Pass eligibility exams and school panel interviews.',
            instructions: ['Complete 5 timed CTET/TET past papers', 'Prepare answers for classroom discipline and parent communication questions', 'Tailor your teaching CV with demo lesson links'],
            deliverable: 'Teaching resume + TET mock score log',
            completionCriteria: ['5 mock tests completed', 'Resume & demo ready'],
            xpReward: 250,
          },
        ],
      },
    ],
  },
  'bank-manager': {
    totalWeeks: 36,
    phases: [
      {
        title: 'Banking & Financial Fundamentals',
        description: 'Understand retail banking, RBI/central bank regulations, KYC/AML, loans, and financial statements.',
        duration: '6 weeks',
        milestoneTitle: 'Banking Basics Complete',
        milestoneDescription: 'Core banking terminology and products mastered',
        tasks: [
          {
            title: 'Learn core banking operations & financial awareness',
            description: 'Study deposit accounts, credit underwriting, NPA management, KYC/AML, and monetary policy.',
            module: 'Banking Fundamentals', week: 1, estimatedMinutes: 240, difficulty: 'beginner',
            objective: 'Explain how commercial banks earn, lend, and manage risk.',
            instructions: ['Study CRR, SLR, Repo Rate, and banking regulations', 'Learn retail vs. corporate loan products and credit scoring', 'Understand KYC, AML, and digital payment rails (UPI/NEFT/SWIFT)'],
            deliverable: 'Banking awareness study notes covering 15 key concepts',
            completionCriteria: ['Monetary policy terms understood', 'Loan & KYC rules documented'],
            xpReward: 150,
          },
        ],
      },
      {
        title: 'Quantitative Aptitude & Logical Reasoning',
        description: 'Build speed and accuracy in data interpretation, arithmetic, puzzles, and English comprehension.',
        duration: '12 weeks',
        milestoneTitle: 'Aptitude Speed Benchmark',
        milestoneDescription: 'High accuracy under strict sectional timers',
        tasks: [
          {
            title: 'Daily quantitative aptitude & reasoning drills',
            description: 'Master percentages, ratios, profit/loss, data interpretation, syllogisms, and seating puzzles.',
            module: 'Aptitude & Reasoning', week: 8, estimatedMinutes: 420, difficulty: 'intermediate',
            objective: 'Solve banking prelims questions accurately within strict time limits.',
            instructions: ['Practice mental math shortcuts (percentages, fractions, squares)', 'Solve 2 Data Interpretation sets and 2 reasoning puzzles daily', 'Track speed per question and eliminate silly errors'],
            deliverable: 'Aptitude accuracy & speed log over 3 weeks',
            completionCriteria: ['85%+ accuracy on arithmetic drills', 'Timed DI sets completed'],
            xpReward: 250,
          },
        ],
      },
      {
        title: 'Banking Exams (PO / Specialist) & Group Discussions',
        description: 'Crack IBPS/SBI PO Prelims, Mains, Descriptive Writing, and panel interviews.',
        duration: '12 weeks',
        milestoneTitle: 'Exam & Interview Ready',
        milestoneDescription: 'Consistent Mains mock qualification',
        tasks: [
          {
            title: 'Full-length Prelims & Mains mock tests + GD/Interview',
            description: 'Simulate IBPS/SBI PO exam conditions and practice banking interview questions.',
            module: 'Banking Exams', week: 20, estimatedMinutes: 360, difficulty: 'advanced',
            objective: 'Qualify written exams and handle branch-management interview scenarios.',
            instructions: ['Take 2 full-length Prelims/Mains mocks per week', 'Write 1 formal letter and 1 financial essay weekly for Descriptive round', 'Practice interview answers on customer service, ethics, and leadership'],
            deliverable: 'Mock test tracker + 5 written essays',
            completionCriteria: ['6+ full mocks analyzed', 'Interview Q&A prepared'],
            xpReward: 300,
          },
        ],
      },
      {
        title: 'Branch Operations & Management Progression',
        description: 'Develop team leadership, cross-selling ethics, audit readiness, and customer relationship skills.',
        duration: '6 weeks',
        milestoneTitle: 'Leadership Ready',
        milestoneDescription: 'Ready for Probationary Officer / Branch leadership',
        tasks: [
          {
            title: 'Branch management & ethical leadership case studies',
            description: 'Learn how Branch Managers balance compliance, staff coaching, and customer growth.',
            module: 'Management', week: 32, estimatedMinutes: 180, difficulty: 'intermediate',
            objective: 'Handle branch escalations, audits, and team targets responsibly.',
            instructions: ['Study how to audit daily cash, loan files, and compliance checklists', 'Practice handling dissatisfied customers calmly', 'Build a banking/finance resume highlighting leadership'],
            deliverable: 'Branch leadership case-study notes',
            completionCriteria: ['Compliance & customer scenarios reviewed'],
            xpReward: 200,
          },
        ],
      },
    ],
  },
  'hotel-manager': {
    totalWeeks: 30,
    phases: [
      {
        title: 'Hospitality Fundamentals & Service Etiquette',
        description: 'Learn front office, housekeeping, food & beverage service, and luxury guest standards.',
        duration: '6 weeks',
        milestoneTitle: 'Hospitality Foundations',
        milestoneDescription: 'Understand all 4 core hotel departments',
        tasks: [
          {
            title: 'Master the 4 core hotel departments',
            description: 'Study Front Office, Housekeeping, Food & Beverage Service, and Culinary operations.',
            module: 'Hospitality Basics', week: 1, estimatedMinutes: 180, difficulty: 'beginner',
            objective: 'Understand how every hotel department coordinates to delight guests.',
            instructions: ['Map the guest journey from booking to check-out', 'Study room inventory, check-in etiquette, and housekeeping standards', 'Learn food safety (HACCP) and banquet service basics'],
            deliverable: 'Hotel guest-journey & department map',
            completionCriteria: ['All 4 departments documented'],
            xpReward: 150,
          },
        ],
      },
      {
        title: 'Guest Communication & Conflict Resolution',
        description: 'Build polished verbal communication, cross-cultural etiquette, and calm complaint recovery.',
        duration: '6 weeks',
        milestoneTitle: 'Service Excellence',
        milestoneDescription: 'Handle difficult guest scenarios professionally',
        tasks: [
          {
            title: 'Practice guest recovery & communication scenarios',
            description: 'Master the LAST method (Listen, Apologize, Solve, Thank) for service recovery.',
            module: 'Communication', week: 7, estimatedMinutes: 150, difficulty: 'beginner',
            objective: 'Turn dissatisfied guests into loyal promoters calmly.',
            instructions: ['Roleplay 5 common hotel complaints (overbooking, noisy room, delayed room service)', 'Practice clear, warm telephone and email etiquette', 'Learn basic hospitality phrases for international guests'],
            deliverable: 'Written response scripts for 5 guest service scenarios',
            completionCriteria: ['5 scenarios scripted and practiced'],
            xpReward: 150,
          },
        ],
      },
      {
        title: 'Hotel Operations, PMS Software & Revenue',
        description: 'Learn Property Management Systems (Opera/Cloudbeds), RevPAR, occupancy pricing, and staff rosters.',
        duration: '10 weeks',
        milestoneTitle: 'Operations Proficient',
        milestoneDescription: 'Manage mock occupancy & shift budgets',
        tasks: [
          {
            title: 'Revenue management (ADR/RevPAR) & PMS workflows',
            description: 'Understand room pricing, OTA channel management, and shift scheduling.',
            module: 'Operations', week: 14, estimatedMinutes: 240, difficulty: 'intermediate',
            objective: 'Calculate occupancy, ADR, and RevPAR and manage front-desk workflows.',
            instructions: ['Build an Excel sheet calculating Occupancy %, ADR, and RevPAR', 'Explore free demos/tutorials of Opera PMS or Cloudbeds', 'Create a 24/7 weekly shift roster for a 10-person front-desk team'],
            deliverable: 'Hotel KPI & shift roster spreadsheet',
            completionCriteria: ['RevPAR formulas working', '24/7 shift roster balanced'],
            xpReward: 250,
          },
        ],
      },
      {
        title: 'Practical Internships & Management Progression',
        description: 'Gain hands-on property experience via industrial training and prepare for Management Trainee roles.',
        duration: '8 weeks',
        milestoneTitle: 'Industry Ready',
        milestoneDescription: 'Hospitality resume & interview prep complete',
        tasks: [
          {
            title: 'Practical property internship & MT interview prep',
            description: 'Prepare for hotel group Management Trainee (Taj/Marriott/Hilton) interviews.',
            module: 'Practical Experience', week: 24, estimatedMinutes: 240, difficulty: 'intermediate',
            objective: 'Stand out in hospitality group discussions and operational interviews.',
            instructions: ['Apply for hotel industrial training / internships', 'Document any customer-facing or event leadership experience', 'Practice grooming, posture, and situational leadership interview answers'],
            deliverable: 'Hospitality CV + internship application tracker',
            completionCriteria: ['CV tailored to hospitality', '5 applications or mock interviews done'],
            xpReward: 200,
          },
        ],
      },
    ],
  },
  'hardware-repair-specialist': {
    totalWeeks: 24,
    phases: [
      {
        title: 'Electronics & Computer Component Foundations',
        description: 'Learn voltage, current, resistance, PC/laptop/smartphone architecture, and ESD safety.',
        duration: '5 weeks',
        milestoneTitle: 'Component Literacy',
        milestoneDescription: 'Identify every internal PC & smartphone component',
        tasks: [
          {
            title: 'Master DC electronics & device architecture',
            description: 'Understand resistors, capacitors, MOSFETs, CPUs, RAM, NVMe, batteries, and ESD safety.',
            module: 'Electronics Basics', week: 1, estimatedMinutes: 240, difficulty: 'beginner',
            objective: 'Safely disassemble a desktop/laptop and identify every major subsystem.',
            instructions: ['Learn Ohm’s Law and how DC power rails work on motherboards', 'Study ESD (electrostatic discharge) precautions', 'Watch teardown guides and map motherboard power, display, and storage sections'],
            deliverable: 'Labeled motherboard & smartphone component diagram',
            completionCriteria: ['DC basics understood', 'ESD checklist created'],
            xpReward: 150,
          },
        ],
      },
      {
        title: 'Diagnostics & Testing Tools',
        description: 'Use multimeters, DC power supplies, thermal cameras, and software diagnostics to pinpoint faults.',
        duration: '6 weeks',
        milestoneTitle: 'Diagnostic Accuracy',
        milestoneDescription: 'Trace dead shorts and power-rail faults',
        tasks: [
          {
            title: 'Multimeter fault-finding & OS hardware diagnostics',
            description: 'Measure continuity, diode mode, short circuits, and test RAM/SSD health.',
            module: 'Diagnostics', week: 6, estimatedMinutes: 240, difficulty: 'intermediate',
            objective: 'Diagnose whether a fault is battery, charger, storage, OS, or motherboard.',
            instructions: ['Practice continuity, voltage, and resistance checks on spare/old boards', 'Learn bootable diagnostic tools (MemTest86, CrystalDiskInfo, HWiNFO)', 'Create a structured triage flowchart for "no power" and "no display" faults'],
            deliverable: 'Hardware diagnostic triage flowchart',
            completionCriteria: ['Multimeter modes mastered', 'Triage flowchart complete'],
            xpReward: 250,
          },
        ],
      },
      {
        title: 'Soldering, Rework & Physical Repairs',
        description: 'Practice safe screen/battery replacement, thermal paste repasting, and SMD soldering.',
        duration: '8 weeks',
        milestoneTitle: 'Hands-On Repair Mastery',
        milestoneDescription: 'Complete 5+ real hardware repairs/upgrades',
        tasks: [
          {
            title: 'Soldering practice & component replacement',
            description: 'Practice through-hole and SMD soldering on junk boards before working on live devices.',
            module: 'Repairs', week: 12, estimatedMinutes: 360, difficulty: 'intermediate',
            objective: 'Perform clean, reliable solder joints and part replacements without collateral damage.',
            instructions: ['Practice soldering/desoldering connectors and capacitors on scrap PCBs', 'Perform a full laptop clean, thermal repaste, and SSD/RAM upgrade', 'Document before/after temperatures and benchmarks'],
            deliverable: 'Repair log of 3+ practice or real device repairs/upgrades',
            completionCriteria: ['Clean solder joints verified', 'Thermal/upgrade benchmark recorded'],
            xpReward: 300,
          },
        ],
      },
      {
        title: 'Service Operations & Career/Business Launch',
        description: 'Learn repair ticketing, parts sourcing, warranty ethics, and customer communication.',
        duration: '5 weeks',
        milestoneTitle: 'Service Ready',
        milestoneDescription: 'Ready for service center job or repair studio',
        tasks: [
          {
            title: 'Build repair portfolio & service workflow',
            description: 'Set up parts sourcing, customer intake checklists, and data-privacy protocols.',
            module: 'Career Launch', week: 20, estimatedMinutes: 150, difficulty: 'beginner',
            objective: 'Deliver trustworthy, transparent device repair services.',
            instructions: ['Create a pre-repair device intake checklist to protect against disputes', 'Research reliable OEM/aftermarket parts suppliers', 'Prepare a practical technician resume or local repair service profile'],
            deliverable: 'Customer intake form + technician resume',
            completionCriteria: ['Intake form ready', 'Resume updated with repair skills'],
            xpReward: 200,
          },
        ],
      },
    ],
  },
  'content-creator': {
    totalWeeks: 24,
    phases: [
      {
        title: 'Niche Selection & Audience Positioning',
        description: 'Pick a sustainable topic niche, define your target viewer, and study winning formats.',
        duration: '3 weeks',
        milestoneTitle: 'Niche Defined',
        milestoneDescription: 'Clear channel positioning & 20 video ideas',
        tasks: [
          {
            title: 'Define niche, audience persona & content pillars',
            description: 'Choose a niche at the intersection of your curiosity, skill, and viewer demand.',
            module: 'Niche Selection', week: 1, estimatedMinutes: 150, difficulty: 'beginner',
            objective: 'Avoid random uploads by establishing 3 clear content pillars.',
            instructions: ['List 5 topics you could talk about for 100 episodes', 'Analyze 5 successful creators in your niche: hooks, thumbnails, pacing', 'Write a 1-sentence channel promise and brainstorm 20 video titles'],
            deliverable: 'Channel strategy doc with 3 pillars and 20 titles',
            completionCriteria: ['Channel promise written', '20 titles brainstormed'],
            xpReward: 150,
          },
        ],
      },
      {
        title: 'Scripting & Visual Storytelling',
        description: 'Write curiosity-driven hooks, structured stories, and compelling thumbnails/titles.',
        duration: '5 weeks',
        milestoneTitle: 'Storytelling Craft',
        milestoneDescription: '5 scripts & thumbnail concepts ready',
        tasks: [
          {
            title: 'Write 5 high-retention scripts & thumbnail concepts',
            description: 'Master the first-30-second hook, story loops, and clear visual thumbnail design.',
            module: 'Scripting', week: 4, estimatedMinutes: 240, difficulty: 'beginner',
            objective: 'Hook viewers fast and keep them watching to the payoff.',
            instructions: ['Design the title and thumbnail BEFORE writing each script', 'Write a strong 15-second hook that confirms the title promise', 'Draft 5 complete scripts with visual B-roll cues'],
            deliverable: '5 scripts + 5 Canva/Photoshop thumbnail mockups',
            completionCriteria: ['5 scripts finished', '5 thumbnails designed'],
            xpReward: 200,
          },
        ],
      },
      {
        title: 'Recording, Lighting & Video Editing',
        description: 'Capture crisp audio, flattering lighting, and edit engaging cuts, captions, and pacing.',
        duration: '8 weeks',
        milestoneTitle: 'Production Ready',
        milestoneDescription: '3 polished videos produced end-to-end',
        tasks: [
          {
            title: 'Set up audio/lighting & edit 3 complete videos',
            description: 'Prioritize clean voice audio, soft key lighting, and tight editing in CapCut/DaVinci/Premiere.',
            module: 'Recording & Editing', week: 9, estimatedMinutes: 420, difficulty: 'intermediate',
            objective: 'Produce watchable, well-paced videos without expensive gear.',
            instructions: ['Test mic placement and window/softbox lighting for clean framing', 'Film 3 videos using your scripts', 'Edit out dead air, add B-roll, subtle music, and readable captions'],
            deliverable: '3 fully edited, export-ready videos',
            completionCriteria: ['Clean audio levels', '3 videos exported'],
            xpReward: 300,
          },
        ],
      },
      {
        title: 'Publishing, Analytics & Monetization',
        description: 'Publish consistently, read CTR & retention graphs, and iterate based on real viewer data.',
        duration: '8 weeks',
        milestoneTitle: 'Consistent Creator',
        milestoneDescription: '8+ published pieces with analytics review',
        tasks: [
          {
            title: 'Publish consistently & run retention analytics reviews',
            description: 'Track Click-Through Rate (CTR) and Average Percentage Viewed to improve every upload.',
            module: 'Publishing & Analytics', week: 18, estimatedMinutes: 240, difficulty: 'intermediate',
            objective: 'Build a data-informed publishing habit rather than guessing.',
            instructions: ['Publish on a sustainable weekly schedule for 6–8 weeks', 'Check where viewers drop off in the first 30 seconds of retention graphs', 'Test 1 concrete improvement (faster hook, clearer thumbnail, tighter edit) per video'],
            deliverable: 'Analytics review sheet covering 5+ published uploads',
            completionCriteria: ['5+ uploads published', 'Retention & CTR insights logged'],
            xpReward: 300,
          },
        ],
      },
    ],
  },
};

// ── Domain-level blueprints for all 20 domains ─────────────────────────────────
const DOMAIN_BLUEPRINTS: Record<string, { phaseTitles: [string, string, string, string]; focusAreas: [string, string, string, string] }> = {
  'government-civil-services': {
    phaseTitles: ['Eligibility, Syllabus & Polity Foundations', 'Core Governance, Economy & Current Affairs', 'Answer Writing, Prelims & Mains Practice', 'Personality Test, Ethics & Cadre Readiness'],
    focusAreas: ['Verify exam eligibility and map official syllabus', 'Build strong foundations in Constitution, Governance & Economics', 'Practice timed Prelims MCQs and structured Mains answer writing', 'Prepare DAF, ethical case studies, and mock board interviews'],
  },
  'police-defence-security': {
    phaseTitles: ['Eligibility & Physical Standards Check', 'Endurance, Strength & Medical Readiness', 'Written Exam, Law & Tactical Reasoning', 'Board/SSB Interview & Academy Induction'],
    focusAreas: ['Check age, height, vision, and physical test norms', 'Follow structured running, stamina, and physical drills', 'Prepare written exams, reasoning, and law/security fundamentals', 'Practice situational judgment, SSB/interview boards, and document readiness'],
  },
  'teaching-education': {
    phaseTitles: ['Qualification & Eligibility Mapping', 'Subject Depth & Curriculum Mastery', 'Pedagogy, Lesson Plans & EdTech Tools', 'Licensing Exams (TET/NET) & Demo Teaching'],
    focusAreas: ['Confirm teaching degree and licensing requirements', 'Master core subject concepts and common student misconceptions', 'Create interactive lesson plans, assessments, and recorded demos', 'Clear eligibility tests and excel in demo-class interviews'],
  },
  'banking-finance-accounting': {
    phaseTitles: ['Accounting, Banking & Financial Foundations', 'Quantitative Aptitude & Regulatory Rules', 'Financial Modeling, Auditing or Exam Drills', 'Practical Case Studies & Professional Licensing'],
    focusAreas: ['Learn balance sheets, banking products, and financial principles', 'Sharpen numerical accuracy, data interpretation, and tax/compliance basics', 'Practice real-world financial models, audits, or timed banking exams', 'Complete licensing/certification prep and build an interview portfolio'],
  },
  'it-software-development': {
    phaseTitles: ['Programming & CS Foundations', 'Core Stack, Frameworks & Databases', 'Real-World Deployed Projects', 'System Design, Testing & Technical Interviews'],
    focusAreas: ['Set up dev environment and master core programming logic', 'Build proficiency in domain frameworks, APIs, and databases', 'Ship 2–3 documented, deployed projects on GitHub', 'Practice technical problem solving, debugging, and mock interviews'],
  },
  'hardware-electronics-gadgets': {
    phaseTitles: ['Electronics & Hardware Architecture', 'Diagnostic Tools & Signal Testing', 'Hands-On Assembly, Soldering & Prototyping', 'Field Troubleshooting & Service/Lab Readiness'],
    focusAreas: ['Understand circuits, components, and hardware subsystems', 'Master multimeters, oscilloscopes, or network diagnostic tools', 'Build, repair, or prototype real hardware projects safely', 'Document repair/build logs and prepare for technical assessments'],
  },
  'content-creation-media': {
    phaseTitles: ['Niche, Audience & Editorial Voice', 'Scripting, Storyboarding & Pre-Production', 'Recording, Editing & Production Craft', 'Publishing, Analytics & Portfolio Growth'],
    focusAreas: ['Define your niche, audience persona, and creative format', 'Practice hooks, scripts, storyboards, or journalistic briefs', 'Master cameras, microphones, lighting, and editing software', 'Publish consistently, study audience retention, and build a showreel'],
  },
  'marketing-advertising-sales': {
    phaseTitles: ['Consumer Psychology & Market Fundamentals', 'Channel Execution (Ads, SEO, Copy or Outreach)', 'Live Campaigns, Funnels & Analytics', 'Portfolio Case Studies & Pitch Interviews'],
    focusAreas: ['Learn buyer personas, positioning, and persuasive messaging', 'Master core tools (Google/Meta Ads, CRM, SEO, or outreach scripts)', 'Run measurable test campaigns or mock sales discovery pipelines', 'Package ROI case studies and practice pitch/objection handling'],
  },
  'business-management-entrepreneurship': {
    phaseTitles: ['Business Strategy & Operations Foundations', 'Analytical Frameworks, Budgeting & Tools', 'Real Case Studies & Cross-Functional Execution', 'Leadership, Stakeholder Pitching & Career Launch'],
    focusAreas: ['Understand business models, unit economics, and team operations', 'Master spreadsheets, process mapping, or product roadmapping tools', 'Complete end-to-end business or product case studies', 'Practice executive communication, negotiation, and behavioral interviews'],
  },
  'hospitality-hotel-tourism': {
    phaseTitles: ['Hospitality Standards & Department Operations', 'Guest Experience & Communication Mastery', 'Operations Software, Safety & Budgeting', 'Practical Property Training & Industry Interviews'],
    focusAreas: ['Learn front-office, F&B, culinary, or travel operations', 'Practice warm service etiquette and calm complaint resolution', 'Master PMS/booking tools, food hygiene, and revenue/cost metrics', 'Complete practical internships/events and prepare for hospitality panels'],
  },
  'healthcare-medicine-life-sciences': {
    phaseTitles: ['Pre-Medical / Health Science Foundations', 'Clinical Knowledge, Safety & Patient Care', 'Supervised Clinical / Lab Practicum', 'Board Licensure & Hospital/Clinic Readiness'],
    focusAreas: ['Verify degree/entrance requirements and master anatomy/biology', 'Study clinical protocols, diagnostics, safety, and patient empathy', 'Complete supervised hospital, clinic, or laboratory rotations', 'Pass statutory board registration exams and prepare clinical CVs'],
  },
  'law-legal-services': {
    phaseTitles: ['Constitutional & Legal Foundations', 'Legal Research, Case Analysis & Drafting', 'Moot Courts, Internships & Compliance Practice', 'Bar Exam / Licensing & Legal Career Launch'],
    focusAreas: ['Understand core statutes, legal reasoning, and court structure', 'Practice reading case law and drafting contracts or legal briefs', 'Gain practical experience via legal internships, moots, or compliance audits', 'Pass Bar/licensing exams and build a writing/drafting portfolio'],
  },
  'architecture-design-construction': {
    phaseTitles: ['Design Principles, Drafting & Spatial Foundations', 'CAD / BIM / Digital Design Tool Mastery', 'Studio Projects, Codes & Site Execution', 'Portfolio / Licensure & Studio Interviews'],
    focusAreas: ['Master spatial layout, aesthetics, and structural/usability fundamentals', 'Build fluency in AutoCAD, Revit, Figma, or structural analysis tools', 'Complete end-to-end design case studies or site-supervision logs', 'Curate a crisp visual portfolio and complete registration requirements'],
  },
  'mechanical-electrical-manufacturing': {
    phaseTitles: ['Engineering Mechanics, Circuits & Safety Codes', 'CAD, PLC, or Industrial Tool Proficiency', 'Workshop Prototyping, Testing & Quality Control', 'Industrial Apprenticeships & Technical Interviews'],
    focusAreas: ['Master core physics, thermodynamics, or electrical safety standards', 'Learn SolidWorks, PLC programming, or diagnostic instrumentation', 'Build and test physical prototypes or troubleshoot plant equipment', 'Complete safety licensing/internships and prepare technical interviews'],
  },
  'agriculture-environment-animal-care': {
    phaseTitles: ['Biological, Soil & Ecological Foundations', 'Field Sampling, Lab Methods & AgriTech/GIS', 'Practical Farm, Clinic or Conservation Trials', 'Regulatory Certification & Field Career Launch'],
    focusAreas: ['Study soil/crop science, animal anatomy, or ecosystem dynamics', 'Master field testing kits, GIS mapping, or diagnostic tools', 'Gain hands-on experience on farms, vet clinics, or ESG audits', 'Complete statutory licensing/PSC prep and field project reports'],
  },
  'transportation-aviation-logistics': {
    phaseTitles: ['Aviation / Supply Chain Foundations & Eligibility', 'Navigation, Radar, or ERP/WMS Systems', 'Simulator Hours, Route Optimization & Safety Drills', 'Licensing Exams (CPL/ATC) & Operations Launch'],
    focusAreas: ['Verify medical/academic eligibility and core transport principles', 'Master meteorology/navigation or ERP, freight & customs workflows', 'Complete simulator/flight hours or real warehouse optimization projects', 'Pass aviation authority licenses or supply-chain interviews'],
  },
  'sports-fitness-wellness': {
    phaseTitles: ['Anatomy, Physiology & Wellness Foundations', 'Program Design, Form & Nutrition Coaching', 'Supervised Coaching Hours & Client Tracking', 'Accredited Certification & Practice Launch'],
    focusAreas: ['Master musculoskeletal anatomy, energy systems, and safety', 'Design progressive training, tactical, or nutrition plans', 'Log practical coaching hours and track real client/athlete progress', 'Earn accredited certification + CPR/AED and launch coaching services'],
  },
  'fashion-beauty-personal-services': {
    phaseTitles: ['Color Theory, Textiles & Aesthetic Foundations', 'Technical Craft (Pattern, Makeup, Styling Tools)', 'Lookbooks, Photoshoots & Client Trials', 'Portfolio Brand Building & Career/Studio Launch'],
    focusAreas: ['Study proportion, color theory, skin/fabric science, and trends', 'Practice sewing/draping, Adobe Illustrator, or sanitary makeup/hair craft', 'Produce real lookbooks, bridal/editorial trials, or styled shoots', 'Build a visual portfolio on social/Behance and launch freelance or studio work'],
  },
  'science-research-mathematics': {
    phaseTitles: ['Mathematical, Statistical & Scientific Foundations', 'Research Methods, Lab Gear & Computing (Python/R)', 'Original Experiments, Models & Paper Writing', 'Peer Review, Exams (Actuarial/PhD) & R&D Launch'],
    focusAreas: ['Deepen quantitative theory, probability, or core lab science', 'Master experimental design, lab instruments, or statistical computing', 'Run independent research experiments or actuarial/data models', 'Publish findings or pass qualifying exams and prepare R&D interviews'],
  },
  'freelancing-independent-careers': {
    phaseTitles: ['High-Value Skill & Service Packaging', 'Portfolio Proof & Niche Positioning', 'Client Outreach, Proposals & Delivery Systems', 'Retainers, Pricing Growth & Independent Ops'],
    focusAreas: ['Package a specific, valuable skill into a clear client offer', 'Build 3 compelling proof-of-work case studies or live demos', 'Write tailored proposals, run discovery calls, and deliver cleanly', 'Set up contracts, invoicing, taxes, and recurring client retainers'],
  },
};

export function buildDomainRoadmap(career: Career): Roadmap {
  const roleBlueprint = ROLE_BLUEPRINTS[career.id];
  if (roleBlueprint) {
      const topSkills = career.skills.slice(0, 4).map((s) => s.name);
      const topTools = career.tools.slice(0, 4);
      const phases: RoadmapPhase[] = roleBlueprint.phases.map((p, pIdx) => {
        const phaseNum = pIdx + 1;
        const tasks: Task[] = p.tasks.map((t, tIdx) => ({
          id: `${career.id}-p${phaseNum}-t${tIdx + 1}`,
          title: t.title,
          description: t.description,
          careerId: career.id,
          phase: phaseNum,
          module: t.module,
          week: t.week,
          estimatedMinutes: t.estimatedMinutes,
          difficulty: t.difficulty,
          objective: t.objective,
          topics: [t.module, ...topSkills.slice(pIdx, pIdx + 2)].filter(Boolean),
          requiredTools: topTools.slice(0, 3),
          practicalActivity: t.instructions[t.instructions.length - 1] ?? t.deliverable,
          instructions: t.instructions,
          prerequisites: tIdx > 0 ? [`${career.id}-p${phaseNum}-t${tIdx}`] : pIdx > 0 ? [`${career.id}-p${phaseNum - 1}-t1`] : [],
          resources: t.resources && t.resources.length > 0
            ? t.resources
            : [
                r(`${career.title} Open Study Guide`, career.eligibilitySources?.[0]?.url ?? 'https://www.khanacademy.org', 'docs', true),
                r(`${t.module} Structured Course`, 'https://www.coursera.org', 'course', false),
              ],
          deliverable: t.deliverable,
          completionCriteria: t.completionCriteria,
          xpReward: t.xpReward,
          hasQuiz: phaseNum === 2 && tIdx === 0,
          quizQuestions: phaseNum === 2 && tIdx === 0 ? [
            {
              id: `${career.id}-q1`,
              question: `Which of these is a core responsibility in ${career.title}?`,
              options: [
                career.responsibilities[0] ?? `Core ${t.module} practice`,
                'Skipping planning and safety checks to rush output',
                'Ignoring documented procedures and quality standards',
              ],
              correctIndex: 0,
              explanation: `${career.responsibilities[0] ?? 'Structured practice'} is fundamental to performing safely and reliably as a ${career.title}.`,
            },
            {
              id: `${career.id}-q2`,
              question: `Which foundational skill is essential during Phase 2 (${p.title})?`,
              options: [
                'Guessing answers without practicing exercises',
                topSkills[0] ?? t.module,
                'Avoiding feedback from mock drills',
              ],
              correctIndex: 1,
              explanation: `${topSkills[0] ?? t.module} forms a core pillar of readiness for ${career.title}.`,
            },
          ] : undefined,
        }));
        return {
          id: `${career.id}-p${phaseNum}`,
          phase: phaseNum,
          title: p.title,
          description: p.description,
          duration: p.duration,
          modules: [...new Set(tasks.map((tk) => tk.module))],
          projectTitle: phaseNum === roleBlueprint.phases.length - 1 ? career.portfolioProjects[0] : p.milestoneTitle,
          milestoneTitle: p.milestoneTitle,
          milestoneDescription: p.milestoneDescription,
          tasks,
        };
      });

      const totalTasks = phases.reduce((acc, ph) => acc + ph.tasks.length, 0);
      return {
        careerId: career.id,
        careerTitle: career.title,
        totalWeeks: roleBlueprint.totalWeeks,
        totalTasks,
        phases,
      };
  }

  // Build customized domain-specific roadmap tailored to this exact career
  const bp = DOMAIN_BLUEPRINTS[career.domainId] ?? DOMAIN_BLUEPRINTS['business-management-entrepreneurship'];
  const topSkills = career.skills.slice(0, 4).map((s) => s.name);
  const topTools = career.tools.slice(0, 4);
  const eligNote = career.eligibilityRequirements[0] ?? 'Confirm required qualifications and entry criteria';
  const sampleProject = career.portfolioProjects[0] ?? `Practical ${career.title} project`;
  const sourceUrl = career.eligibilitySources?.[0]?.url ?? 'https://www.ncs.gov.in';

  const phases: RoadmapPhase[] = [
    {
      id: `${career.id}-p1`,
      phase: 1,
      title: bp.phaseTitles[0],
      description: `${bp.focusAreas[0]} for ${career.title}.`,
      duration: '4–6 weeks',
      modules: ['Orientation & Eligibility', 'Tools & Environment'],
      milestoneTitle: `${career.title} Foundations Set`,
      milestoneDescription: 'Eligibility, environment, and core concepts verified',
      tasks: [
        {
          id: `${career.id}-p1-t1`,
          title: `Understand ${career.title} role & eligibility`,
          description: `Review day-to-day responsibilities, educational pathways, and recruitment requirements for ${career.title}.`,
          careerId: career.id, phase: 1, module: 'Orientation & Eligibility', week: 1, estimatedMinutes: 90, difficulty: 'beginner',
          objective: `Verify eligibility (${eligNote}) and map your timeline.`,
          topics: ['Daily responsibilities', 'Education pathways', 'Recruitment eligibility'],
          requiredTools: ['Notebook / Spreadsheet', ...topTools.slice(0, 1)],
          practicalActivity: `Compare 5 real ${career.title} openings or official board notices and extract required qualifications.`,
          instructions: [
            `Review core responsibilities: ${career.responsibilities.slice(0, 2).join('; ')}`,
            `Check eligibility & recruitment criteria: ${career.eligibilityRequirements.join('; ')}`,
            `Identify your starting gaps across: ${topSkills.join(', ')}`,
            'Create a weekly study/practice schedule matching your available hours',
          ],
          prerequisites: [],
          resources: [
            r(`${career.eligibilitySources?.[0]?.label ?? 'Official Career Portal'}`, sourceUrl, 'docs', true),
            r(`${career.title} Overview & Pathways`, 'https://www.bls.gov/ooh/', 'article', true),
          ],
          deliverable: `Personal ${career.title} readiness & eligibility checklist`,
          completionCriteria: ['Eligibility verified', 'Weekly study schedule created'],
          xpReward: 100, hasQuiz: false,
        },
        {
          id: `${career.id}-p1-t2`,
          title: `Set up core tools (${topTools.slice(0, 2).join(' & ') || career.category})`,
          description: `Prepare the workspace, equipment, or software tools used by ${career.title}s.`,
          careerId: career.id, phase: 1, module: 'Tools & Environment', week: 2, estimatedMinutes: 90, difficulty: 'beginner',
          objective: `Get hands-on familiarity with ${topTools.join(', ')}.`,
          topics: topTools.length > 0 ? topTools : [career.category],
          requiredTools: topTools.slice(0, 3),
          practicalActivity: `Install or inspect free/starter access to ${topTools.slice(0, 2).join(' and ')} and complete a 20-minute walkthrough.`,
          instructions: [
            `Explore key tools used in this role: ${topTools.join(', ')}`,
            'Set up free/student access or starter equipment where applicable',
            'Bookmark 3–5 trusted domain communities or official boards',
          ],
          prerequisites: [`${career.id}-p1-t1`],
          resources: [r(`${topTools[0] ?? career.title} Starter Guide`, 'https://www.khanacademy.org', 'video', true)],
          deliverable: 'Configured tools checklist & resource bookmarks',
          completionCriteria: ['Starter tools ready', 'Trusted study sources bookmarked'],
          xpReward: 75, hasQuiz: false,
        },
      ],
    },
    {
      id: `${career.id}-p2`,
      phase: 2,
      title: bp.phaseTitles[1],
      description: `${bp.focusAreas[1]} (${topSkills.slice(0, 2).join(' & ')}).`,
      duration: '8–10 weeks',
      modules: [topSkills[0] ?? 'Core Fundamentals', topSkills[1] ?? 'Domain Practice'],
      milestoneTitle: 'Core Competency Built',
      milestoneDescription: `Foundational mastery of ${topSkills[0] ?? career.title}`,
      tasks: [
        {
          id: `${career.id}-p2-t1`,
          title: `Master ${topSkills[0] ?? 'core fundamentals'}`,
          description: `Build structured knowledge and hands-on practice in ${topSkills[0] ?? career.title} and ${topSkills[1] ?? 'key methods'}.`,
          careerId: career.id, phase: 2, module: topSkills[0] ?? 'Core Skills', week: 5, estimatedMinutes: 240, difficulty: 'intermediate',
          objective: `Demonstrate solid working competence in ${topSkills.slice(0, 2).join(' and ')}.`,
          topics: topSkills.slice(0, 3),
          requiredTools: topTools.slice(0, 3),
          practicalActivity: `Complete 3 practical exercises applying ${topSkills[0] ?? career.title} without referring to notes.`,
          instructions: [
            `Study structured lessons covering ${topSkills.slice(0, 3).join(', ')}`,
            'Take structured summary notes and practice real exercises daily',
            'Complete a self-test or mini-assignment without looking at solutions',
          ],
          prerequisites: [`${career.id}-p1-t2`],
          resources: [
            r('Khan Academy / Open Textbooks', 'https://www.khanacademy.org', 'course', true),
            r('Structured Online Courses (Optional Paid Certs)', 'https://www.coursera.org', 'course', false),
          ],
          deliverable: `Study notes and completed exercises for ${topSkills[0] ?? 'core module'}`,
          completionCriteria: ['Core concepts summarized', 'Practice exercises completed', 'Module quiz passed'],
          xpReward: 250,
          hasQuiz: true,
          quizQuestions: [
            {
              id: `${career.id}-q1`,
              question: `Which skill is ranked among the core requirements for ${career.title}?`,
              options: [
                topSkills[0] ?? career.title,
                'Skipping foundational concepts',
                'Working without verifying requirements',
              ],
              correctIndex: 0,
              explanation: `${topSkills[0] ?? career.title} is a core required capability for practicing effectively in this role.`,
            },
            {
              id: `${career.id}-q2`,
              question: `What should you remember about formal eligibility for ${career.title}?`,
              options: [
                'Interest scores automatically waive licenses and exams',
                eligNote,
                'Preparation timelines never vary by region',
              ],
              correctIndex: 1,
              explanation: `Career interest suitability is separate from formal recruitment criteria: ${eligNote}.`,
            },
          ],
        },
      ],
    },
    {
      id: `${career.id}-p3`,
      phase: 3,
      title: bp.phaseTitles[2],
      description: `${bp.focusAreas[2]} — apply skills to real ${career.title} work.`,
      duration: '8–10 weeks',
      modules: ['Practical Application', 'Portfolio Project'],
      projectTitle: sampleProject,
      milestoneTitle: 'Practical Proof Complete',
      milestoneDescription: sampleProject,
      tasks: [
        {
          id: `${career.id}-p3-t1`,
          title: `Complete practical milestone: ${sampleProject}`,
          description: `Apply your ${career.title} skills to produce tangible proof of competence.`,
          careerId: career.id, phase: 3, module: 'Practical Application', week: 14, estimatedMinutes: 300, difficulty: 'intermediate',
          objective: `Finish and document "${sampleProject}".`,
          topics: [sampleProject, ...career.dailyTasks.slice(0, 2)],
          requiredTools: topTools.length > 0 ? topTools : [career.category],
          practicalActivity: `Build or execute "${sampleProject}" from start to finish and write a concise summary of results.`,
          instructions: [
            `Define clear scope for "${sampleProject}"`,
            `Use role tools (${topTools.slice(0, 3).join(', ')}) to execute it step-by-step`,
            'Review quality against real-world industry/exam standards',
            'Document outcomes, lessons learned, and evidence in your portfolio',
          ],
          prerequisites: [`${career.id}-p2-t1`],
          resources: [r(`${career.title} Practical Project Guide`, sourceUrl, 'practice', true)],
          deliverable: `Completed and documented "${sampleProject}"`,
          completionCriteria: ['Deliverable completed end-to-end', 'Outcome documented'],
          xpReward: 350, hasQuiz: false,
        },
      ],
    },
    {
      id: `${career.id}-p4`,
      phase: 4,
      title: bp.phaseTitles[3],
      description: `${bp.focusAreas[3]} — transition into ${career.careerProgression[0] ?? career.title}.`,
      duration: '4–6 weeks',
      modules: ['Selection & Interview Readiness'],
      milestoneTitle: `${career.title} Career Ready`,
      milestoneDescription: 'Tailored resume, interview prep & applications ready',
      tasks: [
        {
          id: `${career.id}-p4-t1`,
          title: `Prepare for ${career.title} interviews, exams & progression`,
          description: `Tailor your resume/application and practice role-specific scenarios: ${career.interviewTopics.slice(0, 3).join(', ')}.`,
          careerId: career.id, phase: 4, module: 'Career Launch', week: 22, estimatedMinutes: 180, difficulty: 'intermediate',
          objective: `Be fully prepared for ${career.title} selection processes.`,
          topics: career.interviewTopics.slice(0, 3),
          requiredTools: ['Resume Builder', 'Interview Prep Question Bank'],
          practicalActivity: `Complete 5 practice questions in Interview Prep and draft your tailored ${career.title} resume.`,
          instructions: [
            `Prepare answers/practice for: ${career.interviewTopics.join(', ')}`,
            `Tailor your resume in Resume Builder highlighting ${topSkills.slice(0, 3).join(', ')}`,
            `Verify final recruitment/licensing steps: ${eligNote}`,
            'Apply to 5+ real openings, fellowships, or exam cycles',
          ],
          prerequisites: [`${career.id}-p3-t1`],
          resources: [r('Official Recruitment & Career Portal', sourceUrl, 'docs', true)],
          deliverable: `Tailored ${career.title} resume + interview/exam prep notes`,
          completionCriteria: ['Resume tailored', 'Key topics practiced', 'Applications started'],
          xpReward: 250, hasQuiz: false,
        },
      ],
    },
  ];

  const totalTasks = phases.reduce((acc, ph) => acc + ph.tasks.length, 0);
  return {
    careerId: career.id,
    careerTitle: career.title,
    totalWeeks: 28,
    totalTasks,
    phases,
  };
}
