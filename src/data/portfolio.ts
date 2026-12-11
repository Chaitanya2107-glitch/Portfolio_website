export interface NavLevel {
  id: string;
  level: string;
  navLabel: string;
  mobileNavLabel: string;
  ariaLabel: string;
  accent?: 'primary' | 'secondary';
}

export interface EducationEntry {
  id: string;
  status: string;
  mobileStatus: string;
  isCurrent: boolean;
  degree: string;
  description: string;
  mobileInstitution: string;
}

export interface SkillNode {
  code: string;
  name: string;
  status: 'UNLOCKED' | 'IN PROGRESS';
  level: number;
  category: string;
  summary: string;
  focusAreas: string[];
}

export interface QuestItem {
  id: string;
  numberLabel: string;
  title: string;
  badgeDesktop: string;
  badgeMobile: string;
  accent: 'primary' | 'secondary' | 'neutral';
  summary: string;
  details: string;
  stack: string[];
  githubUrl: string;
  githubLabelDesktop: string;
  githubLabelMobile: string;
}

export interface AchievementItem {
  index: string;
  title: string;
  issuer: string;
  category: 'Hackathon' | 'Certification' | 'Leadership';
  summary: string;
}

export const NAV_LEVELS: NavLevel[] = [
  { id: 'profile', level: 'LVL 01', navLabel: '01 PROFILE', mobileNavLabel: '01 PROFILE', ariaLabel: 'Jump to Player Profile' },
  { id: 'education', level: 'LVL 02', navLabel: '02 LOG', mobileNavLabel: '02 LOG', ariaLabel: 'Jump to Mission Log' },
  { id: 'skills', level: 'LVL 03', navLabel: '03 SKILLS', mobileNavLabel: '03 SKILLS', ariaLabel: 'Jump to Skill Tree' },
  { id: 'quests', level: 'LVL 04', navLabel: '04 QUESTS', mobileNavLabel: '04 QUESTS', ariaLabel: 'Jump to Quest Board' },
  { id: 'achievements', level: 'LVL 05', navLabel: '05 BADGES', mobileNavLabel: '05 BADGES', ariaLabel: 'Jump to Achievements' },
  { id: 'resume', level: 'LVL 06', navLabel: '06 FILE', mobileNavLabel: '06 FILE', ariaLabel: 'Jump to Resume Data File' },
  { id: 'comms', level: 'LVL 07', navLabel: '07 COMMS', mobileNavLabel: '07 OPEN COMMS', ariaLabel: 'Jump to Open Comms Channel', accent: 'secondary' },
];

export const PROFILE_BIO =
  "An enthusiastic student who enjoys turning ideas into projects and learning through hands-on experience. Secured second place at REVA'Rifts AINEX Hackathon and participated in a 36-hour hackathon at Manipal. Mentored school students at Erehwon, an Aditya Birla event. Currently building a website for the college's Idea Lab, volunteering at college events, and performing as lead singer of the college's central band.";

export const PROFILE_CHIPS = [
  { label: 'HACKATHON RUNNER-UP', colorClass: 'text-primary', dotClass: 'bg-primary' },
  { label: 'MENTOR', colorClass: 'text-secondary', dotClass: 'bg-secondary' },
  { label: 'LEAD VOCALIST', colorClass: 'text-on-surface', dotClass: 'bg-on-surface' },
];

export const TELEMETRY_ROWS = [
  { label: 'AFFILIATION', value: 'REVA UNIVERSITY', valueClass: 'text-on-surface' },
  { label: 'SPECIALIZATION', value: 'CSE (AI & ML)', valueClass: 'text-primary' },
  { label: 'CURRENT BUILD', value: 'IDEA LAB WEB', valueClass: 'text-secondary' },
  { label: 'CENTRAL BAND', value: 'LEAD SINGER', valueClass: 'text-on-surface' },
];

export const EDUCATION_LOG: EducationEntry[] = [
  {
    id: 'LOG_ID // EDU_01',
    status: 'CURRENT MISSION',
    mobileStatus: 'CURRENT',
    isCurrent: true,
    degree: 'B.Tech UG, CSE (AI & ML)',
    description: 'REVA University — Undergraduate specialization in Artificial Intelligence & Machine Learning.',
    mobileInstitution: 'REVA University',
  },
  {
    id: 'LOG_ID // EDU_02',
    status: 'COMPLETED',
    mobileStatus: 'COMPLETED',
    isCurrent: false,
    degree: 'II PU',
    description: 'Mahesh PU College — Pre-University foundational studies.',
    mobileInstitution: 'Mahesh PU College',
  },
];

