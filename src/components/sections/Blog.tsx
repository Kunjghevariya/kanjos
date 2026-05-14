import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../../lib/siteContent';

const ACCENT_CLASSES = {
  cyan: {
    border: 'border-cyan-400/30',
    badge: 'text-cyan-300',
    glow: 'from-cyan-400/12 to-transparent',
    button: 'text-cyan-300',
  },
  violet: {
    border: 'border-violet-400/30',
    badge: 'text-violet-300',
    glow: 'from-violet-400/12 to-transparent',
    button: 'text-violet-300',
  },
  amber: {
    border: 'border-amber-500/30',
    badge: 'text-amber-300',
    glow: 'from-amber-500/12 to-transparent',
    button: 'text-amber-300',
  },
} as const;

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const blogReaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    if (selectedPost) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      window.requestAnimationFrame(() => {
        blogReaderRef.current?.focus();
        if (blogReaderRef.current) {
          blogReaderRef.current.scrollTop = 0;
        }
      });
    } else {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPost(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPost]);

  return (
    <section id="blog" className="relative z-10 min-h-screen py-24">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-16 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-amber-500" />
              <h2 className="font-mono text-sm tracking-widest text-amber-500 uppercase">
                System.Blog
              </h2>
            </div>
            <h3 className="font-display text-4xl font-bold text-white md:text-5xl">
              Build notes from
              <span className="block bg-gradient-to-r from-amber-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                AI, realtime, and product engineering work
              </span>
            </h3>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
            A lightweight blog section inside the portfolio for ideas, system lessons, and practical
            patterns from building modern applications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {BLOG_POSTS.map((post, index) => {
            const accent = ACCENT_CLASSES[post.accent];

            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className={`group glass-panel relative overflow-hidden rounded-[1.75rem] border ${accent.border} p-7`}
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${accent.glow} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
                />
                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div
                      className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] tracking-[0.28em] uppercase ${accent.badge}`}
                    >
                      <BookOpen size={14} />
                      {post.eyebrow}
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
                      {post.readTime}
                    </span>
                  </div>

                  <h4 className="font-display text-2xl font-bold text-white">{post.title}</h4>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{post.excerpt}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-500">{post.summary}</p>

                  <div className="mt-6 space-y-2">
                    {post.takeaways.slice(0, 2).map((takeaway) => (
                      <div key={takeaway} className="flex items-start gap-3 text-sm text-slate-300">
                        <span className="mt-2 h-2 w-2 rounded-full bg-white/60" />
                        <span>{takeaway}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className={`interactive mt-8 inline-flex items-center gap-2 font-mono text-xs tracking-[0.28em] uppercase transition-colors hover:text-white ${accent.button}`}
                  >
                    Read Notes
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedPost ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-[150] bg-slate-950/92 backdrop-blur-xl"
          >
            <div className="flex h-full items-center justify-center px-4 py-6 md:px-8">
              <motion.div
                ref={blogReaderRef}
                data-lenis-prevent-wheel
                initial={{ y: 40, scale: 0.97 }}
                animate={{ y: 0, scale: 1 }}
                exit={{ y: 40, scale: 0.97 }}
                onClick={(event) => event.stopPropagation()}
                onWheelCapture={(event) => {
                  const scroller = blogReaderRef.current;
                  if (!scroller) {
                    return;
                  }

                  const maxScrollTop = scroller.scrollHeight - scroller.clientHeight;
                  if (maxScrollTop <= 0) {
                    event.preventDefault();
                    return;
                  }

                  scroller.scrollTop = Math.max(
                    0,
                    Math.min(maxScrollTop, scroller.scrollTop + event.deltaY)
                  );
                  event.preventDefault();
                }}
                onKeyDown={(event) => {
                  const scroller = blogReaderRef.current;
                  if (!scroller) {
                    return;
                  }

                  if (event.key === 'ArrowDown') {
                    scroller.scrollBy({ top: 64, behavior: 'smooth' });
                    event.preventDefault();
                    return;
                  }

                  if (event.key === 'ArrowUp') {
                    scroller.scrollBy({ top: -64, behavior: 'smooth' });
                    event.preventDefault();
                    return;
                  }

                  if (event.key === 'PageDown') {
                    scroller.scrollBy({ top: scroller.clientHeight * 0.9, behavior: 'smooth' });
                    event.preventDefault();
                    return;
                  }

                  if (event.key === 'PageUp') {
                    scroller.scrollBy({ top: -scroller.clientHeight * 0.9, behavior: 'smooth' });
                    event.preventDefault();
                    return;
                  }

                  if (event.key === 'Home') {
                    scroller.scrollTo({ top: 0, behavior: 'smooth' });
                    event.preventDefault();
                    return;
                  }

                  if (event.key === 'End') {
                    scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
                    event.preventDefault();
                  }
                }}
                tabIndex={0}
                className="relative max-h-full w-full max-w-4xl overflow-y-auto overscroll-contain rounded-[2rem] border border-white/15 bg-slate-950/95 p-8 shadow-2xl md:p-10"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  aria-label="Close blog post"
                  className="interactive absolute top-5 right-5 rounded-full bg-slate-900/80 p-2 text-white transition-colors hover:bg-white/10"
                >
                  <X size={22} />
                </button>

                <div className="pr-8">
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] tracking-[0.28em] text-slate-300 uppercase">
                      {selectedPost.eyebrow}
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] text-slate-500 uppercase">
                      {selectedPost.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-bold text-white md:text-4xl">
                    {selectedPost.title}
                  </h3>
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 md:text-lg">
                    {selectedPost.summary}
                  </p>
                </div>

                <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
                  <div className="space-y-5">
                    {selectedPost.content.map((paragraph) => (
                      <p key={paragraph} className="text-base leading-relaxed text-slate-300">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                    <h4 className="font-mono text-sm tracking-[0.28em] text-slate-500 uppercase">
                      Key Takeaways
                    </h4>
                    <div className="mt-5 space-y-4">
                      {selectedPost.takeaways.map((takeaway) => (
                        <div
                          key={takeaway}
                          className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-4"
                        >
                          <span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                          <span className="text-sm leading-relaxed text-slate-300">{takeaway}</span>
                        </div>
                      ))}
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
