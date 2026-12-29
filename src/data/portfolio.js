export const OWNER = {
  name: 'Sanjay Mani S',
  shortName: 'Sanjay Mani',
  initials: 'SM',
  role: 'UI/UX Designer & Full-Stack Developer',
  status: 'Open to roles',
  statusDetail: 'Available for UI/UX Internships & Entry-Level Product Roles',
  location: 'Coimbatore / Chennai, India',
  timezone: 'Asia/Kolkata',
  educationShort: 'Final-year B.Tech IT · Sri Shakthi Institute of Engineering and Technology',
  cohort: 'Class of 2027',
  email: 'joysanjay19@gmail.com',
  academicEmail: 'sanjaymaniss23it@srishakthi.ac.in',
  phone: '+91 8682969252',
  portfolioUrl: 'https://luxury-conkies-12b2f7.netlify.app',
  portfolioDisplay: 'sanjaymanis.netlify.app',
  socials: {
    linkedin: 'https://www.linkedin.com/in/sanjay-mani-s-08160b373/',
    github: 'https://github.com/sanjaymaniss23it-hue',
  },
  portrait: './assets/sanjay-suit-white.jpg',
};

export const HERO_METRICS = [
  { value: '1', label: 'Internship Completed' },
  { value: '10+', label: 'Design & Dev Projects' },
  { value: '2027', label: 'B.Tech IT Graduating' },
  { value: '1', label: 'Research Paper Submitted', detail: 'CascadeX' },
];

export const DISCIPLINE_TICKER = [
  'DESIGN SYSTEMS',
  'FULL-STACK ENGINEERING',
  'INTERACTIVE PROTOTYPING',
  'PROBLEM SOLVING',
];

export const EXPERIENCE_LOGOS = [
  { id: 'cognifyz', label: 'Cognifyz IT Solutions', kind: 'Internship' },
  { id: 'figma', label: 'Figma', kind: 'Design' },
  { id: 'react', label: 'React', kind: 'Frontend' },
  { id: 'aws', label: 'AWS', kind: 'Cloud' },
];