export const UNLOCKED_SKILLS: SkillNode[] = [
  {
    code: 'NODE_01',
    name: 'Python',
    status: 'UNLOCKED',
    level: 4,
    category: 'Core Language & AI Scripting',
    summary: 'Primary language used for AI/ML coursework, automation tooling, data analysis, and the FRIDAY Windows AI assistant.',
    focusAreas: ['Automation & Scripting', 'Data Analysis & Visualization', 'AI/ML Prototyping'],
  },
  {
    code: 'NODE_02',
    name: 'SQL',
    status: 'UNLOCKED',
    level: 4,
    category: 'Relational Databases',
    summary: 'Structured querying, schema design, joins, aggregations, and relational data modeling for application backends.',
    focusAreas: ['Relational Queries', 'Joins & Aggregations', 'Schema Normalization'],
  },
  {
    code: 'NODE_03',
    name: 'C',
    status: 'UNLOCKED',
    level: 4,
    category: 'Systems & Foundations',
    summary: 'Foundational procedural programming, memory concepts, pointers, and low-level problem solving.',
    focusAreas: ['Memory & Pointers', 'Control Flow', 'Algorithmic Foundations'],
  },
  {
    code: 'NODE_04',
    name: 'HTML',
    status: 'UNLOCKED',
    level: 4,
    category: 'Web Markup',
    summary: 'Semantic document structuring and accessible markup used across web projects including the College Idea Lab website.',
    focusAreas: ['Semantic Structure', 'Accessible Forms', 'Responsive Layouts'],
  },
  {
    code: 'NODE_05',
    name: 'Java',
    status: 'UNLOCKED',
    level: 4,
    category: 'Object-Oriented Programming',
    summary: 'Strongly typed object-oriented development covering classes, inheritance, collections, and core academic builds.',
    focusAreas: ['OOP Principles', 'Core Collections', 'Application Logic'],
  },
];

export const IN_PROGRESS_SKILLS: SkillNode[] = [
  {
    code: 'UPGRADE_01',
    name: 'Python OOP',
    status: 'IN PROGRESS',
    level: 2,
    category: 'Software Architecture',
    summary: 'Deepening class design, encapsulation, inheritance patterns, and modular architecture in Python.',
    focusAreas: ['Class Hierarchies', 'Modular Design', 'Dunder Protocols'],
  },
  {
    code: 'UPGRADE_02',
    name: 'Data Structures',
    status: 'IN PROGRESS',
    level: 2,
    category: 'Computer Science Core',
    summary: 'Active study and implementation of trees, graphs, stacks, queues, linked lists, and algorithmic complexity.',
    focusAreas: ['Trees & Graphs', 'Linear Structures', 'Time/Space Complexity'],
  },
  {
    code: 'UPGRADE_03',
    name: 'Problem Solving (LeetCode)',
    status: 'IN PROGRESS',
    level: 2,
    category: 'Competitive & Interview Prep',
    summary: 'Consistent daily algorithmic practice focused on sliding windows, recursion, hashing, and dynamic patterns.',
    focusAreas: ['Pattern Recognition', 'Edge-Case Handling', 'Optimal Complexity'],
  },
];

