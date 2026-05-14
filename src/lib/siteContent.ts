export const RESUME_FILE_NAME = 'Kunj_Ghevariya_Resume.pdf';
export const RESUME_URL = `/${RESUME_FILE_NAME}`;

export const CONTACT_LINKS = {
  phoneDisplay: '+91 8200278209',
  phoneUrl: 'tel:+918200278209',
  email: 'kunj.ghevariya@gmail.com',
  emailUrl: 'mailto:kunj.ghevariya@gmail.com',
  github: 'https://github.com/Kunjghevariya',
  linkedin: 'https://linkedin.com/in/kunjghevariya',
} as const;

export const PROJECT_FILTERS = ['All', '3D', 'AI', 'Full Stack', 'Real-Time'] as const;
export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  filterCategory: Exclude<ProjectFilter, 'All'>[];
  description: string;
  image: string;
  previewUrl?: string;
  github?: string;
  githubFrontend?: string;
  githubBackend?: string;
  tech: string[];
  color: 'cyan' | 'violet' | 'amber' | 'emerald';
  featured?: boolean;
  summary: string;
  spotlight: string;
  metrics: ProjectMetric[];
  highlights: string[];
  architecture: string[];
  impact: string[];
};

export const PROJECTS: Project[] = [
  {
    id: '3daurum',
    title: '3dAURUM',
    category: '3D Jewellery SaaS Platform',
    filterCategory: ['3D', 'Full Stack'],
    description:
      'Developed and deployed a production-ready SaaS platform for interactive 3D jewellery visualization, live customization, and shareable digital catalog workflows. Built immersive browser-based experiences with Three.js and WebGL, backed by scalable Node.js services, MongoDB data models, and AWS delivery infrastructure.',
    image:
      'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232732/Screenshot_2026-04-03_at_9.36.43_PM_ag083o.png',
    previewUrl: 'https://threedaurum.onrender.com',
    github: 'https://github.com/Kunjghevariya/3daurum',
    tech: ['React.js', 'Three.js', 'Node.js', 'MongoDB', 'AWS', 'WebSockets', 'GLTF', 'DRACO'],
    color: 'cyan',
    featured: true,
    summary:
      'Interactive 3D commerce platform with real-time customization, optimized rendering, and scalable catalog delivery.',
    spotlight: 'A production SaaS build that combines 3D rendering, commerce workflows, and performance engineering.',
    metrics: [
      { label: 'Experience', value: '3D SaaS' },
      { label: 'Optimization', value: 'GLTF + DRACO' },
      { label: 'Delivery', value: 'AWS CDN' },
    ],
    highlights: [
      'Created real-time product customization and browser-based 3D previews for jewellery catalog exploration.',
      'Compressed and optimized 3D assets with GLTF and DRACO for faster rendering on a wider range of devices.',
      'Supported shareable catalog experiences and embedded product workflows for digital sales conversations.',
    ],
    architecture: [
      'React and Three.js for immersive product viewing and interactive scene control.',
      'Node.js and MongoDB services for product data, customization logic, and scalable API delivery.',
      'AWS S3 and CDN infrastructure for asset hosting, low-latency distribution, and reliable media delivery.',
    ],
    impact: [
      'Balanced visual polish with practical SaaS delivery requirements.',
      'Improved load behavior for media-heavy product pages.',
      'Enabled a smoother handoff from product discovery to sales-ready sharing.',
    ],
  },
  {
    id: 'mybot',
    title: 'MyBot',
    category: 'AI Chatbot (Mistral-7B Fine-Tuned)',
    filterCategory: ['AI'],
    description:
      'Built an AI chatbot by fine-tuning Mistral-7B with LoRA on custom datasets, then deployed the model behind a FastAPI service. The project covered the end-to-end model lifecycle from tuning and evaluation to API delivery and UI integration.',
    image: 'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232723/1758474992401_l2dusk.jpg',
    github: 'https://github.com/Kunjghevariya/LLM-finetune-mistral',
    tech: ['React.js', 'FastAPI', 'PyTorch', 'Hugging Face', 'LoRA', 'LLM'],
    color: 'violet',
    summary:
      'Fine-tuned conversational AI stack with custom training, model serving, and a clean product-facing chat flow.',
    spotlight: 'Hands-on LLM fine-tuning and deployment experience, not just prompt-layer integration.',
    metrics: [
      { label: 'Base Model', value: 'Mistral-7B' },
      { label: 'Method', value: 'LoRA' },
      { label: 'Serving', value: 'FastAPI' },
    ],
    highlights: [
      'Fine-tuned Mistral-7B on custom data to generate more context-aware responses.',
      'Built the inference and serving pipeline with FastAPI for direct application integration.',
      'Worked across training, deployment, and frontend delivery to turn the model into a usable product.',
    ],
    architecture: [
      'PyTorch and Hugging Face workflows for model training and fine-tuning.',
      'FastAPI backend for inference endpoints, request orchestration, and deployment readiness.',
      'Frontend chat experience for testing response quality and user interaction flows.',
    ],
    impact: [
      'Strengthened end-to-end AI engineering skills across both model and product layers.',
      'Created a practical blueprint for future RAG and LLM application work.',
      'Demonstrated how custom model tuning can support more domain-aware interactions.',
    ],
  },
  {
    id: 'stock-app',
    title: 'Stock Market Portfolio App',
    category: 'Finance Dashboard',
    filterCategory: ['Full Stack'],
    description:
      'Developed a full-stack stock market tracking platform for monitoring live stock data, managing portfolios, and analyzing market trends. Combined a responsive React interface with scalable backend services built on Node.js, Express.js, and MongoDB.',
    image:
      'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232732/Screenshot_2026-04-03_at_9.36.55_PM_w1aqyw.png',
    previewUrl: 'https://stockmarketportfolioo.netlify.app',
    githubFrontend: 'https://github.com/Kunjghevariya/stockmarket-frontend',
    githubBackend: 'https://github.com/Kunjghevariya/stockmarket-portfolio-backend',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    color: 'amber',
    summary:
      'Responsive finance dashboard for portfolio tracking, market monitoring, and day-to-day decision support.',
    spotlight: 'A practical full-stack product focused on clear UI and dependable data flow.',
    metrics: [
      { label: 'Domain', value: 'Fintech UI' },
      { label: 'Stack', value: 'MERN' },
      { label: 'Focus', value: 'Portfolio Insights' },
    ],
    highlights: [
      'Delivered a responsive dashboard for tracking portfolio positions and stock activity.',
      'Built backend services to organize market data and maintain user portfolio state.',
      'Focused the interface on fast scanning, readable insights, and easy daily use.',
    ],
    architecture: [
      'React and Tailwind CSS frontend designed for responsive analytics views.',
      'Express APIs and MongoDB persistence for portfolio, watchlist, and market-related data.',
      'Separation between frontend and backend repositories for clearer deployment and iteration.',
    ],
    impact: [
      'Turned raw stock data into a more usable decision dashboard.',
      'Improved portfolio monitoring through cleaner state management and UI structure.',
      'Showcased practical product thinking beyond CRUD implementation.',
    ],
  },
  {
    id: 'truth-or-dare',
    title: 'Truth or Dare',
    category: 'Multiplayer Game',
    filterCategory: ['Real-Time', 'Full Stack'],
    description:
      'Developed a real-time multiplayer mobile game featuring private rooms, live chat, and interactive truth-or-dare gameplay. Used Socket.io for low-latency communication and MongoDB-backed session management to keep game flow smooth across players.',
    image:
      'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232734/Screenshot_2026-04-03_at_9.36.24_PM_nunlwy.png',
    previewUrl: 'https://truthndare.netlify.app',
    githubFrontend: 'https://github.com/Kunjghevariya/TruthNDare',
    githubBackend: 'https://github.com/Kunjghevariya/TruthNdare-backend',
    tech: ['React Native', 'Socket.io', 'Node.js', 'MongoDB'],
    color: 'emerald',
    summary:
      'Real-time multiplayer game system with private rooms, live chat, and synchronized session flow.',
    spotlight: 'Realtime interaction, room logic, and player state management working together in one social product.',
    metrics: [
      { label: 'Realtime', value: 'Socket.io' },
      { label: 'Platform', value: 'Mobile' },
      { label: 'Feature', value: 'Private Rooms' },
    ],
    highlights: [
      'Built room-based multiplayer gameplay with synchronized prompts and player interactions.',
      'Added live chat and session state handling to keep the experience fluid and social.',
      'Managed gameplay and user session data with a backend designed for quick turn-based updates.',
    ],
    architecture: [
      'React Native frontend for mobile gameplay and chat interactions.',
      'Socket.io communication layer for room events, player state, and low-latency updates.',
      'Node.js and MongoDB backend for persistence and game session coordination.',
    ],
    impact: [
      'Demonstrated real-time product architecture in a fun, social environment.',
      'Improved reliability of synchronized gameplay between multiple participants.',
      'Strengthened event-driven backend and session management skills.',
    ],
  },
  {
    id: 'italk',
    title: 'iTalk',
    category: 'Real-Time Walkie-Talkie App',
    filterCategory: ['Real-Time'],
    description:
      'Built a push-to-talk mobile communication app enabling instant low-latency voice communication with WebRTC. Added a PIN-based friend system, push notifications, and background-friendly communication flows to support quick user connectivity.',
    image: 'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232721/1751569465297_ttzjtn.jpg',
    githubFrontend: 'https://github.com/Kunjghevariya/iTalk',
    githubBackend: 'https://github.com/Kunjghevariya/walkie-backend',
    tech: ['React Native', 'WebRTC', 'Socket.io', 'Node.js', 'Express.js'],
    color: 'cyan',
    summary:
      'Low-latency voice communication product built around WebRTC, realtime signaling, and mobile-first workflows.',
    spotlight: 'A direct communication product focused on speed, presence, and always-on usability.',
    metrics: [
      { label: 'Communication', value: 'Voice First' },
      { label: 'Transport', value: 'WebRTC' },
      { label: 'Network', value: 'Low Latency' },
    ],
    highlights: [
      'Created push-to-talk voice communication with fast signaling and user-friendly interaction patterns.',
      'Added a PIN-based friend system to simplify connection setup and repeat use.',
      'Integrated notifications and background support for a more dependable mobile experience.',
    ],
    architecture: [
      'React Native mobile client for voice interactions and contact workflows.',
      'WebRTC media layer supported by Socket.io signaling and backend orchestration.',
      'Node.js and Express services for session coordination and supporting APIs.',
    ],
    impact: [
      'Improved hands-on experience with real-time media systems.',
      'Focused on reducing user friction in direct communication flows.',
      'Combined signaling, presence, and device behavior into a cohesive app experience.',
    ],
  },
  {
    id: 'smart-home',
    title: 'Smart Home Automation Dashboard',
    category: 'IoT Dashboard',
    filterCategory: ['Real-Time', 'Full Stack'],
    description:
      'Designed and developed a smart home automation platform for monitoring and controlling IoT devices in real time. Implemented adaptive fan speed, smart lighting, voice assistant integration, ESP32-CAM face unlock, and WebSocket-based live monitoring with Firebase notifications.',
    image:
      'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232734/Screenshot_2026-04-03_at_9.35.30_PM_tlado1.png',
    previewUrl: 'https://smartx-nexus-main-git-main-kunjghevariyas-projects.vercel.app',
    github: 'https://github.com/Kunjghevariya/smartx-nexus-main.git',
    tech: ['MERN Stack', 'React Native', 'ESP32', 'WebSockets', 'Firebase', 'IoT'],
    color: 'violet',
    summary:
      'Connected IoT control system with automation logic, realtime monitoring, and device-aware mobile workflows.',
    spotlight: 'A full-stack IoT build that blends sensors, automation logic, and live user control.',
    metrics: [
      { label: 'Devices', value: 'ESP32' },
      { label: 'Sync', value: 'WebSockets' },
      { label: 'Alerts', value: 'Firebase' },
    ],
    highlights: [
      'Built a dashboard for live monitoring and direct control of smart home devices.',
      'Implemented automation flows for fan speed, lighting, and voice-assisted control.',
      'Added face unlock and notification systems to connect hardware events with user-facing feedback.',
    ],
    architecture: [
      'MERN-based application layer for dashboards, state updates, and backend coordination.',
      'ESP32 hardware integration for sensor and actuator control in the home environment.',
      'WebSocket monitoring and Firebase notifications for live updates and alert delivery.',
    ],
    impact: [
      'Bridged frontend, backend, and embedded systems in one connected experience.',
      'Demonstrated practical IoT orchestration with real-time visibility.',
      'Expanded product thinking into hardware-aware automation workflows.',
    ],
  },
];