export const PROJECTS = [
  {
    id: 'job-matching-ai',
    index: '01',
    title: 'AI Cloud Job Recruitment & Skill Matching Platform',
    subtitle: 'Semantic Talent Matching Engine',
    category: 'Full-Stack & AI',
    filterGroup: 'Full-Stack',
    group: 'featured',
    year: '2026',
    role: 'Full-Stack & UI/UX Engineer',
    platform: 'Web · Cloud (AWS & Docker)',
    urlLabel: 'skillmatch.ai / semantic-engine',
    mockupType: 'custom',
    image: null,
    imageAlt: 'AI Cloud Job Recruitment and Skill Matching Platform browser mockup',
    featured: true,
    figmaUrl: null,
    summary:
      'Semantic skill matching built with React, Tailwind, Node.js, FastAPI, Sentence Transformers, MongoDB, AWS & Docker.',
    tags: ['React', 'FastAPI', 'Sentence Transformers', 'AWS', 'Docker'],
    metrics: [
      { label: 'Matching', value: 'Semantic' },
      { label: 'API', value: 'FastAPI' },
      { label: 'Infra', value: 'AWS · Docker' },
    ],
    caseStudy: {
      problem:
        'Traditional keyword-based job portals miss qualified candidates who describe equivalent skills differently, leaving both applicants and recruiters sorting through noisy, inaccurate matches.',
      approach: [
        'Designed a clean React & Tailwind recruiter workspace highlighting semantic match confidence and skill overlap clearly.',
        'Engineered a hybrid Node.js and FastAPI backend powered by Sentence Transformers to compute contextual similarity embeddings stored with MongoDB records.',
        'Containerized services with Docker and prepared cloud deployment pipelines on AWS for reliable scaling.',
      ],
      decisions: [
        'Surface percentage match bars and matched skill chips side-by-side so reviewers trust why each role ranked highly.',
        'Separate API inference (FastAPI) from orchestration (Node.js) to keep UI responsiveness crisp during batch analysis.',
        'Minimal dark telemetry surface keeps high-volume candidate reviews calm and scannable.',
      ],
      outcome:
        'Delivered an end-to-end cloud-ready recruitment platform uniting modern UI craft with NLP semantic matching and containerized deployment.',
    },
  },
  {
    id: 'coffee-shop',
    index: '02',
    title: 'Coffee Shop Menu UI',
    subtitle: 'Mobile & Kiosk Ordering Experience',
    category: 'Mobile UI',
    filterGroup: 'UI/UX',
    group: 'archive',
    year: '2026',
    role: 'UI/UX Designer',
    platform: 'iOS · Tablet Kiosk',
    urlLabel: 'figma.com/coffee-shop',
    mockupType: 'showcase',
    image: './assets/project2.png',
    imageAlt: 'Coffee Shop Menu UI mobile app and tablet kiosk mockups',
    imageFit: 'cover',
    featured: false,
    figmaUrl:
      'https://www.figma.com/proto/jiAV3q0x16dCxsRq96RZ7N/coffee-shop?node-id=11-2&p=f&viewport=-776%2C587%2C0.29&t=IF5LaN31ItJYNWTq-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=11%3A2&page-id=0%3A1',
    summary:
      'Interactive cafe ordering experience built around high-conversion visual menu hierarchy, effortless drink customization, and a friction-free checkout flow.',
    tags: ['Figma', 'UI Design', 'Micro-Interactions', 'Usability Testing'],
    metrics: [
      { label: 'Checkout Flow', value: '2-Tap' },
      { label: 'System', value: 'Atomic UI' },
      { label: 'Prototype', value: 'Clickable' },
    ],
    caseStudy: {
      problem:
        'Ordering specialty coffee on mobile and kiosk screens often buries milk, size, and flavor options inside deep nested modals, slowing down repeat buyers and creating checkout fatigue.',
      approach: [
        'Mapped the end-to-end ordering flow from category browsing to drink customization and payment confirmation.',
        'Built reusable atomic components in Figma for menu cards, add-to-cart controls, and live order summaries.',
        'Paired mobile portrait ergonomics with a responsive tablet kiosk layout so both handheld and counter guests share one visual language.',
      ],
      decisions: [
        'High-contrast product imagery paired with scannable price/rating hierarchy speeds up visual decision making.',
        'Inline calorie and customization previews remove surprise adjustments at checkout.',
        'Rapid 2-tap cart confirmation reduces friction for morning peak ordering.',
      ],
      outcome:
        'Delivered a complete interactive Figma prototype demonstrating a cohesive artisan coffee ordering system across mobile and kiosk touchpoints.',
    },
  },
  {
    id: 'spotify-redesign',
    index: '03',
    title: 'Spotify UI/UX Redesign',
    subtitle: 'Discovery & Library Concept',
    category: 'UX Concept',
    filterGroup: 'UI/UX',
    group: 'archive',
    year: '2026',
    role: 'UX Researcher & Designer',
    platform: 'Desktop · Mobile App',
    urlLabel: 'figma.com/spotify-playlist',
    mockupType: 'desktop-frame',
    image: './assets/project3.png',
    imageAlt: 'Spotify UI/UX concept redesign showing Trending and Made For You sections',
    imageFit: 'contain',
    featured: false,
    figmaUrl:
      'https://www.figma.com/proto/F6lP1SfTfKTayUKKBTTwjA/spotify-playlist?node-id=2127-202&page-id=0%3A1&starting-point-node-id=2127%3A202&t=TDg2W8r8lm4RggtY-1',
    summary:
      'A user-centered concept redesign tackling library clutter, improving artist discovery loops, and clarifying playlist navigation through calmer hierarchy and gestural cues.',
    tags: ['UX Research', 'Figma Prototype', 'Information Architecture', 'Design Systems'],
    metrics: [
      { label: 'Focus Area', value: 'Discovery' },
      { label: 'Navigation', value: 'Simplified' },
      { label: 'Prototype', value: 'Clickable' },
    ],
    caseStudy: {
      problem:
        'Through informal usability discussions with regular listeners, cluttered library feeds and buried playlist controls repeatedly emerged as friction points when switching between moods or discovering regional artists.',
      approach: [
        'Audited existing navigation paths and grouped core destinations into four unmistakable entry points: Home, Browse, Radio, and Library.',
        'Prioritized frequent listening habits and personalized mixes directly above the fold to shorten time-to-play.',
        'Tested gestural playback cues and offline playlist management flows inside a clickable Figma prototype.',
      ],
      decisions: [
        'Consistent circular artist avatars vs. square album/mix cards create instant visual separation between people and playlists.',
        'Reduced chrome around headers and sidebars lets artwork drive emotional tone without visual noise.',
        'Streamlined offline playlist toggles cut unnecessary confirmation screens.',
      ],
      outcome:
        'A calmer, scannable concept redesign validated via interactive Figma prototyping that puts fast playback and artist discovery first.',
    },
  },
  {
    id: 'ai-resume-builder',
    index: '04',
    title: 'AI Resume Builder',
    subtitle: 'Full-Stack ATS SaaS Web App',
    category: 'Full-Stack SaaS',
    filterGroup: 'Full-Stack',
    group: 'archive',
    year: '2026',
    role: 'UI/UX Designer & Full-Stack Dev',
    platform: 'Web Application',
    urlLabel: 'resume-ai.app / workspace',
    mockupType: 'browser',
    image: './assets/project1.png',
    imageAlt: 'AI Resume Builder SaaS dashboard with live preview and ATS suggestions',
    imageFit: 'cover',
    featured: false,
    figmaUrl: null,
    summary:
      'Single-page resume construction tool combining live document preview, real-time ATS keyword guidance, and modular editing built end-to-end across design and code.',
    tags: ['UI Design', 'HTML / CSS / JS', 'Java', 'MySQL'],
    metrics: [
      { label: 'Stack', value: 'JS · Java' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Feature', value: 'ATS Score' },
    ],
    caseStudy: {
      problem:
        'Students and early-career applicants bounce between static Word templates, separate ATS checkers, and job descriptions—often breaking layout formatting while trying to tailor bullet points.',
      approach: [
        'Designed a focused three-pane workspace uniting live preview, structured form inputs, and an AI suggestion sidebar on a single screen.',
        'Implemented the front-end with HTML, CSS, and JavaScript paired with a Java backend and MySQL persistence.',
        'Streamlined section editing so every update reflects immediately in clean print-ready PDF formatting.',
      ],
      decisions: [
        'Side-by-side live preview keeps layout confidence high while users refine wording.',
        'Dedicated action chips ("Optimize Summary", "Improve Keywords", "Analyze Job Match") turn intimidating ATS criteria into clear single-click tasks.',
        'Modular section controls prevent accidental formatting drift.',
      ],
      outcome:
        'Shipped as an end-to-end design and full-stack engineering project bridging UX architecture with working ATS scoring and PDF-ready output.',
    },
  },
  {
    id: 'agrirent',
    index: '05',
    title: 'AgriRent',
    subtitle: 'Farm Equipment & Labour Marketplace',
    category: 'AgriTech Mobile',
    filterGroup: 'UI/UX',
    group: 'archive',
    year: '2026',
    role: 'Product Designer',
    platform: 'Android-first Mobile',
    urlLabel: 'agrirent.app / rural-ux',
    mockupType: 'browser',
    image: './assets/agrirent.svg',
    imageAlt: 'AgriRent farm equipment and labour marketplace app mockup',
    imageFit: 'cover',
    featured: false,
    figmaUrl: null,
    summary:
      'A mobile-first rural marketplace connecting small-scale farmers in Tamil Nadu with verified equipment owners and harvesting crews without middleman fees.',
    tags: ['User Personas', 'Wireframes', 'Mobile UI', 'Bilingual UX'],
    metrics: [
      { label: 'Booking Flow', value: '3-Step' },
      { label: 'Audience', value: 'Tamil Nadu' },
      { label: 'Access', value: 'Icon-Led' },
    ],
    caseStudy: {
      problem:
        'Small-scale farmers often rely on informal middlemen to source tractors, harvesters, and seasonal labour—leading to opaque pricing, delayed availability, and reduced trust.',
      approach: [
        'Developed localized user personas centered on outdoor readability, varying digital literacy, and intermittent mobile connectivity.',
        'Structured low-fidelity wireframes prioritizing direct owner contact, upfront pricing, and rapid booking confirmation.',
        'Designed high-contrast touch targets and bilingual-friendly iconography suited for practical field use.',
      ],
      decisions: [
        'Verified owner badges and transparent daily rates address core trust barriers upfront.',
        'Simplified 3-step checkout minimizes typing by leaning on clear visual categories and selectable dates.',
        'Large tap zones accommodate one-handed operation in bright daylight conditions.',
      ],
      outcome:
        'Produced an accessible, localized mobile UX blueprint tailored to real rural workflows without unnecessary app complexity.',
    },
  },
  {
    id: 'pulsecare',
    index: '06',
    title: 'PulseCare',
    subtitle: 'Telehealth Patient Portal',
    category: 'Healthcare UX',
    filterGroup: 'UI/UX',
    group: 'archive',
    year: '2025',
    role: 'UX Designer',
    platform: 'Responsive Web & Mobile',
    urlLabel: 'pulsecare.health / portal',
    mockupType: 'browser',
    image: './assets/pulsecare.svg',
    imageAlt: 'PulseCare telehealth patient portal showing live consultation and vitals',
    imageFit: 'cover',
    featured: false,
    figmaUrl: null,
    summary:
      'Accessible virtual consultation portal streamlining prescription refills, live video visits, and everyday vitals tracking—designed thoughtfully with older adults in mind.',
    tags: ['Accessibility (WCAG)', 'UX Research', 'User Journey', 'Healthcare'],
    metrics: [
      { label: 'Standard', value: 'WCAG AA' },
      { label: 'Audience', value: 'Senior-First' },
      { label: 'Key Flow', value: '1-Tap Call' },
    ],
    caseStudy: {
      problem:
        'Virtual waiting rooms and medical portals frequently overwhelm older patients with tiny text, medical jargon, and multi-layered appointment menus—causing hesitation and missed consultations.',
      approach: [
        'Audited telehealth user journeys specifically focusing on legibility, contrast ratios, and step reduction for senior users.',
        'Elevated the next live consultation and core vitals directly to the primary card stack so no hunting is required.',
        'Crafted unmistakable primary actions ("Join Call →") paired with calm supporting metadata.',
      ],
      decisions: [
        'High-contrast text pairings and generous font sizing ensure WCAG-aligned readability.',
        'Single focal call-to-action card per appointment reduces anxiety right before a live consultation.',
        'Color-coded vital cards allow rapid comprehension without relying solely on dense tables.',
      ],
      outcome:
        'Delivered an empathetic healthcare interface designed to lower cognitive load and make virtual care approachable for every age group.',
    },
  },
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Start with the problem',
    description:
      'Before opening Figma or VS Code, I map user pain points and agree on what the product needs to solve.',
    deliverables: ['Problem Framing', 'Pain Points', 'Goals'],
  },
  {
    index: '02',
    title: 'Build systems, not one-offs',
    description:
      'Reusable Figma components, clean design tokens, and modular code so products stay consistent as they scale.',
    deliverables: ['Figma Components', 'Design Tokens', 'Modular Code'],
  },
  {
    index: '03',
    title: 'Prototype & validate',
    description:
      'Interactive flows first, edge cases tested early, and responsive layouts verified across mobile and desktop.',
    deliverables: ['Interactive Flows', 'Edge Cases', 'Responsive QA'],
  },
  {
    index: '04',
    title: 'Ship & iterate',
    description:
      'Clean handoff, real deployments (Netlify, Docker, AWS), and iterative refinement based on testing and feedback.',
    deliverables: ['Netlify', 'Docker', 'AWS'],
  },
];

