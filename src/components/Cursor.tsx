import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export default function Cursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const innerX = useSpring(useTransform(cursorX, (value) => value - 16), {
    stiffness: 500,
    damping: 28,
    mass: 0.5,
  });
  const innerY = useSpring(useTransform(cursorY, (value) => value - 16), {
    stiffness: 500,
    damping: 28,
    mass: 0.5,
  });
  const outerX = useSpring(useTransform(cursorX, (value) => value - 32), {
    stiffness: 250,
    damping: 20,
    mass: 0.8,
  });
  const outerY = useSpring(useTransform(cursorY, (value) => value - 32), {
    stiffness: 250,
    damping: 20,
    mass: 0.8,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: none) and (pointer: coarse)');
    const updateTouchMode = () => {
      setIsTouchDevice(mediaQuery.matches);
    };

    updateTouchMode();
    mediaQuery.addEventListener('change', updateTouchMode);

    const updateMousePosition = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveTarget = target.closest(
        '.interactive, button, a, input, textarea, [role="button"]',
      );
      setIsHovering(Boolean(interactiveTarget));
    };

    if (!mediaQuery.matches) {
      window.addEventListener('mousemove', updateMousePosition);
      window.addEventListener('mouseover', handlePointerOver);
    }

    return () => {
      mediaQuery.removeEventListener('change', updateTouchMode);
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handlePointerOver);
    };
  }, [cursorX, cursorY]);

  if (isTouchDevice) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] mix-blend-difference"
        style={{ x: innerX, y: innerY }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          rotate: isHovering ? 45 : 0,
        }}
      >
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-cyan-400" />
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-cyan-400" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 border border-cyan-400 rounded-full" />
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 w-16 h-16 border border-cyan-400/30 rounded-full pointer-events-none z-[9998]"
        style={{ x: outerX, y: outerY }}
        animate={{
          scale: isHovering ? 1.2 : 1,
          opacity: isHovering ? 1 : 0.5,
        }}
      >
        {isHovering && (
          <>
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan-400" />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan-400" />
            <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-cyan-400" />
            <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-cyan-400" />
          </>
        )}
      </motion.div>
    </>
  );
}
