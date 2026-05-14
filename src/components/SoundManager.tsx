import { useEffect } from 'react';
import { soundEngine } from '../lib/sounds';

export default function SoundManager() {
  useEffect(() => {
    const initAudio = () => {
      soundEngine.init();
      document.removeEventListener('click', initAudio);
      document.removeEventListener('keydown', initAudio);
    };

    // Initialize audio context on first user interaction
    document.addEventListener('click', initAudio);
    document.addEventListener('keydown', initAudio);

    let lastHoveredElement: HTMLElement | null = null;

    const handleMouseOver = (e: MouseEvent) => {
      const hoveredElement = (e.target as HTMLElement).closest<HTMLElement>('.interactive');
      const previousElement =
        e.relatedTarget instanceof HTMLElement
          ? e.relatedTarget.closest<HTMLElement>('.interactive')
          : null;

      if (!hoveredElement || hoveredElement === previousElement) {
        return;
      }

      lastHoveredElement = hoveredElement;
      soundEngine.playHover();
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (
        lastHoveredElement &&
        e.relatedTarget instanceof HTMLElement &&
        e.relatedTarget.closest('.interactive') === lastHoveredElement
      ) {
        return;
      }

      lastHoveredElement = null;
    };

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.interactive')) {
        soundEngine.playClick();
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    document.addEventListener('mousedown', handleMouseDown);

    const announcedSections = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionId = (entry.target as HTMLElement).id;
          if (entry.isIntersecting && sectionId && !announcedSections.has(sectionId)) {
            announcedSections.add(sectionId);
            soundEngine.playTransition();
          }
        });
      },
      { threshold: 0.35 }
    );

    const timeout = setTimeout(() => {
      document.querySelectorAll('section').forEach((s) => observer.observe(s));
    }, 2000);

    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('click', initAudio);
      document.removeEventListener('keydown', initAudio);
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, []);

  return null;
}
