export interface StackProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  domain: string;
  description: string;
  stack: string[];
  theme: 'olive' | 'gold' | 'berry' | 'indigo' | 'mint' | 'peach';
  demoType:
    | 'sentient-cursor'
    | 'pixel-privacy'
    | 'payvo-voice'
    | 'dom-pulse'
    | 'matrid-grid'
    | 'casa-layers';
}

export const PROFILE = {
  name: 'Suriya Prakash',
  location: 'Chennai, India',
  email: 'suriyaaru08@gmail.com',
  githubUrl: 'https://github.com/mysterious03',
  linkedinUrl: 'https://linkedin.com/in/a-suriya-prakash-323884320',
  resumePath: '/Suriya_Prakash_Resume_Final.pdf',
};

export const STACK_PROJECTS: StackProject[] = [
  {
    id: 'sentient-cursor',
    index: '01',
    title: 'Sentient Cursor',
    subtitle: 'Smart AI Mouse Helper',
    domain: 'AI Product',
    description:
      'Watches how you move your mouse—like pausing when stuck—and automatically pops up local AI help by reading what is on your screen.',
    stack: ['Python', 'OCR', 'Local LLM'],
    theme: 'olive',
    demoType: 'sentient-cursor',
  },
  {
    id: 'pixel-odvpa',
    index: '02',
    title: 'PIXEL (ODVPA)',
    subtitle: 'Private AI Browser Assistant',
    domain: 'Privacy & AI',
    description:
      'Hides your passwords and private info on your own device first, so you can use AI on any webpage without leaking personal data.',
    stack: ['JavaScript', 'Local VLM', 'Privacy Guard'],
    theme: 'gold',
    demoType: 'pixel-privacy',
  },
  {
    id: 'payvo-upi',
    index: '03',
    title: 'Payvo UPI',
    subtitle: 'Voice-Guided UPI Payments',
    domain: 'Accessibility',
    description:
      'A talking payment app for blind and low-vision users—it reads every step aloud, scans QR codes, and confirms payments by voice.',
    stack: ['Web Speech API', 'Murf AI', 'JavaScript'],
    theme: 'berry',
    demoType: 'payvo-voice',
  },
  {
    id: 'dom-x',
    index: '04',
    title: 'DOM_X (DOMPULSE)',
    subtitle: 'Live Webpage Change Tracker',
    domain: 'Browser Extension',
    description:
      'Watches a webpage and filters out messy background noise, sending only the real UI updates so AI agents know what actually changed.',
    stack: ['MutationObserver', 'Browser APIs', 'Event Diffs'],
    theme: 'indigo',
    demoType: 'dom-pulse',
  },
  {
    id: 'matrid',
    index: '05',
    title: 'Matrid',
    subtitle: 'New 2D Data Structure in C++',
    domain: 'Data Structures',
    description:
      'A new 2D grid data structure in C++ that grows in any direction (up, down, left, right) on demand—built for game maps, spreadsheets, and infinite boards without copying old data.',
    stack: ['C++', '2D Grid', 'Dynamic Memory'],
    theme: 'mint',
    demoType: 'matrid-grid',
  },
  {
    id: 'casa',
    index: '06',
    title: 'CASA',
    subtitle: 'Layered AI Image Prompting',
    domain: 'Generative AI',
    description:
      'A simple 3-layer prompt recipe (front, middle, background) that gives you exact control over subjects and lighting in AI-generated images.',
    stack: ['Prompt Engineering', 'Gemini'],
    theme: 'peach',
    demoType: 'casa-layers',
  },
];

