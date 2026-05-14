import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export default function Cursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const innerX = useSpring(
    useTransform(cursorX, (value) => value - 16),
    {
      stiffness: 500,
      damping: 28,
      mass: 0.5,
    }
  );
  const innerY = useSpring(
    useTransform(cursorY, (value) => value - 16),
    {
      stiffness: 500,
      damping: 28,
      mass: 0.5,
    }
  );
  const outerX = useSpring(
    useTransform(cursorX, (value) => value - 32),
    {
      stiffness: 250,
      damping: 20,
      mass: 0.8,
    }
  );
  const outerY = useSpring(
    useTransform(cursorY, (value) => value - 32),
    {
      stiffness: 250,
      damping: 20,
      mass: 0.8,
    }
  );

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
        '.interactive, button, a, input, textarea, [role="button"]'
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
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-8 w-8 mix-blend-difference"
        style={{ x: innerX, y: innerY }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          rotate: isHovering ? 45 : 0,
        }}
      >
        <div className="absolute top-1/2 left-0 h-[1px] w-full bg-cyan-400" />
        <div className="absolute top-0 left-1/2 h-full w-[1px] bg-cyan-400" />
        <div className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400" />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-16 w-16 rounded-full border border-cyan-400/30"
        style={{ x: outerX, y: outerY }}
        animate={{
          scale: isHovering ? 1.2 : 1,
          opacity: isHovering ? 1 : 0.5,
        }}
      >
        {isHovering && (
          <>
            <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 bg-cyan-400" />
            <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 bg-cyan-400" />
            <div className="absolute top-1/2 -left-1 h-2 w-2 -translate-y-1/2 bg-cyan-400" />
            <div className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 bg-cyan-400" />
          </>
        )}
      </motion.div>
    </>
  );
}
