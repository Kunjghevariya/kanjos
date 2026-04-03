import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, X } from 'lucide-react';
import { soundEngine } from '../../lib/sounds';

const FILTERS = ['All', '3D', 'AI', 'Full Stack', 'Real-Time'];
type ProjectFilter = (typeof FILTERS)[number];

type Project = {
  id: string;
  title: string;
  category: string;
  filterCategory: string[];
  description: string;
  image: string;
  previewUrl?: string;
  github?: string;
  githubFrontend?: string;
  githubBackend?: string;
  tech: string[];
  color: string;
  featured?: boolean;
  summary: string;
};

const PROJECTS: Project[] = [
  {
    id: '3daurum',
    title: '3dAURUM',
    category: '3D Jewellery SaaS Platform',
    filterCategory: ['3D', 'Full Stack'],
    description: 'Built a SaaS platform for interactive 3D jewellery visualization with real-time customization and live sales features. Developed a scalable backend architecture using Node.js, MongoDB, and AWS (S3 + CDN). Optimized 3D models using GLTF + DRACO compression, improving load speed and performance. Enabled real-time collaboration and dynamic customization features. Implemented analytics tracking for user engagement insights. Created shareable 3D catalogues for seamless product embedding and digital sales.',
    image: 'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232732/Screenshot_2026-04-03_at_9.36.43_PM_ag083o.png',
    previewUrl: 'https://threedaurum.onrender.com',
    github: 'https://github.com/Kunjghevariya/3daurum',
    tech: ['React.js', 'Three.js', 'Node.js', 'MongoDB', 'AWS', 'WebSockets', 'GLTF', 'DRACO'],
    color: 'cyan',
    featured: true,
    summary: 'Interactive 3D commerce platform with real-time customization and scalable infrastructure.'
  },
  {
    id: 'mybot',
    title: 'MyBot',
    category: 'AI Chatbot (Mistral-7B)',
    filterCategory: ['AI'],
    description: 'Fine-tuned Mistral-7B using LoRA for efficient, context-aware responses. Built full AI pipeline from training to deployment. Developed modern chat UI and deployed backend using FastAPI.',
    image: 'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232723/1758474992401_l2dusk.jpg',
    github: 'https://github.com/Kunjghevariya/LLM-finetune-mistral',
    tech: ['React.js', 'FastAPI', 'PyTorch', 'Hugging Face', 'LoRA'],
    color: 'violet',
    summary: 'Fine-tuned conversational AI stack with custom training and a clean chat experience.'
  },
  {
    id: 'stock-app',
    title: 'Stock Market Portfolio App',
    category: 'Finance Dashboard',
    filterCategory: ['Full Stack'],
    description: 'Built real-time stock tracking and portfolio analysis system. Designed responsive UI and RESTful backend services.',
    image: 'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232732/Screenshot_2026-04-03_at_9.36.55_PM_w1aqyw.png',
    previewUrl: 'https://stockmarketportfolioo.netlify.app',
    githubFrontend: 'https://github.com/Kunjghevariya/stockmarket-frontend',
    githubBackend: 'https://github.com/Kunjghevariya/stockmarket-portfolio-backend',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    color: 'amber',
    summary: 'Responsive finance dashboard for tracking market performance and portfolio insights.'
  },
  {
    id: 'truth-or-dare',
    title: 'Truth or Dare',
    category: 'Multiplayer Game',
    filterCategory: ['Real-Time', 'Full Stack'],
    description: 'Developed real-time multiplayer game with chat and private rooms. Implemented WebSocket-based communication.',
    image: 'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232734/Screenshot_2026-04-03_at_9.36.24_PM_nunlwy.png',
    previewUrl: 'https://truthndare.netlify.app',
    githubFrontend: 'https://github.com/Kunjghevariya/TruthNDare',
    githubBackend: 'https://github.com/Kunjghevariya/TruthNdare-backend',
    tech: ['React Native', 'Socket.io', 'Node.js', 'MongoDB'],
    color: 'emerald',
    summary: 'Real-time multiplayer game system with live chat, rooms, and persistent session flow.'
  },
  {
    id: 'italk',
    title: 'iTalk',
    category: 'Real-Time Walkie-Talkie App',
    filterCategory: ['Real-Time'],
    description: 'Built low-latency voice communication app using WebRTC. Added PIN-based friend system and push notifications.',
    image: 'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232721/1751569465297_ttzjtn.jpg',
    githubFrontend: 'https://github.com/Kunjghevariya/iTalk',
    githubBackend: 'https://github.com/Kunjghevariya/walkie-backend',
    tech: ['React Native', 'WebRTC', 'Socket.io', 'Node.js', 'Express.js'],
    color: 'cyan',
    summary: 'Low-latency voice communication product built around WebRTC and realtime signaling.'
  },
  {
    id: 'smart-home',
    title: 'Smart Home Automation',
    category: 'IoT Dashboard',
    filterCategory: ['Real-Time', 'Full Stack'],
    description: 'Developed IoT-based smart home system with automation logic. Integrated real-time updates, voice assistant, and face unlock.',
    image: 'https://res.cloudinary.com/dqp45rfrn/image/upload/v1775232734/Screenshot_2026-04-03_at_9.35.30_PM_tlado1.png',
    previewUrl: 'https://smartx-nexus-main-git-main-kunjghevariyas-projects.vercel.app',
    github: 'https://github.com/Kunjghevariya/smartx-nexus-main.git',
    tech: ['MERN Stack', 'React Native', 'ESP32', 'WebSockets', 'Firebase'],
    color: 'violet',
    summary: 'Connected IoT control system with automation, live monitoring, and smart device flows.'
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = useMemo(
    () => PROJECTS.filter((project) => activeFilter === 'All' || project.filterCategory.includes(activeFilter)),
    [activeFilter],
  );

  return (
    <section id="projects" className="relative min-h-screen py-24 z-10">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-amber-500" />
            <h2 className="text-amber-500 font-mono tracking-widest uppercase text-sm">System.Deployments</h2>
          </div>
          
          {/* Filter Tags */}
          <div className="flex flex-wrap gap-3">
            {FILTERS.map(filter => (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  setActiveFilter(filter);
                  soundEngine.playClick();
                }}
                className={`interactive px-4 py-2 rounded-full font-mono text-xs transition-all duration-300 ${
                  activeFilter === filter 
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.3)]' 
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:border-white/30 hover:text-slate-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
                onClick={() => setSelectedProject(project)}
                className={`interactive group cursor-none relative h-[400px] rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-cyan-400/50 transition-all ${project.featured ? 'md:col-span-2 lg:col-span-2 ring-1 ring-cyan-400/30' : ''}`}
              >
              {project.featured && (
                <div className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3 py-1 bg-cyan-500/20 border border-cyan-400/50 rounded-full backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">Featured Showcase</span>
                </div>
              )}
              
              {/* Futuristic Scanning Line */}
              <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden rounded-2xl">
                <div className="w-full h-[2px] bg-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.8)] absolute top-0 -translate-y-full group-hover:animate-[scan_2s_ease-in-out_infinite]" />
              </div>

              <img 
                src={project.image} 
                alt={project.title} 
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="mb-2 text-xs font-mono tracking-widest uppercase text-slate-400">{project.category}</div>
                <h3 className="text-2xl font-display font-bold text-white mb-4">{project.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map(t => (
                    <span key={t} className="text-xs px-2 py-1 rounded bg-white/10 text-slate-300 backdrop-blur-md">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[150] bg-slate-950/90 backdrop-blur-xl"
          >
            <div className="flex h-full items-center justify-center px-4 py-4 md:px-8 md:py-8">
              <motion.div
                initial={{ y: 50, scale: 0.95 }}
                animate={{ y: 0, scale: 1 }}
                exit={{ y: 50, scale: 0.95 }}
                onClick={(event) => event.stopPropagation()}
                className="relative max-h-full w-full max-w-6xl overflow-y-auto rounded-[2rem] border border-white/20 bg-slate-950/95 shadow-2xl lg:h-[calc(100vh-4rem)] lg:overflow-hidden"
              >
                <button 
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="interactive absolute right-4 top-4 z-30 rounded-full bg-slate-950/70 p-2 text-white transition-colors hover:bg-white/20 md:right-6 md:top-6"
                >
                  <X size={24} />
                </button>

                <div className="grid grid-cols-1 lg:h-full lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
                  <div className="relative lg:h-full">
                    <div className="absolute inset-0">
                      <img 
                        src={selectedProject.image} 
                        alt={selectedProject.title} 
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/10" />
                    </div>

                    <div className="relative flex min-h-[320px] flex-col justify-between p-6 md:min-h-[360px] md:p-8 lg:h-full">
                      <div className="flex flex-wrap items-center gap-3 pr-12">
                        <span className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs font-mono uppercase tracking-[0.28em] text-slate-300 backdrop-blur-md">
                          {selectedProject.category}
                        </span>
                        {selectedProject.previewUrl ? (
                          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-mono uppercase tracking-[0.28em] text-emerald-300 backdrop-blur-md">
                            Live demo available
                          </span>
                        ) : null}
                      </div>

                      <div>
                        <h2 className="max-w-lg text-4xl font-display font-bold text-white md:text-5xl">
                          {selectedProject.title}
                        </h2>
                        <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300 md:text-lg">
                          {selectedProject.summary}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:h-full lg:overflow-y-auto">
                    <div className="p-6 md:p-8 lg:p-10">
                      <div className="mb-8 flex flex-wrap gap-3">
                        {selectedProject.previewUrl && (
                          <a 
                            href={selectedProject.previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="interactive inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 font-bold text-slate-950 transition-colors hover:bg-cyan-400"
                          >
                            <ExternalLink size={18} /> Live Demo
                          </a>
                        )}
                        {selectedProject.github && (
                          <a 
                            href={selectedProject.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="interactive inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-white transition-colors hover:bg-white/10"
                          >
                            <Github size={18} /> Source Code
                          </a>
                        )}
                        {selectedProject.githubFrontend && (
                          <a 
                            href={selectedProject.githubFrontend}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="interactive inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-white transition-colors hover:bg-white/10"
                          >
                            <Github size={18} /> Frontend Code
                          </a>
                        )}
                        {selectedProject.githubBackend && (
                          <a 
                            href={selectedProject.githubBackend}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="interactive inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-white transition-colors hover:bg-white/10"
                          >
                            <Github size={18} /> Backend Code
                          </a>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
                        <div className="space-y-8">
                          <div>
                            <h4 className="mb-4 text-xl font-bold text-white">Project Overview</h4>
                            <p className="text-base leading-relaxed text-slate-300 md:text-lg">
                              {selectedProject.description}
                            </p>
                          </div>

                          <div>
                            <h4 className="mb-4 text-xl font-bold text-white">Delivery Highlights</h4>
                            <div className="space-y-3">
                              {getProjectHighlights(selectedProject.description).map((highlight) => (
                                <div
                                  key={highlight}
                                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-4"
                                >
                                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                                  <span className="text-base text-slate-300">{highlight}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="mb-4 text-xl font-bold text-white">Focus Areas</h4>
                            <div className="flex flex-wrap gap-3">
                              {selectedProject.filterCategory.map((category) => (
                                <span
                                  key={category}
                                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-mono text-slate-300"
                                >
                                  {category}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-6">
                            <h4 className="mb-4 text-sm font-mono uppercase tracking-[0.28em] text-slate-500">Technology Stack</h4>
                            <div className="flex flex-col gap-3">
                              {selectedProject.tech.map((tech) => (
                                <div key={tech} className="rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-slate-200">
                                  {tech}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function getProjectHighlights(description: string) {
  return description
    .split('.')
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .slice(0, 4);
}
