/**
 * Single source of truth for all portfolio content.
 * Everything here is taken from the CV (Syed Husnain Resume_F.pdf).
 * Edit this file to update the site — no component changes needed.
 */
import heroImage from '../assets/images/hero.jpg'
import heroImageSmall from '../assets/images/hero-sm.jpg'
import aboutImage from '../assets/images/about.jpg'

export type SectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'achievements'
  | 'education'
  | 'contact'

export interface NavItem {
  id: SectionId
  label: string
}

export interface Experience {
  company: string
  role: string
  location: string
  period: string
  /** Shown while collapsed */
  highlights: string[]
  /** Revealed on expand (optional) */
  more?: string[]
  tech: string[]
}

export interface Skill {
  /** Key into the icon registry in components/ui/TechIcon.tsx */
  name: string
  icon: string
  note: string
}

export interface SkillCategory {
  id: string
  title: string
  blurb: string
  skills: Skill[]
}

export interface Project {
  id: 'ezelogs' | 'truffle' | 'talent-tree'
  name: string
  tagline: string
  category: string
  featured?: boolean
  description: string
  role: string
  features: string[]
  tech: string[]
  /** Only add when a real URL exists. Nothing is shown otherwise. */
  links?: { live?: string; github?: string }
}

export interface Achievement {
  title: string
  detail: string
  stat?: string
  statLabel?: string
}


export const person = {
  name: 'Syed Husnain Bukhari',
  firstName: 'Husnain',
  initials: 'SH',
  title: 'Senior Software Developer',
  stack: 'React • Next.js • Node.js • TypeScript',
  headline: 'I build enterprise SaaS platforms that scale.',
  intro:
    'Senior software developer specialising in large-scale web applications — modular architectures, real-time systems and multi-module enterprise products built with React, Next.js, Node.js and TypeScript.',
  status: 'Senior Software Developer at Preesoft',
  location: 'Lahore, Pakistan',
  email: 'bukharsb55@gmail.com',
  phone: '+92 340 5617500',
  phoneHref: 'tel:+923405617500',
  social: {
    github: 'https://github.com/bukahri55',
    linkedin: 'https://www.linkedin.com/in/syed-husnain-bukhari/',
  },
  resume: {
    href: '/Syed-Husnain-Bukhari-Resume.pdf',
    fileName: 'Syed-Husnain-Bukhari-Resume.pdf',
  },
  images: {
    hero: heroImage,
    heroSmall: heroImageSmall,
    about: aboutImage,
    heroAlt:
      'Portrait of Syed Husnain Bukhari, a senior software developer, standing in front of a mountain valley.',
    aboutAlt: 'Syed Husnain Bukhari seated outdoors in a grey jacket and light blue shirt.',
  },
  seo: {
    title: 'Syed Husnain Bukhari — Senior Software Developer',
    description:
      'Portfolio of Syed Husnain Bukhari, a senior software developer in Lahore building enterprise SaaS platforms and real-time web applications with React, Next.js, Node.js and TypeScript.',
  },
} as const

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const heroStats = [
  { value: '50+', label: 'Modules in a production SaaS platform' },
  { value: '3×', label: 'Employee of the Month in one year' },
  { value: '2022', label: 'Building production React apps since' },
]

export const heroStackChips = ['React', 'Next.js', 'Node.js', 'TypeScript']

