import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const outlineRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    // Enable custom cursor styles in CSS
    document.documentElement.classList.add('custom-cursor-active');

    const mousePos = { x: 0, y: 0 };
    const dotPos = { x: 0, y: 0 };
    const outlinePos = { x: 0, y: 0 };
    let animationId: number;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      setIsHidden(prev => {
        if (prev) return false;
        return prev;
      });
    };

    const updatePosition = () => {
      // Lerp for smooth trailing effect
      // Dot is fast
      dotPos.x += (mousePos.x - dotPos.x) * 0.3;
      dotPos.y += (mousePos.y - dotPos.y) * 0.3;

      // Outline has lag/lerp
      outlinePos.x += (mousePos.x - outlinePos.x) * 0.12;
      outlinePos.y += (mousePos.y - outlinePos.y) * 0.12;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%)`;
      }
      if (outlineRef.current) {
        outlineRef.current.style.transform = `translate3d(${outlinePos.x}px, ${outlinePos.y}px, 0) translate(-50%, -50%)`;
      }

      animationId = requestAnimationFrame(updatePosition);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.closest('.interactive-item')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const onMouseLeave = () => {
      setIsHidden(true);
    };

    const onMouseEnter = () => {
      setIsHidden(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    animationId = requestAnimationFrame(updatePosition);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      {/* Small instant dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-2 h-2 bg-brand-yellow pointer-events-none z-50 transition-transform duration-200 ease-out will-change-transform ${
          isHidden ? 'opacity-0 scale-0' : 'opacity-100'
        } ${isHovered ? 'scale-50' : 'scale-100'}`}
      />
      {/* Smooth trailing glow box */}
      <div
        ref={outlineRef}
        className={`fixed top-0 left-0 border pointer-events-none z-50 transition-all duration-300 ease-out will-change-transform ${
          isHidden ? 'opacity-0 scale-0' : 'opacity-100'
        } ${
          isHovered
            ? 'w-16 h-16 bg-brand-yellow/10 border-brand-yellow ring-4 ring-brand-yellow/20 scale-100'
            : 'w-8 h-8 border-brand-yellow/40 scale-100'
        }`}
      />
    </>
  );
}