export const TOOL_MARQUEE = [
  { id: 'figma', label: 'Figma' },
  { id: 'framer', label: 'Framer' },
  { id: 'sketch', label: 'Sketch' },
  { id: 'canva', label: 'Canva' },
  { id: 'github', label: 'GitHub' },
  { id: 'cursor', label: 'Cursor AI' },
  { id: 'claude', label: 'Claude' },
  { id: 'gemini', label: 'Gemini' },
  { id: 'codex', label: 'Codex' },
  { id: 'stitch', label: 'Stitch' },
  { id: 'lovable', label: 'Lovable' },
  { id: 'antigravity', label: 'Antigravity' },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Information Technology',
    institution: 'Sri Shakthi Institute of Engineering and Technology',
    location: 'Coimbatore, India',
    period: '2023 – 2027',
    badge: 'Final Year',
    score: 'CGPA: 6.99',
  },
  {
    degree: 'HSC (Higher Secondary)',
    institution: 'Government Higher Secondary School',
    location: 'Tamil Nadu, India',
    period: '2023',
    badge: 'Completed',
    score: '79.80%',
  },
];

export const ABOUT_HIGHLIGHTS = [
  { label: 'Internship', value: '1 Completed' },
  { label: 'Projects', value: '10+ Built' },
  { label: 'Graduating', value: '2027 B.Tech IT' },
  { label: 'Research', value: '1 Paper (CascadeX)' },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'cognifyz',
    index: '01',
    company: 'Cognifyz IT Solutions',
    role: 'Virtual Intern',
    mode: 'Virtual',
    summary: 'Structured design/development tasks and final project delivery.',
    details: [
      'Completed progressive milestone tasks blending front-end implementation with thoughtful interface polish.',
      'Shipped a cohesive final project deliverable meeting responsive layout and usability goals.',
    ],
  },
];

