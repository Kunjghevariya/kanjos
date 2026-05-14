import { AnimatePresence, motion } from 'motion/react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Download, ArrowUpRight } from 'lucide-react';
import { CONTACT_LINKS, RESUME_FILE_NAME, RESUME_URL } from '../../lib/siteContent';
import { downloadFile, scrollToSection } from '../../lib/utils';

const HeroScene = lazy(() => import('../3d/HeroScene'));
const INTRO_LINES = ["Hi, I'm", 'Kunj Ghevariya'];
const ROLE_TITLE = 'AI + Full Stack Developer';
const ROLE_TITLES = ['Production SaaS', 'RAG & LLM Apps', 'Real-Time Systems', 'Cloud Delivery'];
const HERO_SIGNALS = [
  'Shipping practical AI workflows',
  'Building scalable full-stack products',
  'Designing real-time user experiences',
];
const HERO_STATS = [
  { value: '2025-26', label: 'Staycold experience' },
  { value: '10+', label: 'Projects delivered' },
  { value: 'AI / SaaS', label: 'Current focus' },
];

export default function Hero() {
  const textRef = useRef<HTMLHeadingElement>(null);
  const [showScene, setShowScene] = useState(false);
  const [activeSignalIndex, setActiveSignalIndex] = useState(0);

  useEffect(() => {
    const shouldRenderScene =
      window.matchMedia('(min-width: 768px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!shouldRenderScene) {
      return;
    }

    const timer = window.setTimeout(() => {
      setShowScene(true);
    }, 150);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveSignalIndex((currentIndex) => (currentIndex + 1) % HERO_SIGNALS.length);
    }, 2600);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!textRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const chars = textRef.current?.querySelectorAll('.char');
      if (!chars?.length) {
        return;
      }

      gsap.fromTo(
        chars,
        { opacity: 0, y: 50, rotateX: -90 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          stagger: 0.05,
          ease: 'back.out(1.7)',
          delay: 0.5,
        }
      );
    }, textRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-4 pt-24 pb-36 sm:px-6 sm:pb-28"
    >
      {/* 3D Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.16),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(167,139,250,0.16),transparent_28%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(2,6,23,0.25),rgba(2,6,23,0.72))]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.04)_1px,transparent_1px)] [mask-image:radial-gradient(circle_at_center,#000_45%,transparent_85%)] bg-[size:72px_72px] opacity-30" />
        <motion.div
          animate={{ x: [0, 60, -20, 0], y: [0, -30, 20, 0], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[18%] left-[8%] h-44 w-44 rounded-full bg-cyan-400/12 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -50, 25, 0], y: [0, 30, -15, 0], opacity: [0.18, 0.34, 0.18] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[12%] right-[10%] h-56 w-56 rounded-full bg-violet-400/12 blur-3xl"
        />
        {showScene ? (
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        ) : null}
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] tracking-[0.35em] text-cyan-400 uppercase backdrop-blur-md sm:px-4 sm:text-sm"
        >
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
          System Online // Kunj Ghevariya
        </motion.div>

        <h1
          ref={textRef}
          className="font-display perspective-1000 mb-6 max-w-[20rem] text-[clamp(2.7rem,11vw,8rem)] leading-[0.92] font-bold tracking-[-0.045em] sm:max-w-none"
        >
          {INTRO_LINES.map((line, lineIndex) => (
            <span key={line} className="block overflow-hidden whitespace-nowrap">
              {line.split('').map((character, index) => (
                <span key={`${lineIndex}-${index}`} className="char inline-block">
                  {character === ' ' ? '\u00A0' : character}
                </span>
              ))}
              {lineIndex === INTRO_LINES.length - 1 ? (
                <span className="animate-wave ml-2 inline-block align-top sm:ml-4">👋</span>
              ) : null}
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.52 }}
          className="hero-role-panel relative mb-6 w-full max-w-[22rem] overflow-hidden rounded-[1.75rem] border border-cyan-400/20 bg-slate-950/65 px-5 py-5 shadow-[0_25px_70px_rgba(2,6,23,0.65)] backdrop-blur-xl sm:max-w-2xl sm:px-8 sm:py-6"
        >
          <div className="hero-role-beam absolute inset-y-0 left-[-30%] w-1/2 bg-[linear-gradient(90deg,transparent,rgba(34,211,238,0.18),transparent)]" />
          <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] tracking-[0.35em] text-slate-400 uppercase sm:text-xs">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Available for impactful engineering work
            </div>
            <div className="text-center">
              <div className="font-display bg-[linear-gradient(90deg,#67e8f9_0%,#c4b5fd_50%,#f59e0b_100%)] bg-clip-text text-[clamp(1.55rem,6.5vw,3.8rem)] leading-none font-bold tracking-[-0.05em] text-transparent">
                {ROLE_TITLE}
              </div>
              <div className="mt-2 min-h-[1.75rem] text-sm text-slate-400 sm:min-h-[2rem] sm:text-base">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={HERO_SIGNALS[activeSignalIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  >
                    {HERO_SIGNALS[activeSignalIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {ROLE_TITLES.map((title) => (
                <span
                  key={title}
                  className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:px-4 sm:text-sm"
                >
                  {title}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto max-w-2xl text-base font-light text-slate-300 sm:text-lg md:text-xl"
        >
          AI + Full Stack Developer building production-ready SaaS platforms, real-time systems,
          and customer-facing AI experiences that feel fast, reliable, and thoughtfully engineered.
          <span className="mt-3 block text-sm text-slate-500 sm:text-base">
            Experience across MERN, Next.js, FastAPI, AWS, Docker, RAG workflows, and scalable API
            delivery for modern web products.
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex w-full max-w-md flex-col items-stretch gap-4 sm:mt-12 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-6"
        >
          <button
            onClick={() => {
              scrollToSection('projects');
            }}
            type="button"
            className="interactive group hover:box-glow-cyan relative overflow-hidden rounded-lg border border-cyan-400/50 px-6 py-4 font-mono text-sm tracking-[0.28em] text-cyan-400 uppercase transition-all hover:border-cyan-400 sm:px-8"
          >
            <div className="absolute inset-0 translate-y-full bg-cyan-400/10 transition-transform duration-300 ease-out group-hover:translate-y-0" />
            <span className="relative z-10 flex items-center gap-2">
              View Projects
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              downloadFile(RESUME_URL, RESUME_FILE_NAME);
            }}
            className="interactive group relative overflow-hidden rounded-lg border border-white/10 bg-slate-900 px-6 py-4 font-mono text-sm tracking-[0.28em] text-slate-300 uppercase transition-all hover:border-white/30 hover:text-white sm:px-8"
          >
            <div className="absolute inset-0 translate-y-full bg-white/5 transition-transform duration-300 ease-out group-hover:translate-y-0" />
            <span className="relative z-10 flex items-center gap-2">
              Download Resume
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
            </span>
          </button>

          <a
            href={CONTACT_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="interactive group relative overflow-hidden rounded-lg border border-violet-400/20 bg-violet-400/10 px-6 py-4 font-mono text-sm tracking-[0.28em] text-violet-200 uppercase transition-all hover:border-violet-400/40 hover:text-white sm:px-8"
          >
            <div className="absolute inset-0 translate-y-full bg-violet-400/10 transition-transform duration-300 ease-out group-hover:translate-y-0" />
            <span className="relative z-10 flex items-center gap-2">
              Open LinkedIn
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-8 grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {HERO_STATS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-4 backdrop-blur-md"
            >
              <div className="font-display text-2xl font-bold text-white">{item.value}</div>
              <div className="mt-1 text-sm text-slate-400">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-xs text-slate-500 sm:flex"
      >
        <span>SCROLL</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="h-12 w-[1px] bg-gradient-to-b from-cyan-400/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