export const QUESTS: QuestItem[] = [
  {
    id: 'QUEST // 01',
    numberLabel: 'QUEST // 01',
    title: 'FRIDAY',
    badgeDesktop: 'WINDOWS AI ASSISTANT',
    badgeMobile: 'WINDOWS AI',
    accent: 'primary',
    summary: 'Voice-activated Windows desktop AI assistant built in Python for hands-free automation and rapid task execution.',
    details:
      'Built with modular speech recognition, natural command routing, and Windows OS automation hooks to launch apps, fetch answers, and streamline daily desktop workflows.',
    stack: ['Python', 'Speech Recognition', 'Windows Automation'],
    githubUrl: 'https://github.com/Chaitanya2107-glitch',
    githubLabelDesktop: 'GITHUB: Chaitanya2107-glitch ->',
    githubLabelMobile: 'GITHUB: Chaitanya2107-glitch ->',
  },
  {
    id: 'QUEST // 02',
    numberLabel: 'QUEST // 02',
    title: 'College Idea Lab Website',
    badgeDesktop: 'IN PROGRESS',
    badgeMobile: 'IN PROGRESS',
    accent: 'secondary',
    summary: 'Web platform currently in development for the REVA University Idea Lab to showcase prototypes and lab resources.',
    details:
      'Active sprint focused on responsive showcase pages, project submission workflows, and accessible documentation connecting student builders with Idea Lab equipment and mentors.',
    stack: ['HTML', 'Modern Web UI', 'Responsive Design'],
    githubUrl: 'https://github.com/Chaitanya2107-glitch',
    githubLabelDesktop: 'GITHUB REPO ->',
    githubLabelMobile: 'GITHUB REPO ->',
  },
  {
    id: 'QUEST // 03',
    numberLabel: 'QUEST // 03',
    title: "REVA'Rifts AINEX Hackathon",
    badgeDesktop: '2ND PLACE',
    badgeMobile: '2ND PLACE',
    accent: 'primary',
    summary: "Runner-up (2nd Place) AI-driven prototype built and pitched at REVA'Rifts AINEX Hackathon.",
    details:
      'Designed an end-to-end working prototype under hackathon time constraints, combining rapid problem framing, practical AI integration, and a live jury pitch to finish 2nd overall.',
    stack: ['AI/ML Prototype', 'Python', 'Rapid Sprint'],
    githubUrl: 'https://github.com/Chaitanya2107-glitch',
    githubLabelDesktop: 'GITHUB REPO ->',
    githubLabelMobile: 'GITHUB REPO ->',
  },
  {
    id: 'QUEST // 04',
    numberLabel: 'QUEST // 04',
    title: 'MAHE Hackverse 2.0 (36-Hr)',
    badgeDesktop: 'PARTICIPANT',
    badgeMobile: 'PARTICIPANT',
    accent: 'neutral',
    summary: '36-hour hackathon build at Manipal Academy of Higher Education shipping a working team prototype.',
    details:
      'Executed rapid ideation, collaborative module integration, and live debugging over an intensive 36-hour engineering sprint at Manipal.',
    stack: ['36-Hr Sprint', 'Team Engineering', 'Live Demo'],
    githubUrl: 'https://github.com/Chaitanya2107-glitch',
    githubLabelDesktop: 'GITHUB REPO ->',
    githubLabelMobile: 'GITHUB REPO ->',
  },
  {
    id: 'QUEST // 05',
    numberLabel: 'QUEST // 05',
    title: 'BlogDex',
    badgeDesktop: 'SOCIAL BLOGGING',
    badgeMobile: 'BLOGGING APP',
    accent: 'secondary',
    summary: 'I worked on the feed, post creation, image uploads, likes, comments, bookmarks, and follows.',
    details:
      'I improved my understanding of database operations, file storage, and keeping the interface in sync with user actions.',
    stack: ['React', 'Supabase', 'Vite'],
    githubUrl: 'https://github.com/Chaitanya2107-glitch/blogdex',
    githubLabelDesktop: 'GITHUB REPO ->',
    githubLabelMobile: 'GITHUB REPO ->',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    title: 'REVA Rift AINEX 2nd Place',
    issuer: 'REVA University',
    category: 'Hackathon',
    summary: "Secured 2nd Place at REVA'Rifts AINEX Hackathon for building and presenting a functional AI-powered solution.",
  },
  {
    index: '02',
    title: "Participant, MAHE's Hackverse 2.0",
    issuer: 'Manipal Academy of Higher Education',
    category: 'Hackathon',
    summary: 'Completed a 36-hour national-level hackathon sprint at Manipal, collaborating from concept to working demo.',
  },
  {
    index: '03',
    title: 'Data Analysis using Python',
    issuer: 'Certification Program',
    category: 'Certification',
    summary: 'Completed structured training in exploratory data analysis, data cleaning, and statistical summaries using Python.',
  },
  {
    index: '04',
    title: 'Python for Data Science',
    issuer: 'Certification Program',
    category: 'Certification',
    summary: 'Built proficiency in Python data structures, NumPy arrays, and tabular data workflows for data science.',
  },
  {
    index: '05',
    title: 'Data Visualization using Python',
    issuer: 'Certification Program',
    category: 'Certification',
    summary: 'Trained in transforming complex datasets into clear analytical charts and visual narratives using Python.',
  },
  {
    index: '06',
    title: 'AI Masterclass (GeeksforGeeks)',
    issuer: 'GeeksforGeeks',
    category: 'Certification',
    summary: 'Completed foundational Artificial Intelligence masterclass covering applied ML workflows and model concepts.',
  },
  {
    index: '07',
    title: 'Wadhwani Entrepreneur Certificate',
    issuer: 'Wadhwani Foundation',
    category: 'Certification',
    summary: 'Completed entrepreneurship fundamentals covering problem discovery, value proposition design, and venture execution.',
  },
  {
    index: '08',
    title: 'Erehwon Mentoring Session',
    issuer: 'Aditya Birla Group — Erehwon',
    category: 'Leadership',
    summary: 'Mentored school students at Erehwon (an Aditya Birla event), guiding hands-on ideation and creative problem solving.',
  },
  {
    index: '09',
    title: 'Udemy Data Structures and Algorithms',
    issuer: 'Udemy',
    category: 'Certification',
    summary: 'Completed comprehensive coursework on core data structures, recursion, sorting, searching, and complexity analysis.',
  },
];

export const DIRECT_LINKS = {
  email: 'chaitanya390148@gmail.com',
  githubUrl: 'https://github.com/Chaitanya2107-glitch',
  githubDisplay: 'github.com/Chaitanya2107-glitch',
  linkedinUrl: 'https://linkedin.com/in/chaitanya-s-1a8708361',
  linkedinDisplay: 'linkedin.com/in/chaitanya-s-1a8708361',
};
