// lib/data.ts — single source of truth for all portfolio content.
// Edit only this file to update any section of the portfolio without touching components.

export interface Project {
  title: string
  tag: string
  description: string
  bullets: string[]
  tech: string[]
}

export interface ExperienceItem {
  period: string
  role: string
  org: string
  bullets: string[]
}

export interface Achievement {
  icon: string
  title: string
  subtitle: string
}

export interface Certification {
  name: string
  issuer: string
  url?: string
}

export interface ContactInfo {
  email: string
  github: string
  githubUrl: string
  linkedin: string
  linkedinUrl: string
  phone: string
}

export interface Skills {
  languages: string[]
  webDev: string[]
  databases: string[]
  tools: string[]
  productivity: string[]
}


export const projects: Project[] = [
  {
    title: 'ASV-AI',
    tag: 'AI / ML',
    description:
      'Automated Seed Variety Identification System — ML system for rice grain classification via image analysis.',
    bullets: [
      'Collected & labeled 1,400+ grain images to build training dataset',
      'Applied image preprocessing & data augmentation (rotation, scaling)',
      'Designed prototype pipeline for AI-based agricultural classification',
    ],
    tech: ['Python', 'Machine Learning', 'Image Processing'],
  },
  {
    title: 'CampusHive',
    tag: 'Mobile',
    description:
      'University Information & Social Platform — centralizes university info and a social feed for students.',
    bullets: [
      'Android app with user profiles, university listings, community posts',
      'CRUD operations using SharedPreferences for user-generated content',
      'Multi-activity UI with structured navigation and feed-based display',
    ],
    tech: ['Java', 'Android Studio', 'SQLite'],
  },
  {
    title: 'ClockIT',
    tag: 'Web',
    description:
      'Faculty Attendance Tracker System — monitors faculty attendance and consultation schedules.',
    bullets: [
      'Database schema & ERD structure for attendance tracking',
      'MySQL backend for schedule records and faculty information',
      'Collaborative development of scheduling platform',
    ],
    tech: ['PHP', 'MySQL', 'HTML/CSS/JS'],
  },
  {
    title: 'Kainderya',
    tag: 'Game Dev',
    description: 'Cooperative multiplayer cooking game built using Java OOP concepts.',
    bullets: [
      'Resource management gameplay with timed objectives',
      'Event-driven multiplayer game logic',
      'Modular components for task completion and score tracking',
    ],
    tech: ['Java', 'OOP'],
  },
  {
    title: 'STEMMA',
    tag: 'Hackathon',
    description: 'BORNEO Hackwknd 2026 — rapid prototype built with a multidisciplinary team.',
    bullets: [
      'System design, development, and final presentation under time constraints',
      'Collaborated with multidisciplinary team to build working prototype',
    ],
    tech: ['Prototyping', 'Teamwork'],
  },
]


export const experiences: ExperienceItem[] = [
  {
    period: 'July 2025 – Present',
    role: 'Secretariat Lead',
    org: 'Google Developers Group on Campus – CIT-U',
    bullets: [
      'Manage documentation, communications, and internal coordination for organization activities',
      'Support event execution and collaboration across technical teams',
    ],
  },
  {
    period: 'July 2024 – Present',
    role: 'Secretary',
    org: 'CIT-U SSG Commission on Elections (COMELEC) · Cebu, Philippines',
    bullets: [
      'Promoted from Assistant Secretary (July 2024 – 2025) to Secretary (June 2025 – Present)',
      'Provided administrative support including scheduling, calendar management, and logistics for election-related activities',
      'Maintained official documentation (meeting minutes, resolutions, candidate profiles) with timely and accurate dissemination to stakeholders',
      'Served as communication bridge between the commission and student leaders and administration',
      'Contributed to amendments of the COMELEC Election Code, ensuring accuracy and compliance with organizational policies',
      'Assumed full responsibility for preparation, archiving, and distribution of all official communications and reports',
    ],
  },
  {
    period: 'July 2024 – 2025',
    role: 'Secretariat Officer',
    org: 'CIT-U Computer Student Society · Cebu, Philippines',
    bullets: [
      'Proactively contributed to CSS Tutorials 1.0: Your Ultimate Prelims Prep Guide',
      'Initiated contact with a fellow officer to collaborate on post-event documentation, ensuring timely and accurate reporting',
    ],
  },
  {
    period: 'July 2022 – July 2023',
    role: 'President',
    org: 'FEU Cavite SHS Student Council · Silang City, Cavite',
    bullets: [
      'Headed the comeback face-to-face AcquainTAMS Party',
      'Attended an educational webinar in partnership with KABATAAN PARTYLIST regarding red-tagging',
      'Initiated a Year-End Outreach Program — collected and donated goods to Barangay Biluso, FEU Cavite\'s adopted community',
      'Strengthened relations between the Council and the FEU Cavite HED Department Student Council',
      'Co-authored the SHS SC Constitution 2022',
    ],
  },
]


export const achievements: Achievement[] = [
  {
    icon: '🏆',
    title: 'Top 10 Finalist',
    subtitle: 'CEB-i Hack — Regional Technology Hackathon',
  },
  {
    icon: '⚡',
    title: 'BORNEO Hackwknd 2026',
    subtitle: 'Built STEMMA prototype under tight time constraints',
  },
]


export const certifications: Certification[] = [
  {
    name: 'C Programming Proficiency Certificate',
    issuer: 'Codechum',
    url: 'https://citu.codechum.com/certificates/781',
  },
  {
    name: 'Java Programming Proficiency Certificate',
    issuer: 'Codechum',
    url: 'https://citu.codechum.com/certificates/10045',
  },
]


export const contactInfo: ContactInfo = {
  email: 'lorraineequezada@gmail.com',
  github: '@rrraine',
  githubUrl: 'https://github.com/rrraine',
  linkedin: 'Lorraine Quezada',
  linkedinUrl: 'https://www.linkedin.com/in/lorraine-quezada-377459329/',
  phone: '+63 977 337 3137'+ '+63 976 321 8478',
}


export const skills: Skills = {
  languages: ['C', 'C++', 'C#', 'Python', 'Java', 'JavaScript', 'PHP'],
  webDev: ['HTML5', 'CSS3', 'JavaScript', 'REST API'],
  databases: ['MySQL', 'SQLite'],
  tools: ['Git', 'GitHub', 'Docker', 'Vercel', 'VS Code', 'Linux', 'XAMPP'],
  productivity: ['Google Workspace', 'Microsoft 365', 'Notion', 'Slack'],
}
