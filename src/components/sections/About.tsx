import { motion, type Variants } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Terminal, Cpu, Globe } from 'lucide-react';

const CODE_LINES = Array.from({ length: 20 }, (_, index) =>
  `01001011 01010101 01001110 01001010 00100000 01001111 01010011 // SYS_INIT_${index}`,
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
    <section id="about" className="relative min-h-screen py-24 flex items-center z-10">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column: Text */}
          <div>
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-cyan-400" />
              <h2 className="text-cyan-400 font-mono tracking-widest uppercase text-sm">System.Info</h2>
            </motion.div>
            
            <motion.h3 variants={itemVariants} className="text-4xl md:text-5xl font-display font-bold mb-8">
              Architecting the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">Digital Frontier</span>
            </motion.h3>
            
            <motion.div variants={itemVariants} className="space-y-6 text-slate-400 font-light text-lg">
              <p>
                I'm Kunj Ghevariya, a Software Developer focused on building high-performance applications, real-time systems, and AI-powered products.
              </p>
              <p>
                Currently pursuing my Bachelor of Technology in Computer Engineering at P. P. Savani University (2023–2027). My coursework includes Data Structures, Algorithms, Operating Systems, Networking, Software Engineering, Data Systems, and IoT.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-10 grid grid-cols-2 gap-6">
              <div className="glass p-4 rounded-lg border-l-2 border-l-cyan-400">
                <div className="text-3xl font-bold text-slate-200 mb-1">03+</div>
                <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Years Coding</div>
              </div>
              <div className="glass p-4 rounded-lg border-l-2 border-l-violet-400">
                <div className="text-3xl font-bold text-slate-200 mb-1">10+</div>
                <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Projects Built</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visuals */}
          <motion.div variants={itemVariants} className="relative h-[600px] w-full rounded-2xl overflow-hidden glass-panel group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 z-0" />
            
            {/* Code overlay effect */}
            <div className="absolute inset-0 p-8 font-mono text-xs text-cyan-400/30 overflow-hidden z-10 pointer-events-none select-none">
              {CODE_LINES.map((line, index) => (
                <div key={line} className="whitespace-nowrap opacity-50" style={{ transform: `translateX(${Math.sin(index) * 20}px)` }}>
                  {line}
                </div>
              ))}
            </div>

            {/* Floating Cards */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 p-8">
              <motion.div 
                whileHover={{ scale: 1.05, x: 10 }}
                className="interactive w-full max-w-sm glass p-6 rounded-xl border border-white/10 flex items-start gap-4 backdrop-blur-xl"
              >
                <div className="p-3 bg-cyan-400/10 rounded-lg text-cyan-400"><Terminal size={24} /></div>
                <div>
                  <h4 className="text-slate-200 font-bold mb-1">Frontend Architecture</h4>
                  <p className="text-sm text-slate-400">React, Next.js, Framer Motion, Tailwind CSS</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.05, x: -10 }}
                className="interactive w-full max-w-sm glass p-6 rounded-xl border border-white/10 flex items-start gap-4 backdrop-blur-xl ml-12"
              >
                <div className="p-3 bg-violet-400/10 rounded-lg text-violet-400"><Cpu size={24} /></div>
                <div>
                  <h4 className="text-slate-200 font-bold mb-1">Backend Systems</h4>
                  <p className="text-sm text-slate-400">Node.js, Python, PostgreSQL, Redis</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.05, x: 10 }}
                className="interactive w-full max-w-sm glass p-6 rounded-xl border border-white/10 flex items-start gap-4 backdrop-blur-xl"
              >
                <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500"><Globe size={24} /></div>
                <div>
                  <h4 className="text-slate-200 font-bold mb-1">Creative Coding</h4>
                  <p className="text-sm text-slate-400">Three.js, WebGL, GSAP, Canvas API</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