export type ExperienceItem = {
  id: string;
  label: 'Experience' | 'Education' | 'Certification';
  period: string;
  title: string;
  organization: string;
  meta: string;
  summary: string;
  highlights: string[];
  stack?: string[];
  colorClasses: {
    border: string;
    badge: string;
    dot: string;
    glow: string;
  };
};

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'staycold',
    label: 'Experience',
    period: '2025 - 2026',
    title: 'AI + Full Stack Developer',
    organization: 'Staycold Solution',
    meta: 'MERN Stack, Next.js, FastAPI, AWS, Docker',
    summary:
      'Worked on scalable AI-powered SaaS applications spanning frontend delivery, backend services, AI integrations, and deployment workflows.',
    highlights: [
      'Built user-focused interfaces with React.js and Next.js alongside secure REST APIs using Node.js, Express.js, and MongoDB.',
      'Integrated RAG-based chatbots, LangChain workflows, vector databases, and LLM APIs for customer support and business automation.',
      'Implemented WebRTC, WebSockets, and Socket.io systems to support AI voice assistants and low-latency communication experiences.',
      'Managed Docker, AWS EC2, S3, Nginx, and CI/CD pipelines to keep delivery reliable and production-ready.',
    ],
    stack: ['MERN', 'Next.js', 'FastAPI', 'LangChain', 'Vector DBs', 'AWS', 'Docker'],
    colorClasses: {
      border: 'border-cyan-400/50',
      badge: 'text-cyan-300',
      dot: 'bg-cyan-400',
      glow: 'shadow-[0_0_24px_rgba(34,211,238,0.18)]',
    },
  },
  {
    id: 'ppsu',
    label: 'Education',
    period: 'June 2023 - May 2027',
    title: 'Bachelor of Technology - Computer Engineering',
    organization: 'P. P. Savani University, Surat',
    meta: 'Surat, Gujarat, India',
    summary:
      'Building strong CS fundamentals while applying them through full-stack, AI, realtime, and IoT projects.',
    highlights: [
      'Relevant coursework includes Data Structures, Analysis of Algorithms, Operating Systems, Computer Networks, and Software Engineering.',
      'Additional focus areas include Data Systems, Cloud Computing and Applications, Information Security, and Internet of Things.',
      'Academic work directly supports practical engineering across backend systems, cloud deployment, and product architecture.',
    ],
    stack: ['Data Structures', 'Algorithms', 'Operating Systems', 'Networks', 'Cloud', 'IoT'],
    colorClasses: {
      border: 'border-violet-400/50',
      badge: 'text-violet-300',
      dot: 'bg-violet-400',
      glow: 'shadow-[0_0_24px_rgba(167,139,250,0.18)]',
    },
  },
  {
    id: 'aws-academy',
    label: 'Certification',
    period: '2025',
    title: 'AWS Academy Graduate Certifications',
    organization: 'Amazon Web Services',
    meta: 'Cloud Foundations, Machine Learning Foundations, Generative AI Foundations',
    summary:
      'Formal training across cloud fundamentals and applied AI concepts that support production-oriented engineering work.',
    highlights: [
      'Completed AWS Academy Cloud Foundations for core cloud service understanding.',
      'Added Machine Learning Foundations and Generative AI Foundations to strengthen practical AI delivery skills.',
      'Improved the ability to connect infrastructure decisions with model-serving and application needs.',
    ],
    stack: ['AWS', 'Cloud Foundations', 'Machine Learning', 'Generative AI'],
    colorClasses: {
      border: 'border-amber-500/50',
      badge: 'text-amber-300',
      dot: 'bg-amber-500',
      glow: 'shadow-[0_0_24px_rgba(245,158,11,0.18)]',
    },
  },
  {
    id: 'coursera-android',
    label: 'Certification',
    period: '2023',
    title: 'Android App Development Specialization',
    organization: 'Coursera / Vanderbilt University',
    meta: 'Android architecture, app components, IPC, services, and maintainable app design',
    summary:
      'Strengthened mobile engineering fundamentals through structured Android architecture and component-level specialization.',
    highlights: [
      'Completed coursework covering Android services, local IPC, content providers, intents, activities, and broadcast receivers.',
      'Finished capstone work focused on applying Android app development concepts in a maintainable way.',
      'Built stronger instincts for modular mobile design and long-term application maintainability.',
    ],
    stack: ['Android', 'App Components', 'Architecture', 'Maintainability'],
    colorClasses: {
      border: 'border-emerald-400/50',
      badge: 'text-emerald-300',
      dot: 'bg-emerald-400',
      glow: 'shadow-[0_0_24px_rgba(74,222,128,0.18)]',
    },
  },
];

