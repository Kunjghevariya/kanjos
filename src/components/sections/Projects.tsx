import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { soundEngine } from '../../lib/sounds';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type Project,
  type ProjectFilter,
} from '../../lib/siteContent';

const COLOR_ACCENTS = {
  cyan: {
    ring: 'ring-cyan-400/30',
    badge: 'text-cyan-300',
    border: 'hover:border-cyan-400/50',
    glow: 'bg-cyan-400/50',
  },
  violet: {
    ring: 'ring-violet-400/30',
    badge: 'text-violet-300',
    border: 'hover:border-violet-400/50',
    glow: 'bg-violet-400/50',
  },
  amber: {
    ring: 'ring-amber-500/30',
    badge: 'text-amber-300',
    border: 'hover:border-amber-500/50',
    glow: 'bg-amber-500/50',
  },
  emerald: {
    ring: 'ring-emerald-400/30',
    badge: 'text-emerald-300',
    border: 'hover:border-emerald-400/50',
    glow: 'bg-emerald-400/50',
  },
} as const;

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [isDesktopModal, setIsDesktopModal] = useState(false);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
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

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const syncViewport = () => {
      setIsDesktopModal(mediaQuery.matches);
    };

    syncViewport();
    mediaQuery.addEventListener('change', syncViewport);

    return () => {
      mediaQuery.removeEventListener('change', syncViewport);
    };
  }, []);

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter(
        (project) => activeFilter === 'All' || project.filterCategory.includes(activeFilter)
      ),
    [activeFilter]
  );

  return (
    <section id="projects" className="relative z-10 min-h-screen py-24">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-amber-500" />
              <h2 className="font-mono text-sm tracking-widest text-amber-500 uppercase">
                System.Deployments
              </h2>
            </div>
            <h3 className="font-display text-4xl font-bold text-white md:text-5xl">
              Product builds with
              <span className="block bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-500 bg-clip-text text-transparent">
                stronger context, architecture, and outcomes
              </span>
            </h3>
            <p className="mt-5 text-base leading-relaxed text-slate-400 md:text-lg">
              A more detailed look at the systems, decisions, and delivery focus behind each
              project without changing the existing visual language of the portfolio.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {PROJECT_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  setActiveFilter(filter);
                  soundEngine.playClick();
                }}
                className={`interactive rounded-full px-4 py-2 font-mono text-xs transition-all duration-300 ${
                  activeFilter === filter
                    ? 'border border-cyan-400/50 bg-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                    : 'border border-white/10 bg-white/5 text-slate-400 hover:border-white/30 hover:text-slate-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const accent = COLOR_ACCENTS[project.color];

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4, type: 'spring', bounce: 0.25 }}
                  onClick={() => setSelectedProject(project)}
                  className={`interactive group glass-panel relative min-h-[440px] cursor-none overflow-hidden rounded-[1.8rem] border border-white/10 transition-all ${accent.border} ${project.featured ? `ring-1 ${accent.ring} md:col-span-2 lg:col-span-2` : ''}`}
                >
                  {project.featured ? (
                    <div className="absolute top-4 right-4 z-20 flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/20 px-3 py-1 backdrop-blur-md">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                      <span className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
                        Featured Showcase
                      </span>
                    </div>
                  ) : null}

                  <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[1.8rem]">
                    <div
                      className={`absolute top-0 h-[2px] w-full -translate-y-full ${accent.glow} shadow-[0_0_15px_rgba(255,255,255,0.18)] group-hover:animate-[scan_2s_ease-in-out_infinite]`}
                    />
                  </div>

                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover opacity-30 transition-all duration-500 group-hover:scale-105 group-hover:opacity-45"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/10" />

                  <div className="relative z-20 flex h-full flex-col justify-between p-7 md:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-mono text-xs tracking-[0.28em] text-slate-400 uppercase">
                          {project.category}
                        </div>
                        <h3 className="font-display mt-3 text-2xl font-bold text-white md:text-3xl">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="mt-1 h-5 w-5 text-slate-500 transition-colors group-hover:text-white" />
                    </div>

                    <div className="space-y-5">
                      <p className={`font-mono text-[11px] tracking-[0.26em] uppercase ${accent.badge}`}>
                        {project.spotlight}
                      </p>
                      <p className="text-sm leading-relaxed text-slate-300 md:text-base">
                        {project.summary}
                      </p>

                      <div className="grid grid-cols-3 gap-3">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-2xl border border-white/10 bg-black/20 px-3 py-3 backdrop-blur-md"
                          >
                            <div className="text-lg font-semibold text-white">{metric.value}</div>
                            <div className="mt-1 text-[11px] tracking-[0.22em] text-slate-500 uppercase">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 backdrop-blur-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[150] bg-slate-950/90 backdrop-blur-xl"
          >
            <div className="flex h-full items-center justify-center px-4 py-4 md:px-8 md:py-8">
              <motion.div
                data-lenis-prevent-wheel
                initial={{ y: 50, scale: 0.95 }}
                animate={{ y: 0, scale: 1 }}
                exit={{ y: 50, scale: 0.95 }}
                onClick={(event) => event.stopPropagation()}
                onWheelCapture={(event) => {
                  if (!isDesktopModal) {
                    return;
                  }

                  const rightPanel = event.currentTarget.querySelector<HTMLElement>(
                    '[data-project-modal-scroll="true"]'
                  );

                  if (!rightPanel) {
                    return;
                  }

                  if (rightPanel.contains(event.target as Node)) {
                    return;
                  }

                  const maxScrollTop = rightPanel.scrollHeight - rightPanel.clientHeight;
                  if (maxScrollTop <= 0) {
                    event.preventDefault();
                    return;
                  }

                  rightPanel.scrollTop = Math.max(
                    0,
                    Math.min(maxScrollTop, rightPanel.scrollTop + event.deltaY)
                  );
                  event.preventDefault();
                }}
                className="relative max-h-full w-full max-w-6xl overflow-y-auto overscroll-contain rounded-[2rem] border border-white/20 bg-slate-950/95 shadow-2xl lg:h-[calc(100vh-4rem)] lg:overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="interactive absolute top-4 right-4 z-30 rounded-full bg-slate-950/70 p-2 text-white transition-colors hover:bg-white/20 md:top-6 md:right-6"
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

                    <div className="relative flex min-h-[340px] flex-col justify-between p-6 md:min-h-[380px] md:p-8 lg:h-full">
                      <div className="flex flex-wrap items-center gap-3 pr-12">
                        <span className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 font-mono text-xs tracking-[0.28em] text-slate-300 uppercase backdrop-blur-md">
                          {selectedProject.category}
                        </span>
                        {selectedProject.previewUrl ? (
                          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 font-mono text-xs tracking-[0.28em] text-emerald-300 uppercase backdrop-blur-md">
                            Live demo available
                          </span>
                        ) : null}
                      </div>

                      <div>
                        <p className="mb-4 font-mono text-xs tracking-[0.28em] text-cyan-300 uppercase">
                          {selectedProject.spotlight}
                        </p>
                        <h2 className="font-display max-w-lg text-4xl font-bold text-white md:text-5xl">
                          {selectedProject.title}
                        </h2>
                        <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300 md:text-lg">
                          {selectedProject.summary}
                        </p>

                        <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
                          {selectedProject.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-4 backdrop-blur-md"
                            >
                              <div className="text-lg font-semibold text-white">{metric.value}</div>
                              <div className="mt-1 text-[11px] tracking-[0.22em] text-slate-500 uppercase">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    data-project-modal-scroll="true"
                    data-lenis-prevent-wheel
                    tabIndex={0}
                    className="lg:h-full lg:overflow-y-auto lg:overscroll-contain"
                  >
                    <div className="p-6 md:p-8 lg:p-10">
                      <div className="mb-8 flex flex-wrap gap-3">
                        {selectedProject.previewUrl ? (
                          <a
                            href={selectedProject.previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="interactive inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 font-bold text-slate-950 transition-colors hover:bg-cyan-400"
                          >
                            <ExternalLink size={18} /> Live Demo
                          </a>
                        ) : null}
                        {selectedProject.github ? (
                          <a
                            href={selectedProject.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="interactive inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-white transition-colors hover:bg-white/10"
                          >
                            <Github size={18} /> Source Code
                          </a>
                        ) : null}
                        {selectedProject.githubFrontend ? (
                          <a
                            href={selectedProject.githubFrontend}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="interactive inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-white transition-colors hover:bg-white/10"
                          >
                            <Github size={18} /> Frontend Code
                          </a>
                        ) : null}
                        {selectedProject.githubBackend ? (
                          <a
                            href={selectedProject.githubBackend}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="interactive inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-white transition-colors hover:bg-white/10"
                          >
                            <Github size={18} /> Backend Code
                          </a>
                        ) : null}
                      </div>

                      <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
                        <div className="space-y-8">
                          <section>
                            <h4 className="mb-4 text-xl font-bold text-white">Project Overview</h4>
                            <p className="text-base leading-relaxed text-slate-300 md:text-lg">
                              {selectedProject.description}
                            </p>
                          </section>

                          <section>
                            <h4 className="mb-4 text-xl font-bold text-white">What I Built</h4>
                            <div className="space-y-3">
                              {selectedProject.highlights.map((highlight) => (
                                <div
                                  key={highlight}
                                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-4"
                                >
                                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                                  <span className="text-base text-slate-300">{highlight}</span>
                                </div>
                              ))}
                            </div>
                          </section>

                          <section>
                            <h4 className="mb-4 text-xl font-bold text-white">
                              Architecture & Decisions
                            </h4>
                            <div className="space-y-3">
                              {selectedProject.architecture.map((item) => (
                                <div
                                  key={item}
                                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-slate-300"
                                >
                                  {item}
                                </div>
                              ))}
                            </div>
                          </section>
                        </div>

                        <div className="space-y-6">
                          <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-6">
                            <h4 className="mb-4 font-mono text-sm tracking-[0.28em] text-slate-500 uppercase">
                              Outcome Signals
                            </h4>
                            <div className="space-y-3">
                              {selectedProject.impact.map((item) => (
                                <div
                                  key={item}
                                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-relaxed text-slate-300"
                                >
                                  {item}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-6">
                            <h4 className="mb-4 font-mono text-sm tracking-[0.28em] text-slate-500 uppercase">
                              Focus Areas
                            </h4>
                            <div className="flex flex-wrap gap-3">
                              {selectedProject.filterCategory.map((category) => (
                                <span
                                  key={category}
                                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-sm text-slate-300"
                                >
                                  {category}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-6">
                            <h4 className="mb-4 font-mono text-sm tracking-[0.28em] text-slate-500 uppercase">
                              Technology Stack
                            </h4>
                            <div className="flex flex-col gap-3">
                              {selectedProject.tech.map((tech) => (
                                <div
                                  key={tech}
                                  className="rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-slate-200"
                                >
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
        ) : null}
      </AnimatePresence>
    </section>
  );
}
