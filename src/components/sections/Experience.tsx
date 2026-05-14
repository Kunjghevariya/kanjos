import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BriefcaseBusiness, GraduationCap, BadgeCheck } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../../lib/siteContent';

gsap.registerPlugin(ScrollTrigger);

const LABEL_ICONS = {
  Experience: BriefcaseBusiness,
  Education: GraduationCap,
  Certification: BadgeCheck,
} as const;

const SUMMARY_CARDS = [
  { label: 'Current Role', value: 'AI + Full Stack Developer' },
  { label: 'Delivery Zones', value: 'SaaS, AI, Real-Time, IoT' },
  { label: 'Core Stack', value: 'MERN, Next.js, FastAPI, AWS' },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current || !lineRef.current) {
      return;
    }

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
      }
    );

    const itemTweens: gsap.core.Tween[] = [];
    itemsRef.current.forEach((item, index) => {
      if (!item) {
        return;
      }

      const isEven = index % 2 === 0;
      const tween = gsap.fromTo(
        item,
        { opacity: 0, x: isEven ? 50 : -50, y: 20 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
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
    <section id="experience" className="relative z-10 min-h-screen py-24">
      <div className="mx-auto w-full max-w-6xl px-6" ref={containerRef}>
        <div className="mb-12 flex items-center gap-4">
          <div className="h-[1px] w-12 bg-violet-400" />
          <h2 className="font-mono text-sm tracking-widest text-violet-400 uppercase">
            System.Experience_Log
          </h2>
        </div>

        <div className="mb-16 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:items-end">
          <div>
            <h3 className="font-display text-4xl font-bold text-white md:text-5xl">
              From foundations to
              <span className="block bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-500 bg-clip-text text-transparent">
                production-ready delivery
              </span>
            </h3>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-400 md:text-lg">
              A timeline shaped by full-stack product work, AI systems, cloud deployment, and
              hands-on building across web, realtime, and IoT applications.
            </p>
          </div>

          <div className="grid gap-3">
            {SUMMARY_CARDS.map((card) => (
              <div
                key={card.label}
                className="rounded-2xl border border-white/10 bg-slate-950/60 px-5 py-4 backdrop-blur-md"
              >
                <div className="font-mono text-[11px] tracking-[0.28em] text-slate-500 uppercase">
                  {card.label}
                </div>
                <div className="mt-2 text-base font-medium text-slate-200">{card.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-[15px] w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2" />

          <div
            ref={lineRef}
            className="absolute top-0 left-[15px] w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-violet-400 to-amber-500 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {EXPERIENCE_TIMELINE.map((item, index) => {
              const isEven = index % 2 === 0;
              const Icon = LABEL_ICONS[item.label];

              return (
                <div
                  key={item.id}
                  ref={(element) => {
                    itemsRef.current[index] = element;
                  }}
                  className={`relative flex flex-col items-start md:flex-row ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  <div
                    className={`absolute left-[7px] z-10 mt-8 flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-slate-950 md:left-1/2 md:-translate-x-1/2`}
                  >
                    <div className={`h-2.5 w-2.5 rounded-full ${item.colorClasses.dot}`} />
                  </div>

                  <div
                    className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12' : 'text-left md:pr-12 md:text-right'}`}
                  >
                    <div
                      className={`glass-panel rounded-[1.75rem] border p-6 md:p-7 ${item.colorClasses.border} ${item.colorClasses.glow} transition-transform duration-300 hover:scale-[1.01]`}
                    >
                      <div
                        className={`mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] tracking-[0.28em] uppercase ${item.colorClasses.badge}`}
                      >
                        <Icon size={14} />
                        {item.label}
                      </div>

                      <div className="flex flex-col gap-3">
                        <span className="inline-flex w-fit rounded-full bg-white/5 px-3 py-1 font-mono text-xs tracking-[0.24em] text-slate-300 uppercase">
                          {item.period}
                        </span>
                        <div>
                          <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-lg text-slate-300">{item.organization}</p>
                          <p className="mt-1 text-sm text-slate-500">{item.meta}</p>
                        </div>
                      </div>

                      <p className="mt-5 text-base leading-relaxed text-slate-300">
                        {item.summary}
                      </p>

                      <div className="mt-6 space-y-3">
                        {item.highlights.map((highlight) => (
                          <div
                            key={highlight}
                            className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-left"
                          >
                            <span
                              className={`mt-2 h-2 w-2 rounded-full ${item.colorClasses.dot} shadow-[0_0_10px_rgba(255,255,255,0.18)]`}
                            />
                            <span className="text-sm leading-relaxed text-slate-300 md:text-base">
                              {highlight}
                            </span>
                          </div>
                        ))}
                      </div>

                      {item.stack?.length ? (
                        <div className="mt-6 flex flex-wrap gap-2">
                          {item.stack.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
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
