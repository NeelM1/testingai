'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const BulletFollower = () => {
  const { scrollY, scrollYProgress } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  const [windowSize, setWindowSize] = useState({ width: 1024, height: 768 });

  useEffect(() => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const bulletX = useTransform(scrollYProgress, [0, 1], [0, windowSize.width - 60]);
  const bulletY = useTransform(scrollYProgress, [0, 1], [100, windowSize.height * 0.8]);
  const rotation = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  
  const trailOpacity = useTransform(scrollYProgress, (value) => {
    return Math.min(value, 1);
  });

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-20">
      <motion.div
        className="fixed w-96 h-2 pointer-events-none"
        style={{
          left: bulletX,
          top: bulletY,
          opacity: trailOpacity,
        }}
      >
        <div className="w-full h-full bg-gradient-to-r from-transparent via-amber-500 to-transparent blur-md" />
      </motion.div>

      <motion.div
        className="fixed w-20 h-6 pointer-events-none"
        style={{
          left: bulletX,
          top: bulletY,
          x: -40,
          y: -12,
          rotate: rotation,
        }}
      >
        {/* Bullet Glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-radial from-amber-500 to-transparent opacity-40 blur-lg" />

        {/* Bullet Body - Actual bullet shape */}
        <div className="absolute inset-0">
          {/* Bullet casing */}
          <div className="absolute left-0 top-0 h-full w-3/5 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-500 rounded-l-full shadow-lg">
            <div className="absolute inset-0 rounded-l-full bg-gradient-to-b from-yellow-300 via-yellow-400 to-yellow-600" />
            {/* Casing detail line */}
            <div className="absolute right-1 top-1 bottom-1 w-0.5 bg-yellow-600 opacity-60" />
          </div>
          
          {/* Bullet tip */}
          <div className="absolute right-0 top-0 h-full w-2/5 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-600 rounded-r-full">
            <div className="absolute inset-0 bg-gradient-to-b from-gray-100 via-gray-300 to-gray-500 rounded-r-full" />
            {/* Bullet point */}
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2 w-1 h-2 bg-gray-700 rounded-full" />
          </div>
        </div>

        {/* Bullet highlight */}
        <div className="absolute top-1 left-3 w-4 h-1 rounded-full bg-white opacity-70" />

        {/* Rim detail */}
        <div className="absolute left-1 top-0.5 bottom-0.5 w-0.5 bg-yellow-600 rounded-full opacity-40" />

        {/* Energy trail along bullet */}
        <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-r from-amber-400/20 via-amber-500/40 to-transparent blur-sm" />
      </motion.div>

      <motion.div
        className="fixed pointer-events-none"
        style={{
          left: bulletX,
          top: bulletY,
          opacity: trailOpacity,
        }}
      >
        <div className="absolute w-32 h-32 rounded-full bg-gradient-radial from-amber-500 to-transparent blur-3xl opacity-20" />
      </motion.div>

      <motion.div
        className="fixed pointer-events-none"
        style={{
          left: bulletX,
          top: bulletY,
          opacity: useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 0.5]),
        }}
      >
        <div className="absolute inset-0 w-24 h-24 -left-12 -top-12">
          <div className="absolute left-1/2 top-0 w-0.5 h-24 bg-gradient-to-b from-amber-400 to-transparent" />

          <div className="absolute left-0 top-1/2 w-24 h-0.5 bg-gradient-to-r from-amber-400 to-transparent" />

          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-amber-400 opacity-60" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-amber-400 opacity-60" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-amber-400 opacity-60" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-amber-400 opacity-60" />
        </div>
      </motion.div>
    </div>
  );
};