export const about = {
  eyebrow: 'About',
  heading: 'Engineering that holds up after launch.',
  paragraphs: [
    'I’m a senior software developer based in Lahore. Since 2022 I’ve gone from building React interfaces for product teams to owning the architecture of multi-module enterprise platforms — working across the full MERN stack, with Next.js and TypeScript wherever the product calls for them.',
    'Most of my work sits in the high-stakes, everyday parts of business software: accounting and job costing, POS and inventory, HR and payroll, real-time chat and scheduling. People rely on these systems all day, so I care about modular structure, predictable state and performance that stays steady in production.',
    'My approach is to map the workflow and the data behind it first, then split it into modules that can evolve independently — reusable components on the frontend, clear REST and WebSocket contracts on the backend. I like working in the open with stakeholders and teammates: sprint planning, architecture decisions and release cycles included.',
  ],
  pillars: [
    {
      icon: 'layers',
      title: 'Modular by default',
      text: 'Reusable component systems and module boundaries that keep large codebases fast to change.',
    },
    {
      icon: 'gauge',
      title: 'Performance is a feature',
      text: 'Optimised state and data flow so dashboards, POS screens and real-time views stay responsive.',
    },
    {
      icon: 'users',
      title: 'Built with the team',
      text: 'Agile delivery with stakeholders and engineers, including collaboration with US-based teams.',
    },
  ],
  focus: [
    { label: 'Frontend', text: 'React, Next.js, TypeScript, Tailwind CSS, Material UI' },
    { label: 'Backend', text: 'Node.js, Express.js, REST APIs, WebSockets, JWT auth' },
    { label: 'Real-time & AI', text: 'Socket.io messaging, RAG-based chatbot, OCR, AI-driven analytics' },
    { label: 'Delivery', text: 'AWS, Vercel, Firebase, Netlify, Agile release cycles' },
  ],
}

