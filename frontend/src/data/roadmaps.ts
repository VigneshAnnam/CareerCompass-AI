import type { Roadmap, Task, TaskResource, RoadmapConfig, Career } from '../types';
import { CAREERS } from './careers';
import { buildDomainRoadmap } from './domainRoadmaps';

function res(title: string, url: string, type: TaskResource['type'], free = true): TaskResource {
  return { title, url, type, free };
}

// ── Software Developer Roadmap ─────────────────────────────────────────────────
const softwareDevRoadmap: Roadmap = {
  careerId: 'software-developer',
  careerTitle: 'Software Developer',
  totalWeeks: 52,
  totalTasks: 40,
  phases: [
    {
      id: 'sd-p1', phase: 1, title: 'Programming Foundations',
      description: 'Learn a programming language from scratch and understand core concepts.',
      duration: '6 weeks', milestoneTitle: 'First Program', milestoneDescription: 'Build a working console application',
      tasks: [
        { id: 'sd-t1', title: 'Set up your development environment', description: 'Install VS Code, Python, and Git on your computer.', careerId: 'software-developer', phase: 1, module: 'Setup', week: 1, estimatedMinutes: 60, difficulty: 'beginner', objective: 'Have a working development environment ready.', instructions: ['Download and install VS Code from code.visualstudio.com', 'Install Python 3.x from python.org', 'Install Git from git-scm.com', 'Open VS Code and install the Python extension', 'Open a terminal in VS Code and type python --version to verify'], prerequisites: [], resources: [res('VS Code Setup Guide', 'https://code.visualstudio.com/docs/setup/setup-overview', 'docs'), res('Python Official Download', 'https://python.org/downloads', 'docs')], deliverable: 'Screenshot showing python --version and git --version working in terminal', completionCriteria: ['Python 3 installed', 'VS Code installed', 'Git installed'], xpReward: 50, hasQuiz: false },
        { id: 'sd-t2', title: 'Learn Python variables and data types', description: 'Understand how Python stores information using variables and different data types.', careerId: 'software-developer', phase: 1, module: 'Python Basics', week: 1, estimatedMinutes: 90, difficulty: 'beginner', objective: 'Create and use variables of different data types in Python.', instructions: ['Learn what a variable is and how to create one', 'Practice with integers: age = 25', 'Practice with strings: name = "Alice"', 'Practice with floats: price = 9.99', 'Practice with booleans: is_active = True', 'Use the type() function to check each variable type', 'Build a mini program: store a student name, age, GPA, and print them all'], prerequisites: ['sd-t1'], resources: [res('Python Tutorial — W3Schools', 'https://www.w3schools.com/python/', 'article'), res('Python for Everybody (free course)', 'https://www.py4e.com/', 'course')], deliverable: 'A Python file with 5+ variables of different types and a print statement for each', completionCriteria: ['All 4 data types demonstrated', 'type() used correctly', 'Program runs without errors'], xpReward: 75, hasQuiz: true, quizQuestions: [{ id: 'q1', question: 'What data type is the value 3.14?', options: ['int', 'float', 'str', 'bool'], correctIndex: 1, explanation: '3.14 has a decimal point, making it a float (floating-point number).' }, { id: 'q2', question: 'Which function checks the type of a variable?', options: ['check()', 'type()', 'typeof()', 'dtype()'], correctIndex: 1, explanation: 'type() is the built-in Python function for checking a variable\'s data type.' }] },
        { id: 'sd-t3', title: 'Conditionals and loops', description: 'Control your program\'s flow using if/else statements and for/while loops.', careerId: 'software-developer', phase: 1, module: 'Python Basics', week: 2, estimatedMinutes: 120, difficulty: 'beginner', objective: 'Write programs that make decisions and repeat actions.', instructions: ['Write an if/elif/else block to categorize a temperature as hot, warm, or cold', 'Use a for loop to print numbers 1–10', 'Use a while loop to count down from 10 to 1', 'Build a simple number guessing game using a while loop', 'Add input() to make the game interactive'], prerequisites: ['sd-t2'], resources: [res('Python Control Flow — Real Python', 'https://realpython.com/python-conditional-statements/', 'article')], deliverable: 'Number guessing game that keeps asking until correct answer', completionCriteria: ['if/elif/else used correctly', 'Loop terminates correctly', 'Input works'], xpReward: 100, hasQuiz: false },
        { id: 'sd-t4', title: 'Functions and code organization', description: 'Learn to write reusable functions and organize your code.', careerId: 'software-developer', phase: 1, module: 'Python Basics', week: 2, estimatedMinutes: 90, difficulty: 'beginner', objective: 'Write and call functions with parameters and return values.', instructions: ['Define a function that takes two numbers and returns their sum', 'Write a function to check if a number is even or odd', 'Create a function that returns a greeting for any name', 'Build a simple calculator using 4 functions (add, subtract, multiply, divide)', 'Handle division by zero with an if check'], prerequisites: ['sd-t3'], resources: [res('Python Functions — W3Schools', 'https://www.w3schools.com/python/python_functions.asp', 'article')], deliverable: 'Calculator program with 4 functions and a menu to choose operation', completionCriteria: ['Functions use parameters', 'Return values used correctly', 'No division by zero crash'], xpReward: 100, hasQuiz: false },
      ],
    },
    {
      id: 'sd-p2', phase: 2, title: 'Data Structures & Problem Solving',
      description: 'Learn lists, dictionaries, and how to solve algorithmic problems.',
      duration: '6 weeks', milestoneTitle: 'Data Structures Proficiency', milestoneDescription: 'Solve 10 coding challenges',
      tasks: [
        { id: 'sd-t5', title: 'Lists and list operations', description: 'Master Python lists — the most important data structure for beginners.', careerId: 'software-developer', phase: 2, module: 'Data Structures', week: 7, estimatedMinutes: 90, difficulty: 'beginner', objective: 'Create, modify, and iterate over Python lists.', instructions: ['Create a list of 5 student names', 'Add a name using append()', 'Remove a name using remove()', 'Sort the list alphabetically', 'Loop through and print each name with its index', 'Write a function that returns the longest name in a list'], prerequisites: ['sd-t4'], resources: [res('Python Lists — W3Schools', 'https://www.w3schools.com/python/python_lists.asp', 'article')], deliverable: 'Program that manages a student list with add/remove/display', completionCriteria: ['All list operations demonstrated', 'Loop with enumerate used'], xpReward: 100, hasQuiz: false },
        { id: 'sd-t6', title: 'Dictionaries and data modeling', description: 'Use dictionaries to store structured data like records.', careerId: 'software-developer', phase: 2, module: 'Data Structures', week: 7, estimatedMinutes: 90, difficulty: 'beginner', objective: 'Store and retrieve structured data using Python dictionaries.', instructions: ['Create a dictionary for a student with name, age, grades', 'Access values using keys', 'Update a value', 'Loop through keys and values', 'Create a list of student dictionaries', 'Write a function to find the student with the highest GPA'], prerequisites: ['sd-t5'], resources: [res('Python Dictionaries — Real Python', 'https://realpython.com/python-dicts/', 'article')], deliverable: 'Student records manager using a list of dictionaries', completionCriteria: ['Dictionary access correct', 'Loop through items works', 'Function returns correct result'], xpReward: 100, hasQuiz: false },
        { id: 'sd-t7', title: 'Git basics — version control', description: 'Learn Git to track your code changes and back up your work.', careerId: 'software-developer', phase: 2, module: 'Git', week: 8, estimatedMinutes: 90, difficulty: 'beginner', objective: 'Create a Git repository, commit code, and push to GitHub.', instructions: ['Create a free GitHub account at github.com', 'Create a new repository on GitHub', 'Clone it locally using git clone', 'Add a Python file to the folder', 'Run git add, git commit -m "first commit", git push', 'Make a change, commit again, and verify on GitHub'], prerequisites: ['sd-t4'], resources: [res('Git Handbook', 'https://guides.github.com/introduction/git-handbook/', 'docs'), res('GitHub Getting Started', 'https://docs.github.com/en/get-started', 'docs')], deliverable: 'GitHub repository with at least 2 commits visible', completionCriteria: ['Repository created', 'Two commits pushed', 'Code visible on GitHub'], xpReward: 150, hasQuiz: false },
      ],
    },
    {
      id: 'sd-p3', phase: 3, title: 'Web Development Basics',
      description: 'Build web pages with HTML, CSS, and JavaScript.',
      duration: '8 weeks', milestoneTitle: 'First Website Live', milestoneDescription: 'Deploy a personal website',
      tasks: [
        { id: 'sd-t8', title: 'HTML fundamentals', description: 'Build web page structure using HTML elements.', careerId: 'software-developer', phase: 3, module: 'HTML', week: 13, estimatedMinutes: 120, difficulty: 'beginner', objective: 'Build a structured HTML page with proper semantic elements.', instructions: ['Create an HTML file with the basic doctype structure', 'Add a header, navigation, main content section, and footer', 'Use h1–h3 for headings', 'Add a paragraph, an image, and a link', 'Create an ordered list and an unordered list', 'Add a table with 3 columns and 4 rows', 'Open in browser and check output'], prerequisites: ['sd-t7'], resources: [res('HTML Tutorial — MDN', 'https://developer.mozilla.org/en-US/docs/Learn/HTML', 'docs'), res('freeCodeCamp HTML Course', 'https://www.freecodecamp.org/learn/2022/responsive-web-design/', 'course', true)], deliverable: 'An HTML page about yourself with all required elements', completionCriteria: ['Valid HTML structure', 'All elements render correctly in browser'], xpReward: 100, hasQuiz: false },
        { id: 'sd-t9', title: 'CSS styling and layouts', description: 'Style your HTML pages with CSS including Flexbox layout.', careerId: 'software-developer', phase: 3, module: 'CSS', week: 14, estimatedMinutes: 150, difficulty: 'beginner', objective: 'Style a webpage with CSS and create a Flexbox layout.', instructions: ['Link a CSS file to your HTML page', 'Set font family, size, and colors', 'Add padding and margin', 'Create a Flexbox navigation bar', 'Build a card grid using Flexbox', 'Make the layout responsive using a media query at 768px'], prerequisites: ['sd-t8'], resources: [res('CSS Flexbox — CSS-Tricks', 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/', 'article'), res('freeCodeCamp CSS Course', 'https://www.freecodecamp.org/learn/2022/responsive-web-design/', 'course', true)], deliverable: 'Styled personal page with Flexbox layout and mobile responsiveness', completionCriteria: ['CSS file linked', 'Flexbox used correctly', 'Mobile layout works'], xpReward: 125, hasQuiz: false },
      ],
    },
    {
      id: 'sd-p4', phase: 4, title: 'JavaScript & Frontend Development',
      description: 'Add interactivity with JavaScript and learn React.', duration: '10 weeks',
      milestoneTitle: 'Interactive Web App', milestoneDescription: 'Build a working frontend application',
      tasks: [
        { id: 'sd-t10', title: 'JavaScript fundamentals', description: 'Learn JavaScript basics for making web pages interactive.', careerId: 'software-developer', phase: 4, module: 'JavaScript', week: 21, estimatedMinutes: 150, difficulty: 'beginner', objective: 'Write JavaScript that manipulates the DOM and handles events.', instructions: ['Add a script tag to your HTML', 'Select elements using document.querySelector', 'Change text content and styles with JavaScript', 'Add a button click event listener', 'Create a counter that increments on click', 'Build a color-changing button that cycles through 3 colors'], prerequisites: ['sd-t9'], resources: [res('JavaScript.info — The Modern Tutorial', 'https://javascript.info/', 'docs'), res('freeCodeCamp JS Algorithms', 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', 'course', true)], deliverable: 'Interactive webpage with at least 2 working JavaScript features', completionCriteria: ['DOM manipulation works', 'Event listener responds correctly', 'No console errors'], xpReward: 150, hasQuiz: true, quizQuestions: [{ id: 'jsq1', question: 'What does document.querySelector("#myId") return?', options: ['All elements with that ID', 'The first element matching the selector', 'A list of all matching elements', 'An error'], correctIndex: 1, explanation: 'querySelector returns the first element that matches the CSS selector.' }] },
      ],
    },
    {
      id: 'sd-p5', phase: 5, title: 'Projects & Portfolio',
      description: 'Build real projects for your portfolio.', duration: '8 weeks',
      milestoneTitle: 'Portfolio Ready', milestoneDescription: 'Three projects on GitHub',
      tasks: [
        { id: 'sd-t11', title: 'Build a personal portfolio website', description: 'Create a professional portfolio site and deploy it online for free.', careerId: 'software-developer', phase: 5, module: 'Portfolio', week: 36, estimatedMinutes: 300, difficulty: 'intermediate', objective: 'Deploy a live personal portfolio website.', instructions: ['Plan your portfolio sections: hero, about, projects, skills, contact', 'Build the HTML structure', 'Style with CSS — use a consistent color palette', 'Add smooth scroll and a mobile menu with JavaScript', 'Create a projects section with 2–3 placeholder projects', 'Deploy to GitHub Pages (free)', 'Share your URL'], prerequisites: ['sd-t10'], resources: [res('GitHub Pages Docs', 'https://pages.github.com/', 'docs'), res('Netlify — Free Hosting', 'https://netlify.com', 'docs')], deliverable: 'Live portfolio URL with 3+ sections', completionCriteria: ['Site is publicly accessible', 'Mobile layout works', 'Projects section exists'], xpReward: 300, hasQuiz: false },
      ],
    },
  ],
};

// ── Data Analyst Roadmap ───────────────────────────────────────────────────────
const dataAnalystRoadmap: Roadmap = {
  careerId: 'data-analyst',
  careerTitle: 'Data Analyst',
  totalWeeks: 40,
  totalTasks: 32,
  phases: [
    {
      id: 'da-p1', phase: 1, title: 'Excel & Spreadsheet Mastery',
      description: 'Build a solid foundation in Excel for data analysis.',
      duration: '3 weeks', milestoneTitle: 'Excel Proficient', milestoneDescription: 'Create a data analysis report in Excel',
      tasks: [
        { id: 'da-t1', title: 'Excel formulas and functions', description: 'Master essential Excel functions for data analysis.', careerId: 'data-analyst', phase: 1, module: 'Excel', week: 1, estimatedMinutes: 120, difficulty: 'beginner', objective: 'Use SUM, AVERAGE, COUNT, IF, VLOOKUP in a real dataset.', instructions: ['Download a sample sales dataset (search for "sample sales data CSV")', 'Open in Excel or Google Sheets', 'Calculate total sales using SUM', 'Find average order value using AVERAGE', 'Count orders above $100 using COUNTIF', 'Use IF to label orders as High/Low value', 'Use VLOOKUP to match products to their categories'], prerequisites: [], resources: [res('Excel Functions — Microsoft Support', 'https://support.microsoft.com/en-us/excel', 'docs'), res('Excel Tutorial — W3Schools', 'https://www.w3schools.com/excel/', 'article')], deliverable: 'Excel file with 5 formulas applied to a real dataset', completionCriteria: ['All 5 functions work correctly', 'Results are accurate'], xpReward: 100, hasQuiz: false },
      ],
    },
    {
      id: 'da-p2', phase: 2, title: 'SQL for Data Analysis',
      description: 'Query databases to extract insights from data.',
      duration: '5 weeks', milestoneTitle: 'SQL Analyst', milestoneDescription: 'Write 10 real analytical queries',
      tasks: [
        { id: 'da-t2', title: 'SQL SELECT and filtering', description: 'Write basic SQL queries to retrieve and filter data.', careerId: 'data-analyst', phase: 2, module: 'SQL', week: 4, estimatedMinutes: 120, difficulty: 'beginner', objective: 'Write SELECT queries with WHERE, ORDER BY, and LIMIT.', instructions: ['Use SQLiteOnline.com (free, no install needed)', 'Create a simple "employees" table with 10 records', 'Write a SELECT * query to retrieve all records', 'Filter employees with salary > 50000 using WHERE', 'Sort by salary descending using ORDER BY', 'Limit results to 5 rows using LIMIT', 'Filter by department using WHERE with a string'], prerequisites: ['da-t1'], resources: [res('SQL Tutorial — W3Schools', 'https://www.w3schools.com/sql/', 'article'), res('SQLiteOnline Practice', 'https://sqliteonline.com/', 'practice', true)], deliverable: 'SQL file with 6 queries, each with correct results', completionCriteria: ['All queries run without error', 'Results are correct'], xpReward: 125, hasQuiz: true, quizQuestions: [{ id: 'sqlq1', question: 'Which SQL clause filters rows based on a condition?', options: ['ORDER BY', 'GROUP BY', 'WHERE', 'HAVING'], correctIndex: 2, explanation: 'WHERE filters rows before aggregation. HAVING filters after GROUP BY.' }] },
        { id: 'da-t3', title: 'SQL aggregation and GROUP BY', description: 'Calculate summaries and groups from data.', careerId: 'data-analyst', phase: 2, module: 'SQL', week: 5, estimatedMinutes: 120, difficulty: 'beginner', objective: 'Use GROUP BY with COUNT, SUM, AVG to summarize data.', instructions: ['Using your employees table, count employees per department', 'Calculate average salary per department', 'Find the highest salary in each department using MAX', 'Filter groups with HAVING to show only departments with 3+ employees', 'Join employees with a departments table'], prerequisites: ['da-t2'], resources: [res('SQL GROUP BY — W3Schools', 'https://www.w3schools.com/sql/sql_groupby.asp', 'article')], deliverable: 'SQL file with 5 aggregation queries', completionCriteria: ['GROUP BY used correctly', 'HAVING clause works'], xpReward: 125, hasQuiz: false },
      ],
    },
    {
      id: 'da-p3', phase: 3, title: 'Python for Data Analysis',
      description: 'Use pandas and matplotlib to analyze and visualize data.',
      duration: '8 weeks', milestoneTitle: 'Python Data Analyst', milestoneDescription: 'Complete an end-to-end analysis in Python',
      tasks: [
        { id: 'da-t4', title: 'Introduction to pandas', description: 'Load and explore datasets using the pandas library.', careerId: 'data-analyst', phase: 3, module: 'Python/pandas', week: 9, estimatedMinutes: 150, difficulty: 'intermediate', objective: 'Load a CSV file, explore its structure, and calculate basic statistics.', instructions: ['Install pandas: pip install pandas', 'Download the Titanic dataset from Kaggle or seaborn', 'Load with pd.read_csv()', 'View first 5 rows with .head()', 'Check data types with .dtypes and shape with .shape', 'Get summary statistics with .describe()', 'Count missing values with .isnull().sum()'], prerequisites: ['da-t3'], resources: [res('pandas Documentation', 'https://pandas.pydata.org/docs/', 'docs'), res('Kaggle pandas Course (free)', 'https://www.kaggle.com/learn/pandas', 'course', true)], deliverable: 'Jupyter Notebook with dataset exploration and 5 insights', completionCriteria: ['CSV loaded correctly', 'All pandas operations work', 'At least 3 insights noted'], xpReward: 150, hasQuiz: false },
      ],
    },
    {
      id: 'da-p4', phase: 4, title: 'Data Visualization & Dashboards',
      description: 'Build charts and dashboards that communicate insights clearly.',
      duration: '6 weeks', milestoneTitle: 'Dashboard Designer', milestoneDescription: 'Build a complete interactive dashboard',
      tasks: [
        { id: 'da-t5', title: 'Build a Power BI dashboard', description: 'Create an interactive dashboard using Power BI Desktop.', careerId: 'data-analyst', phase: 4, module: 'Power BI', week: 20, estimatedMinutes: 180, difficulty: 'intermediate', objective: 'Build a 3-page interactive dashboard in Power BI.', instructions: ['Download Power BI Desktop (free from Microsoft)', 'Import a sample sales CSV dataset', 'Create a bar chart showing sales by category', 'Create a line chart showing monthly sales trend', 'Add a card showing total revenue', 'Add a slicer to filter by region', 'Publish or export the dashboard'], prerequisites: ['da-t4'], resources: [res('Power BI Documentation', 'https://docs.microsoft.com/power-bi/', 'docs'), res('Power BI YouTube Tutorial', 'https://www.youtube.com/results?search_query=power+bi+tutorial+beginners', 'video')], deliverable: 'Power BI .pbix file with 3 chart types and a slicer', completionCriteria: ['All charts show correct data', 'Slicer filters all visuals', 'Report is clean and readable'], xpReward: 200, hasQuiz: false },
      ],
    },
    {
      id: 'da-p5', phase: 5, title: 'Portfolio Projects',
      description: 'Build 2 end-to-end analysis projects for your portfolio.',
      duration: '8 weeks', milestoneTitle: 'Job Ready', milestoneDescription: 'Two analysis projects on GitHub',
      tasks: [
        { id: 'da-t6', title: 'End-to-end analysis project', description: 'Pick a real dataset, analyze it completely, and write a report.', careerId: 'data-analyst', phase: 5, module: 'Portfolio', week: 32, estimatedMinutes: 480, difficulty: 'intermediate', objective: 'Complete a full analysis project: question → data → insights → report.', instructions: ['Pick a dataset from Kaggle that interests you', 'Define 3 business questions you want to answer', 'Clean the data: handle missing values, fix types', 'Explore data with charts and statistics', 'Answer each business question with evidence', 'Write a summary report (Markdown or PDF)', 'Upload everything to GitHub with a good README'], prerequisites: ['da-t5'], resources: [res('Kaggle Datasets', 'https://www.kaggle.com/datasets', 'practice', true), res('How to Write a Data Analysis Report', 'https://towardsdatascience.com/', 'article')], deliverable: 'GitHub repository with notebook, report, and README', completionCriteria: ['3 business questions answered with data', 'Clean visualizations', 'Clear written insights'], xpReward: 400, hasQuiz: false },
      ],
    },
  ],
};

// Generic roadmap factory for other careers
function createGenericRoadmap(careerId: string, careerTitle: string): Roadmap {
  return {
    careerId,
    careerTitle,
    totalWeeks: 36,
    totalTasks: 20,
    phases: [
      {
        id: `${careerId}-p1`, phase: 1,
        title: 'Foundations',
        description: `Learn the fundamentals required for a ${careerTitle} career.`,
        duration: '6 weeks',
        milestoneTitle: 'Foundation Complete',
        milestoneDescription: 'Understand core concepts',
        tasks: [
          { id: `${careerId}-t1`, title: 'Research the career path', description: `Deeply understand what ${careerTitle}s do, the tools they use, and how to break in.`, careerId, phase: 1, module: 'Research', week: 1, estimatedMinutes: 120, difficulty: 'beginner', objective: 'Create a clear picture of the career and your learning path.', instructions: ['Read 3 articles about what a ' + careerTitle + ' does day-to-day', 'Find 5 job postings and list the most common required skills', 'Identify the top 3 skills to learn first', 'Set a realistic goal: job-ready in X months', 'Write down your plan in a document'], prerequisites: [], resources: [res('LinkedIn Job Search', 'https://linkedin.com/jobs', 'docs'), res('Glassdoor Career Insights', 'https://glassdoor.com', 'article')], deliverable: 'A written career plan document with skills to learn and timeline', completionCriteria: ['5 job postings reviewed', 'Top 3 skills identified', 'Timeline created'], xpReward: 100, hasQuiz: false },
          { id: `${careerId}-t2`, title: 'Set up learning environment', description: 'Install all tools and accounts needed for this career path.', careerId, phase: 1, module: 'Setup', week: 1, estimatedMinutes: 90, difficulty: 'beginner', objective: 'Have all tools ready and accounts created.', instructions: ['Create accounts on relevant platforms (GitHub, LinkedIn, etc.)', 'Install required tools and software for your chosen career', 'Join relevant online communities (Reddit, Discord, etc.)', 'Bookmark 5 high-quality learning resources'], prerequisites: [`${careerId}-t1`], resources: [], deliverable: 'List of installed tools and created accounts', completionCriteria: ['All essential tools installed', 'Accounts created'], xpReward: 75, hasQuiz: false },
        ],
      },
      {
        id: `${careerId}-p2`, phase: 2,
        title: 'Core Skills',
        description: 'Build the essential skills for this career.',
        duration: '10 weeks', milestoneTitle: 'Core Skills Acquired', milestoneDescription: 'Demonstrate core competency',
        tasks: [
          { id: `${careerId}-t3`, title: 'Complete a structured course', description: 'Follow a comprehensive course for this career path.', careerId, phase: 2, module: 'Learning', week: 7, estimatedMinutes: 600, difficulty: 'beginner', objective: 'Complete at least one structured course in your chosen career area.', instructions: ['Search for a highly-rated free or paid course on your career', 'Set a daily study schedule (minimum 1 hour/day)', 'Take notes as you go', 'Complete all exercises and mini-projects in the course', 'Note questions you want to revisit'], prerequisites: [`${careerId}-t2`], resources: [res('Coursera', 'https://coursera.org', 'course', false), res('freeCodeCamp', 'https://freecodecamp.org', 'course', true), res('YouTube', 'https://youtube.com', 'video', true)], deliverable: 'Course completion certificate or progress screenshot', completionCriteria: ['Course at least 70% complete', 'All hands-on exercises attempted'], xpReward: 300, hasQuiz: false },
        ],
      },
      {
        id: `${careerId}-p3`, phase: 3,
        title: 'Projects & Portfolio',
        description: 'Build real projects to demonstrate your skills.',
        duration: '12 weeks', milestoneTitle: 'Portfolio Ready', milestoneDescription: 'Two completed projects on GitHub/portfolio',
        tasks: [
          { id: `${careerId}-t4`, title: 'Build your first portfolio project', description: 'Create a real project that demonstrates your core skills.', careerId, phase: 3, module: 'Portfolio', week: 20, estimatedMinutes: 480, difficulty: 'intermediate', objective: 'Complete and document a project showing your key skills.', instructions: ['Choose a project idea from your career roadmap', 'Plan the project scope (keep it achievable in 2 weeks)', 'Build the project applying skills you have learned', 'Document your process in a README', 'Upload to GitHub or your portfolio'], prerequisites: [`${careerId}-t3`], resources: [res('GitHub', 'https://github.com', 'docs')], deliverable: 'Completed project with documentation on GitHub', completionCriteria: ['Project works correctly', 'README explains what it does', 'Code is on GitHub'], xpReward: 400, hasQuiz: false },
        ],
      },
      {
        id: `${careerId}-p4`, phase: 4,
        title: 'Interview Preparation',
        description: 'Prepare for job applications and interviews.',
        duration: '4 weeks', milestoneTitle: 'Interview Ready', milestoneDescription: 'Complete mock interview',
        tasks: [
          { id: `${careerId}-t5`, title: 'Build your resume', description: 'Create a job-ready resume highlighting your new skills.', careerId, phase: 4, module: 'Job Search', week: 33, estimatedMinutes: 180, difficulty: 'beginner', objective: 'Create an ATS-friendly resume for entry-level positions.', instructions: ['Use a clean, simple resume template', 'Write a 2-3 sentence career objective/summary', 'List your skills section prominently', 'Add portfolio projects as experience', 'List certifications and courses', 'Get feedback from someone in the industry', 'Tailor resume to 3 specific job postings'], prerequisites: [`${careerId}-t4`], resources: [res('Resume Tips — Harvard', 'https://hbswk.hbs.edu/', 'article')], deliverable: 'PDF resume tailored for entry-level ' + careerTitle + ' roles', completionCriteria: ['All sections complete', 'No spelling errors', 'Tailored to job descriptions'], xpReward: 200, hasQuiz: false },
        ],
      },
    ],
  };
}

const ROADMAP_MAP: Record<string, Roadmap> = {
  'software-developer': softwareDevRoadmap,
  'data-analyst': dataAnalystRoadmap,
};

function addDaysISO(baseDateStr: string, days: number): string {
  const d = new Date(baseDateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const METHOD_TO_RESOURCE: Record<RoadmapConfig['preferredMethod'], TaskResource['type'][]> = {
  video: ['video', 'course'],
  reading: ['docs', 'article', 'book'],
  hands_on_projects: ['practice', 'docs'],
  structured_courses: ['course', 'video'],
  mixed: ['course', 'video', 'docs', 'article', 'practice', 'book'],
};

function normalizeAndPersonalizeRoadmap(
  base: Roadmap,
  career?: Career,
  config?: RoadmapConfig
): Roadmap {
  const todayStr = new Date().toISOString().slice(0, 10);
  const dailyHours = Math.max(0.5, config?.dailyHours ?? 1.5);
  const daysPerWeek = Math.min(7, Math.max(1, config?.daysPerWeek ?? 5));
  const dailyMinutes = Math.round(dailyHours * 60);
  const stepDays = Math.max(1, Math.round(7 / daysPerWeek));
  const existingSet = new Set((config?.existingSkills ?? []).map((s) => s.toLowerCase()));
  const prefTypes = config ? METHOD_TO_RESOURCE[config.preferredMethod] : [];

  let dayOffset = 0;
  let bucketMinutes = 0;
  let totalMinutes = 0;

  const phases = base.phases.map((phase) => {
    const tasks = phase.tasks.map((task) => {
      // Scale duration down slightly if user already has baseline skill or intermediate+ level
      const hasExistingMatch =
        existingSet.has(task.module.toLowerCase()) ||
        Array.from(existingSet).some(
          (sk) => task.title.toLowerCase().includes(sk) || task.module.toLowerCase().includes(sk)
        );
      let adjustedMinutes = task.estimatedMinutes;
      if (config?.skillLevel === 'advanced' && task.difficulty === 'beginner') {
        adjustedMinutes = Math.max(20, Math.round(task.estimatedMinutes * 0.4));
      } else if ((config?.skillLevel === 'intermediate' || hasExistingMatch) && task.difficulty === 'beginner') {
        adjustedMinutes = Math.max(30, Math.round(task.estimatedMinutes * 0.65));
      }

      if (bucketMinutes + adjustedMinutes > dailyMinutes && bucketMinutes > 0) {
        dayOffset += stepDays;
        bucketMinutes = 0;
      }
      const scheduledDate = addDaysISO(todayStr, dayOffset);
      bucketMinutes += adjustedMinutes;
      totalMinutes += adjustedMinutes;

      // Filter resources by budget & sort preferred learning methods first
      let resources = [...(task.resources ?? [])];
      if (config?.budget === 'free_only') {
        const freeOnly = resources.filter((item) => item.free);
        if (freeOnly.length > 0) resources = freeOnly;
      }
      if (prefTypes.length > 0) {
        resources.sort((a, b) => {
          const ia = prefTypes.indexOf(a.type);
          const ib = prefTypes.indexOf(b.type);
          return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        });
      }

      const defaultTools = career?.tools.slice(0, 3) ?? [task.module];

      return {
        ...task,
        estimatedMinutes: adjustedMinutes,
        scheduledDate,
        day: dayOffset + 1,
        week: Math.floor(dayOffset / 7) + 1,
        topics: task.topics && task.topics.length > 0 ? task.topics : [task.module, career?.category ?? base.careerTitle],
        requiredTools: task.requiredTools && task.requiredTools.length > 0 ? task.requiredTools : defaultTools,
        practicalActivity:
          task.practicalActivity ??
          task.instructions[task.instructions.length - 1] ??
          task.deliverable,
        resources,
      };
    });

    return {
      ...phase,
      modules: phase.modules ?? [...new Set(tasks.map((t) => t.module))],
      tasks,
    };
  });

  const totalTasks = phases.reduce((sum, p) => sum + p.tasks.length, 0);
  const weeklyCapacityMinutes = Math.max(60, dailyMinutes * daysPerWeek);
  const estimatedWeeks = Math.max(base.totalWeeks > 0 ? Math.min(base.totalWeeks, Math.ceil(totalMinutes / weeklyCapacityMinutes) + 2) : 4, Math.ceil((dayOffset + 7) / 7));

  return {
    ...base,
    phases,
    totalTasks,
    totalWeeks: estimatedWeeks,
  };
}

export function estimateRoadmapWeeks(careerId: string, dailyHours: number, daysPerWeek: number): number {
  const career = CAREERS.find((c) => c.id === careerId);
  const d = (career?.estimatedDuration ?? '').toLowerCase();
  let baseMonths = 9;
  const nums = d.match(/\d+/g)?.map(Number) ?? [];
  if (d.includes('year') && nums.length > 0) baseMonths = nums[nums.length - 1] * 12;
  else if (nums.length > 0) baseMonths = Math.round((nums[0] + (nums[1] ?? nums[0])) / 2);

  // Reference baseline: 10 hrs/week (~1.5h x 6.5d)
  const weeklyHours = Math.max(1, dailyHours * daysPerWeek);
  const scale = 10 / weeklyHours;
  return Math.max(4, Math.round(baseMonths * 4.3 * scale));
}

export function generateRoadmap(careerId: string, config?: RoadmapConfig): Roadmap {
  const career = CAREERS.find((c) => c.id === careerId);
  const base = ROADMAP_MAP[careerId]
    ? ROADMAP_MAP[careerId]
    : career
      ? buildDomainRoadmap(career)
      : createGenericRoadmap(careerId, careerId);

  return normalizeAndPersonalizeRoadmap(base, career, config);
}

export function getAllTasks(roadmap: Roadmap): Task[] {
  return roadmap.phases.flatMap((p) => p.tasks);
}

export function getTaskById(roadmap: Roadmap, taskId: string): Task | undefined {
  return getAllTasks(roadmap).find((t) => t.id === taskId);
}
