import { motion } from 'motion/react';
import { Home, User, Code, Briefcase, FlaskConical, Mail, Clock, Layers3 } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'hero', icon: Home, label: 'Home' },
  { id: 'about', icon: User, label: 'About' },
  { id: 'projects', icon: Briefcase, label: 'Projects' },
  { id: 'experience', icon: Clock, label: 'Experience' },
  { id: 'skills', icon: Code, label: 'Skills' },
  { id: 'toolbox', icon: Layers3, label: 'Toolbox' },
  { id: 'lab', icon: FlaskConical, label: 'Lab' },
  { id: 'contact', icon: Mail, label: 'Contact' },
];

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    let rafId = 0;

    const updateVisibility = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 16) {
        setIsVisible(true);
      } else if (currentScrollY > previousScrollY + 8) {
        setIsVisible(false);
      } else if (currentScrollY < previousScrollY - 8) {
        setIsVisible(true);
      }

      previousScrollY = currentScrollY;
      rafId = 0;
    };

    const handleScroll = () => {
      if (rafId) {
        return;
      }

      rafId = window.requestAnimationFrame(updateVisibility);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: isVisible ? 0 : 120, opacity: isVisible ? 1 : 0 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 20 }}
      className={`fixed bottom-4 left-1/2 z-50 w-[95vw] -translate-x-1/2 md:bottom-6 md:w-auto ${isVisible ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="glass-panel no-scrollbar flex items-center gap-2 overflow-x-auto rounded-full px-3 py-3 shadow-2xl shadow-cyan-900/20 md:px-4 md:gap-4">
        {NAV_ITEMS.map((item) => {
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-label={item.label}
              className="interactive group relative rounded-full p-3 text-slate-400 transition-all duration-300 hover:bg-white/5 hover:text-slate-200"
            >
              <item.icon size={20} />
              
              <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-800 px-2 py-1 text-xs opacity-0 transition-opacity group-hover:opacity-100">
                {item.label}
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