export const experience: Experience[] = [
  {
    company: 'Preesoft Pvt Ltd',
    role: 'Senior Software Developer',
    location: 'Lahore, Pakistan',
    period: '2024 — Present',
    highlights: [
      'Led development of a large-scale SaaS construction management platform, defining system architecture for scalability, modularity and long-term enterprise growth.',
      'Owned delivery of core enterprise modules — Accounting, Job Costing and Real-Time Chat — ensuring stable performance across production workflows.',
      'Designed a MERN-based modular architecture supporting 50+ interconnected workflows and reusable system components across enterprise applications.',
      'Led development of a retail management system for multi-store operations, enabling real-time inventory tracking and business reporting across physical and digital stores.',
    ],
    more: [
      'Built and contributed to AI-driven business intelligence and automation features, improving data interpretation and operational efficiency.',
      'Integrated enterprise systems with existing infrastructure, ensuring high performance, reliability and seamless cross-system communication.',
      'Collaborated with stakeholders and engineering teams in an Agile environment — sprint planning, architecture decisions and production release cycles.',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'AWS'],
  },
  {
    company: 'Lofty Logix',
    role: 'React Developer',
    location: 'Lahore, Pakistan',
    period: '2023 — 2024',
    highlights: [
      'Developed a large-scale enterprise management system with 50+ modules, including construction management, POS and operational dashboards.',
      'Built high-performance POS and analytics systems with React.js and TypeScript, with optimised state and data-flow management.',
      'Designed and delivered a responsive healthcare platform, improving UI/UX performance and accessibility with Material UI.',
      'Implemented real-time features with Socket.io, including messaging systems, AI assistants and interactive workflows.',
    ],
    more: [
      'Contributed to full-stack MERN development across multiple production systems (React, Node.js, Express.js, MongoDB).',
      'Built reusable frontend architecture and component systems, improving development speed and code consistency across teams.',
    ],
    tech: ['React', 'TypeScript', 'Material UI', 'Socket.io', 'Express.js', 'MongoDB'],
  },
  {
    company: 'StacksMind Pvt Ltd',
    role: 'JavaScript Developer',
    location: 'Lahore, Pakistan',
    period: '2022 — 2023',
    highlights: [
      'Developed modern React.js web applications, improving product quality, user experience and digital presence.',
      'Contributed across the full application lifecycle — development and maintenance — for performance, stability and scalability.',
      'Designed and built reusable UI components and improved frontend architecture for cleaner, more maintainable codebases.',
      'Collaborated closely with US-based engineering teams on feature development, bug fixing and continuous product improvement.',
    ],
    more: [
      'Optimised deployment workflows across development and testing environments, improving release speed and team efficiency.',
    ],
    tech: ['React', 'JavaScript'],
  },
]

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    blurb: 'The core of my day-to-day work.',
    skills: [
      { name: 'React.js', icon: 'react', note: 'Primary stack across enterprise SaaS, POS and healthcare platforms.' },
      { name: 'Next.js', icon: 'nextjs', note: 'Part of my core stack alongside React, Node.js and TypeScript.' },
      { name: 'TypeScript', icon: 'typescript', note: 'Typed POS and analytics systems with safer state and data flow.' },
      { name: 'JavaScript', icon: 'javascript', note: 'Where I started professionally, building React web apps.' },
      { name: 'HTML5', icon: 'html5', note: 'Semantic markup as the foundation of every interface.' },
      { name: 'CSS3', icon: 'css', note: 'Responsive layout and refined, consistent styling.' },
    ],
  },
  {
    id: 'ui',
    title: 'UI Frameworks',
    blurb: 'Component libraries and styling systems.',
    skills: [
      { name: 'Tailwind CSS', icon: 'tailwind', note: 'Utility-first styling for fast, consistent interfaces.' },
      { name: 'Material UI', icon: 'mui', note: 'Used for a responsive, accessible healthcare platform.' },
      { name: 'ShadCN UI', icon: 'shadcn', note: 'Composable, accessible component primitives.' },
      { name: 'Bootstrap', icon: 'bootstrap', note: 'Responsive grids and rapid interface scaffolding.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    blurb: 'APIs and real-time services.',
    skills: [
      { name: 'Node.js', icon: 'nodejs', note: 'Runtime for REST APIs and real-time services in MERN systems.' },
      { name: 'Express.js', icon: 'express', note: 'API layer across multiple production applications.' },
      { name: 'REST APIs', icon: 'rest', note: 'API design and integration across enterprise modules.' },
      { name: 'WebSockets', icon: 'websockets', note: 'Live updates for collaboration and activity tracking.' },
      { name: 'Socket.io', icon: 'socketio', note: 'Messaging, AI assistants and interactive workflows.' },
      { name: 'JWT Authentication', icon: 'jwt', note: 'Secure sign-in and role-based dashboards.' },
    ],
  },
  {
    id: 'data',
    title: 'Databases',
    blurb: 'Document stores for flexible enterprise data.',
    skills: [
      { name: 'MongoDB', icon: 'mongodb', note: 'Primary datastore across MERN platforms.' },
      { name: 'Firebase', icon: 'firebase', note: 'Backend platform and hosting for selected applications.' },
      { name: 'Firestore', icon: 'firestore', note: 'Cloud document database for app data.' },
    ],
  },
  {
    id: 'state',
    title: 'State Management',
    blurb: 'Predictable state in large frontends.',
    skills: [
      { name: 'Redux', icon: 'redux', note: 'Centralised state management in the Truffle POS system.' },
      { name: 'Zustand', icon: 'zustand', note: 'Lightweight client state without the boilerplate.' },
      { name: 'React Query', icon: 'reactquery', note: 'Server-state fetching, caching and synchronisation.' },
      { name: 'Context API', icon: 'react', note: 'Scoped shared state within component trees.' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    blurb: 'Shipping to production.',
    skills: [
      { name: 'AWS', icon: 'aws', note: 'Scalable production infrastructure for Ezelogs.' },
      { name: 'AWS Amplify', icon: 'amplify', note: 'Managed hosting and deployment workflows.' },
      { name: 'Amazon S3', icon: 's3', note: 'Object storage for application assets.' },
      { name: 'Vercel', icon: 'vercel', note: 'Production deployment for the Truffle POS app.' },
      { name: 'Netlify', icon: 'netlify', note: 'Static deployment — including this portfolio.' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    blurb: 'Everyday tooling and workflow.',
    skills: [
      { name: 'Git', icon: 'git', note: 'Version control across Agile teams.' },
      { name: 'GitHub', icon: 'github', note: 'Collaboration, code review and release workflow.' },
      { name: 'Postman', icon: 'postman', note: 'API testing and integration checks.' },
      { name: 'VS Code', icon: 'vscode', note: 'Daily editor.' },
      { name: 'NPM', icon: 'npm', note: 'Package management.' },
      { name: 'Yarn', icon: 'yarn', note: 'Package management.' },
      { name: 'Chrome DevTools', icon: 'chrome', note: 'Debugging and performance profiling.' },
    ],
  },
]

export const coreExpertise = [
  'MERN Stack Development',
  'SaaS Applications',
  'Enterprise Systems',
  'Real-Time Applications',
  'API Integration',
  'Performance Optimization',
  'Scalable Web Architecture',
]

export const softSkills = ['Team Leadership', 'Problem-Solving', 'Communication', 'Collaboration', 'Time Management']

export const projects: Project[] = [
  {
    id: 'ezelogs',
    name: 'Ezelogs',
    tagline: 'Construction management platform',
    category: 'Enterprise SaaS',
    featured: true,
    description:
      'A large-scale enterprise SaaS platform for construction operations — 50+ interconnected modules covering accounting, job costing, scheduling, chat and reporting, built around real-time workflows.',
    role: 'Led development and defined the system architecture for scalability and a multi-module enterprise structure.',
    features: [
      'AI-powered, RAG-based chatbot for scheduling and communication',
      'Real-time collaboration and tracking with Socket.io',
      'OCR and Gantt chart scheduling',
      'Deployed on AWS with scalable infrastructure for production use',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'AWS'],
  },
  {
    id: 'truffle',
    name: 'Truffle',
    tagline: 'Restaurant POS system',
    category: 'Point of Sale',
    description:
      'A restaurant point-of-sale system for order management, inventory tracking and billing, with a responsive interface designed for day-to-day operational efficiency.',
    role: 'Built the MERN application end to end — authentication, role-based dashboards, state management and deployment.',
    features: [
      'JWT authentication with role-based admin dashboards',
      'Inventory, billing and real-time activity tracking modules',
      'Centralised state management with Redux',
      'Production deployment on Vercel with REST API integration',
    ],
    tech: ['React', 'Redux', 'Node.js', 'MongoDB', 'Vercel'],
  },
  {
    id: 'talent-tree',
    name: 'Talent Tree',
    tagline: 'HR & workforce management system',
    category: 'HR Platform',
    description:
      'A modern HR management platform with a drag-and-drop workflow builder, covering payroll, attendance, asset management and organisational structure.',
    role: 'Developed the workflow builder, interactive dashboards and the scalable architecture behind the enterprise HR modules.',
    features: [
      'Drag-and-drop workflow builder using React Flow',
      'Payroll, attendance and asset management modules',
      'Organisational structure and workforce dashboards',
      'Architecture built for enterprise HR workflows and data',
    ],
    tech: ['React', 'React Flow', 'TypeScript'],
  },
]

export const achievements: Achievement[] = [
  {
    title: 'Employee of the Month',
    detail: 'Awarded three times within a single year for consistent performance, reliability and high-quality delivery.',
    stat: '3×',
    statLabel: 'in 1 year',
  },
  {
    title: '50+ module enterprise platform',
    detail:
      'Delivered a production construction management SaaS platform supporting real-time workflows across accounting, operations and reporting.',
    stat: '50+',
    statLabel: 'modules',
  },
  {
    title: 'Architecture ownership',
    detail:
      'Defined system architecture and owned delivery of the Accounting, Job Costing and Real-Time Chat modules.',
  },
  {
    title: 'AI-driven features',
    detail:
      'Built a RAG-based scheduling chatbot and contributed to AI-driven business intelligence and automation features.',
  },
  {
    title: 'Cross-team collaboration',
    detail: 'Worked closely with US-based engineering teams, stakeholders and Agile squads on production releases.',
  },
  {
    title: 'Reusable component systems',
    detail:
      'Built shared frontend architecture and UI components that improved development speed and code consistency across teams.',
  },
]

export const education = {
  degree: 'Bachelor of Science in Computer Science',
  school: 'PMAS Arid Agriculture University',
  period: '2020 — 2024',
  detail: 'CGPA 3.7',
}

export const contact = {
  heading: 'Let’s build something solid.',
  text: 'Hiring, building an enterprise product, or just want to talk engineering? The quickest way to reach me is by email — I’ll get back to you as soon as I can.',
}
