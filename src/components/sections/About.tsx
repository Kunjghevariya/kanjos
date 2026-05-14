import { motion, type Variants } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Terminal, Cpu, Globe } from 'lucide-react';

const CODE_LINES = Array.from(
  { length: 20 },
  (_, index) =>
    `01001011 01010101 01001110 01001010 00100000 01001111 01010011 // SYS_INIT_${index}`
);

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="about" className="relative z-10 flex min-h-screen items-center py-24">
      <div className="mx-auto w-full max-w-7xl px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
        >
          {/* Left Column: Text */}
          <div>
            <motion.div variants={itemVariants} className="mb-6 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-cyan-400" />
              <h2 className="font-mono text-sm tracking-widest text-cyan-400 uppercase">
                System.Info
              </h2>
            </motion.div>

            <motion.h3
              variants={itemVariants}
              className="font-display mb-8 text-4xl font-bold md:text-5xl"
            >
              Building the <br />
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                AI + Full Stack Layer
              </span>
            </motion.h3>

            <motion.div
              variants={itemVariants}
              className="space-y-6 text-lg font-light text-slate-400"
            >
              <p>
                I'm Kunj Ghevariya, an AI + Full Stack Developer focused on building
                high-performance applications, scalable SaaS platforms, and real-time systems that
                feel production-ready.
              </p>
              <p>
                I currently work on AI-powered product delivery across MERN, Next.js, FastAPI, AWS,
                and Docker while pursuing a Bachelor of Technology in Computer Engineering at P. P.
                Savani University (2023–2027).
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-10 grid grid-cols-2 gap-6">
              <div className="glass rounded-lg border-l-2 border-l-cyan-400 p-4">
                <div className="mb-1 text-3xl font-bold text-slate-200">2025-26</div>
                <div className="font-mono text-xs tracking-wider text-slate-500 uppercase">
                  Production Experience
                </div>
              </div>
              <div className="glass rounded-lg border-l-2 border-l-violet-400 p-4">
                <div className="mb-1 text-3xl font-bold text-slate-200">10+</div>
                <div className="font-mono text-xs tracking-wider text-slate-500 uppercase">
                  Projects Built
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visuals */}
          <motion.div
            variants={itemVariants}
            className="glass-panel group relative h-[600px] w-full overflow-hidden rounded-2xl"
          >
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-cyan-500/10 to-violet-500/10" />

            {/* Code overlay effect */}
            <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden p-8 font-mono text-xs text-cyan-400/30 select-none">
              {CODE_LINES.map((line, index) => (
                <div
                  key={line}
                  className="whitespace-nowrap opacity-50"
                  style={{ transform: `translateX(${Math.sin(index) * 20}px)` }}
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Floating Cards */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 p-8">
              <motion.div
                whileHover={{ scale: 1.05, x: 10 }}
                className="interactive glass flex w-full max-w-sm items-start gap-4 rounded-xl border border-white/10 p-6 backdrop-blur-xl"
              >
                <div className="rounded-lg bg-cyan-400/10 p-3 text-cyan-400">
                  <Terminal size={24} />
                </div>
                <div>
                  <h4 className="mb-1 font-bold text-slate-200">Product Interfaces</h4>
                  <p className="text-sm text-slate-400">
                    React, Next.js, Framer Motion, Tailwind CSS
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, x: -10 }}
                className="interactive glass ml-12 flex w-full max-w-sm items-start gap-4 rounded-xl border border-white/10 p-6 backdrop-blur-xl"
              >
                <div className="rounded-lg bg-violet-400/10 p-3 text-violet-400">
                  <Cpu size={24} />
                </div>
                <div>
                  <h4 className="mb-1 font-bold text-slate-200">Backend + AI Systems</h4>
                  <p className="text-sm text-slate-400">
                    Node.js, FastAPI, LangChain, PostgreSQL, Redis
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, x: 10 }}
                className="interactive glass flex w-full max-w-sm items-start gap-4 rounded-xl border border-white/10 p-6 backdrop-blur-xl"
              >
                <div className="rounded-lg bg-amber-500/10 p-3 text-amber-500">
                  <Globe size={24} />
                </div>
                <div>
                  <h4 className="mb-1 font-bold text-slate-200">Cloud + Realtime Delivery</h4>
                  <p className="text-sm text-slate-400">AWS, Docker, WebRTC, Socket.io, CI/CD</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