export const RESEARCH_ITEMS = [
  {
    badge: '1st Place · National',
    rank: 'GOLD TROPHY',
    xp: 1000,
    accent: '#FACC15',
    surface: '#FEF9C3',
    title: 'Coding Quest 2026 — HackerRank Campus Crew',
    meta: '1st Position · National Level Coding Challenge · S-VYASA University · 30 Nov 2026',
  },
  {
    badge: 'InCIS 2027 · Paper 312',
    rank: 'RESEARCH',
    xp: 800,
    accent: '#38BDF8',
    surface: '#E0F2FE',
    title:
      'Project-K: Hybrid Edge-Cloud Intelligent Traffic Management for Urban Emergency Response',
    meta: 'Accepted for Completed Paper Presentation · Camera-ready Feb 2027',
  },
  {
    badge: '2nd Runner-Up',
    rank: 'PODIUM',
    xp: 500,
    accent: '#F472B6',
    surface: '#FCE7F3',
    title: 'Murf AI Hackathon',
    meta: 'Voice-first accessible systems',
  },
  {
    badge: '3rd Place',
    rank: 'PODIUM',
    xp: 450,
    accent: '#A3E635',
    surface: '#ECFCCB',
    title: 'Innovation Unbound Hackathon, VIT Chennai',
    meta: 'Applied engineering & ML',
  },
  {
    badge: '2nd Place',
    rank: 'SILVER',
    xp: 600,
    accent: '#C084FC',
    surface: '#F3E8FF',
    title: 'Prompt Wars, NIAT Internal Hackathon',
    meta: 'Structured prompt engineering',
  },
  {
    badge: 'Open Source',
    rank: 'BUILDER',
    xp: 400,
    accent: '#FB923C',
    surface: '#FFEDD5',
    title: '26+ Public Repositories',
    meta: 'Including FRICTION (AI Friction research) and eartranslator',
  },
];

export const EXPERIENCE_ITEMS = [
  {
    stage: 'STG-01',
    mode: 'UI/UX QUEST',
    accent: '#F472B6',
    surface: '#FCE7F3',
    period: '2026',
    org: 'AXOWEB',
    role: 'Web Designer — UI/UX Research',
    detail: 'UI/UX research and web launches for small-business clients across US & Canada.',
  },
  {
    stage: 'STG-02',
    mode: 'FRONTEND AI',
    accent: '#38BDF8',
    surface: '#E0F2FE',
    period: 'May – Jun 2026',
    org: 'FlyRank AI',
    role: 'Front-End AI Engineering Intern',
    detail: 'Remote, Chennai · AI-driven front-end engineering.',
  },
  {
    stage: 'STG-03',
    mode: 'AI LAB',
    accent: '#A3E635',
    surface: '#ECFCCB',
    period: 'Jun – Jul 2026',
    org: 'Enginow',
    role: 'Artificial Intelligence Intern',
    detail: 'Remote AI engineering internship.',
  },
  {
    stage: 'STG-04',
    mode: 'ON-SITE',
    accent: '#FACC15',
    surface: '#FEF9C3',
    period: 'Jun – Jul 2026',
    org: 'Mayden SmartHealth',
    role: 'Artificial Intelligence Intern',
    detail: 'On-site, Chennai · Certificate of completion.',
  },
  {
    stage: 'STG-05',
    mode: 'AUTOMATION',
    accent: '#C084FC',
    surface: '#F3E8FF',
    period: '2026',
    org: 'JP IT Staffing',
    role: 'IT Automation',
    detail: 'Workflow and operational automation tasks.',
  },
];

export const CAPABILITY_COLUMNS = [
  {
    index: '01',
    title: 'Languages & Core',
    items: ['Python', 'C++', 'JavaScript', 'Data Structures & Algorithms'],
  },
  {
    index: '02',
    title: 'Web Development',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Three.js',
      'Framer Motion',
    ],
  },
  {
    index: '03',
    title: 'AI & Computer Vision',
    items: ['PyTorch', 'OpenCV', 'YOLO', 'MediaPipe', 'Groq & Sarvam APIs'],
  },
  {
    index: '04',
    title: 'Systems & Tools',
    items: [
      'Node.js',
      'MongoDB',
      'FastAPI',
      'Supabase & SQL',
      'Git & GitHub',
      'ESP32 / Arduino',
      'n8n',
    ],
  },
  {
    index: '05',
    title: 'Data Analysis',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
];