export const CORE_TOOLS_LIST = [
  'Figma',
  'React',
  'Vite',
  'Tailwind',
  'FastAPI',
  'Spring Boot',
  'MySQL',
  'MongoDB',
  'Docker',
  'Playwright',
];

export const OUTSIDE_THE_BRIEF = [
  'Stock Charting & TradingView',
  'Video Editing',
  'UI Micro-interactions',
  'AI Prototyping',
  'Competitive Coding',
];

export const RESUME_TEXT = `SANJAY MANI S
UI/UX Designer & Full-Stack Developer
sanjaymaniss23it@srishakthi.ac.in | joysanjay19@gmail.com | +91 8682969252
Portfolio: sanjaymanis.netlify.app | LinkedIn: linkedin.com/in/sanjay-mani-s-08160b373
GitHub: github.com/sanjaymaniss23it-hue | Coimbatore / Chennai, India

PROFESSIONAL SUMMARY
Final-year Information Technology student and aspiring UI/UX Designer & Full-Stack Developer skilled in Figma, wireframing, user flows, and clickable prototypes, with hands-on front-end and full-stack experience in React, HTML, CSS, JavaScript, Java, MySQL, and MongoDB. Eager to contribute to interactive digital products by applying design thinking, user research, and engineering execution to build clean, user-friendly interfaces.

CORE SKILLS
Design: Figma, UI/UX Design, Wireframing, User Flows, Clickable Prototyping, High-Fidelity Mockups, Responsive Design, Design Thinking, User Research, Usability Testing, Accessibility (WCAG)
Front-End & Technical: React, HTML, CSS, JavaScript, Java, MongoDB, MySQL, Problem Solving
Tools & AI Workflow: Framer, Sketch, Canva, GitHub, Cursor AI, Claude, Gemini, Codex, Stitch, Lovable, Antigravity

EDUCATION
B.Tech. in Information Technology — Sri Shakthi Institute of Engineering and Technology, Coimbatore (2023 – 2027) | CGPA: 6.99
HSC (Higher Secondary) — Government Higher Secondary School (2023) | 79.80%

SELECTED PROJECTS
1. Coffee Shop Menu UI Design (Figma) — Interactive mobile & kiosk ordering flow, atomic components, dynamic customization, and rapid 2-tap checkout.
2. Spotify UI/UX Redesign (Figma) — Re-architected library navigation and artist discovery loops with gestural UI.
3. AI Resume Builder (HTML, CSS, JS, Java, MySQL) — Single-page resume builder with live preview and real-time ATS keyword scoring.
4. AgriRent Mobile App (UX Concept) — Mobile-first rural equipment & labour marketplace designed for Tamil Nadu farmers.
5. PulseCare Telehealth Portal (Healthcare UX) — Accessible virtual consultation portal designed for senior patients.

ACHIEVEMENTS & INTERESTS
- Regularly solve algorithmic problems on LeetCode.
- Interests: UI/UX Design, Product Design, User Experience Research, Full-Stack Front-End Development.`;
