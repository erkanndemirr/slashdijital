'use client'
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
      });
      gsap.to(followerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
      });
    };

    window.addEventListener('mousemove', moveCursor);

    // Hover etkileri
    const links = document.querySelectorAll('a, button, .group');
    links.forEach(link => {
      link.addEventListener('mouseenter', () => {
        gsap.to(followerRef.current, { scale: 3, backgroundColor: 'rgba(37, 99, 235, 0.1)', border: 'none' });
      });
      link.addEventListener('mouseleave', () => {
        gsap.to(followerRef.current, { scale: 1, backgroundColor: 'transparent', border: '1px solid rgba(0,0,0,0.2)' });
      });
    });

    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="fixed top-0 left-0 w-1.5 h-1.5 bg-orange-300 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2" />
      <div ref={followerRef} className="fixed top-0 left-0 w-8 h-8 border border-black/20 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ease-out" />
    </>
  );
};

export default CustomCursor;