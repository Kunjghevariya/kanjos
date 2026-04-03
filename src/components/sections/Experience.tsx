import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  { 
    year: 'June 2023 - May 2027', 
    title: 'B.Tech - Computer Engineering', 
    company: 'P. P. Savani University, Surat, Gujarat', 
    desc: 'Relevant Coursework: Data Structures, Algorithms, Operating Systems, Networking, Software Engineering, Data Systems, IoT.',
    color: 'border-cyan-400',
    glow: 'shadow-[0_0_15px_rgba(34,211,238,0.5)]'
  },
  { 
    year: '2025', 
    title: 'AWS Academy Graduate', 
    company: 'Amazon Web Services', 
    desc: 'Machine Learning Foundations, Generative AI Foundations.',
    color: 'border-violet-400',
    glow: 'shadow-[0_0_15px_rgba(167,139,250,0.5)]'
  },
  { 
    year: '2023', 
    title: 'Android App Development Specialization', 
    company: 'Coursera – Vanderbilt University', 
    desc: 'Android Components & Architecture.',
    color: 'border-amber-500',
    glow: 'shadow-[0_0_15px_rgba(245,158,11,0.5)]'
  }
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current || !lineRef.current) return;

    const lineTween = gsap.fromTo(
      lineRef.current,
      { height: '0%' },
      {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
        },
      },
    );

    const itemTweens: gsap.core.Tween[] = [];
    itemsRef.current.forEach((item, i) => {
      if (!item) return;
      const isEven = i % 2 === 0;
      const tween = gsap.fromTo(
        item,
        { opacity: 0, x: isEven ? 50 : -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        },
      );
      itemTweens.push(tween);
    });

    return () => {
      lineTween.scrollTrigger?.kill();
      lineTween.kill();
      itemTweens.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    };
  }, []);

  return (
    <section id="experience" className="relative min-h-screen py-24 z-10">
      <div className="max-w-4xl mx-auto px-6 w-full" ref={containerRef}>
        <div className="flex items-center gap-4 mb-20">
          <div className="w-12 h-[1px] bg-violet-400" />
          <h2 className="text-violet-400 font-mono tracking-widest uppercase text-sm">System.Education_&_Certs</h2>
        </div>

        <div className="relative">
          {/* Main vertical line */}
          <div className="absolute left-[15px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/10" />
          
          {/* Animated fill line */}
          <div 
            ref={lineRef}
            className="absolute left-[15px] md:left-1/2 md:-translate-x-1/2 top-0 w-[2px] bg-gradient-to-b from-cyan-400 via-violet-400 to-amber-500 origin-top"
          />

          <div className="space-y-24">
            {EXPERIENCES.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx}
                  ref={(el) => {
                    itemsRef.current[idx] = el;
                  }}
                  className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-slate-950 border-2 border-white z-10 mt-1.5" />
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'}`}>
                    <div className={`glass-panel p-6 rounded-2xl border ${exp.color} ${exp.glow} transition-all duration-300 hover:scale-[1.02]`}>
                      <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-mono tracking-widest text-slate-300 mb-4">
                        {exp.year}
                      </span>
                      <h3 className="text-2xl font-display font-bold text-white mb-1">{exp.title}</h3>
                      <h4 className="text-lg text-slate-400 mb-4">{exp.company}</h4>
                      <p className="text-slate-300 font-light leading-relaxed">
                        {exp.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