export type BlogPost = {
  id: string;
  title: string;
  eyebrow: string;
  readTime: string;
  excerpt: string;
  summary: string;
  accent: 'cyan' | 'violet' | 'amber';
  content: string[];
  takeaways: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'ai-full-stack-delivery',
    title: 'Shipping AI Features That Still Feel Like Product Work',
    eyebrow: 'AI + Full Stack Notes',
    readTime: '5 min read',
    excerpt:
      'RAG, LLM APIs, and agent workflows only help when the surrounding product experience is reliable, clear, and fast.',
    summary:
      'How I think about AI delivery as a product engineering problem, not just a model integration task.',
    accent: 'cyan',
    content: [
      'When AI features fail in production, the problem usually is not the model alone. The weak points are often around prompt orchestration, latency, retrieval quality, empty states, and unclear UI feedback.',
      'My preferred approach is to treat AI like any other production subsystem. That means clean backend boundaries, clear fallbacks, retrieval strategies that can be inspected, and interfaces that communicate confidence without overwhelming the user.',
      'The result is a more trustworthy product. Users care less about which model is running and more about whether the feature consistently helps them finish the task they came for.',
    ],
    takeaways: [
      'Design the user flow before wiring the model.',
      'Build fallback behavior for latency and weak answers.',
      'Make retrieval, context, and output quality observable.',
    ],
  },
  {
    id: 'realtime-systems',
    title: 'What Real-Time Apps Need Beyond a Working Socket Connection',
    eyebrow: 'Realtime Systems',
    readTime: '4 min read',
    excerpt:
      'Low latency matters, but presence, reconnection behavior, and state recovery are what make a realtime app actually usable.',
    summary:
      'A quick field note on the engineering details that make realtime products feel dependable instead of fragile.',
    accent: 'violet',
    content: [
      'A realtime demo can feel impressive with just live updates, but shipping a reliable product takes more than that. Presence, reconnection, duplicate event handling, and synchronized state all shape the real user experience.',
      'In projects involving WebRTC, WebSockets, and Socket.io, I focus heavily on what happens when conditions are imperfect. Devices go offline, rooms get crowded, and users expect the system to recover without explanation.',
      'That is why I like treating realtime architecture as a trust problem. If the app reconnects well, preserves context, and stays predictable, the technology fades into the background and the experience starts to feel natural.',
    ],
    takeaways: [
      'Engineer for reconnects, not only for the happy path.',
      'Keep server and client state synchronization explicit.',
      'Measure success by continuity, not just raw speed.',
    ],
  },
  {
    id: '3d-performance',
    title: 'Making 3D Web Experiences Feel Fast Enough to Explore',
    eyebrow: '3D Product Performance',
    readTime: '4 min read',
    excerpt:
      'Great 3D interfaces need more than visuals. Asset strategy, compression, and delivery choices decide whether people keep exploring.',
    summary:
      'Notes from building 3D browser experiences where performance matters as much as presentation.',
    accent: 'amber',
    content: [
      'Interactive 3D products invite exploration, but they also create more ways to lose the user if the experience feels heavy. Large assets, blocking loads, and slow rendering can erase the value of the idea before the interface has a chance to shine.',
      'I usually start by reducing asset cost early. Compression, delivery strategy, and device-aware rendering choices create more room for good interaction design later.',
      'The best 3D experiences are the ones that stop feeling like tech demos. When performance is under control, the product can finally behave like a product instead of a showcase.',
    ],
    takeaways: [
      'Optimize asset weight before polishing surface detail.',
      'Think about mobile and mid-range devices from day one.',
      'Treat rendering speed as part of the product experience.',
    ],
  },
];
