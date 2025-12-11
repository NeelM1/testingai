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

  // Curved trajectory for realistic bullet path
  const bulletX = useTransform(scrollYProgress, [0, 1], [0, windowSize.width * 0.85]);
  const bulletY = useTransform(scrollYProgress, [0, 1], [100, windowSize.height * 0.75]);
  
  // Add curve effect - simplified approach
  const curvedY = useTransform(scrollYProgress, [0, 0.5, 1], [100, windowSize.height * 0.75 - 80, windowSize.height * 0.75]);

  const rotation = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1.2, 1, 0.9]);
  
  const trailOpacity = useTransform(scrollYProgress, (value) => {
    return Math.min(value * 1.5, 1);
  });

  // Target position (appears near end of trajectory)
  const targetOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);
  const targetScale = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-20">
      {/* Bullet Trail */}
      <motion.div
        className="fixed w-96 h-3 pointer-events-none"
        style={{
          left: bulletX,
          top: curvedY,
          opacity: trailOpacity,
        }}
      >
        <div className="w-full h-full bg-gradient-to-r from-transparent via-amber-500 to-transparent blur-md" />
        <div className="absolute top-1 w-full h-1 bg-gradient-to-r from-amber-400 to-transparent blur-sm" />
      </motion.div>

      {/* Realistic Bullet Design */}
      <motion.div
        className="fixed w-20 h-6 pointer-events-none"
        style={{
          left: bulletX,
          top: curvedY,
          x: -40,
          y: -12,
          rotate: rotation,
          scale: scale,
        }}
      >
        {/* Bullet casing */}
        <div className="absolute left-0 top-0 w-12 h-full bg-gradient-to-b from-amber-600 via-amber-500 to-amber-700 rounded-l-full shadow-lg">
          <div className="absolute inset-1 bg-gradient-to-b from-amber-400 to-amber-600 rounded-l-full" />
        </div>

        {/* Bullet tip */}
        <div className="absolute left-12 top-0 w-8 h-full">
          <div className="w-full h-full bg-gradient-to-r from-gray-300 via-gray-200 to-gray-100 rounded-r-full shadow-lg border-r border-gray-100">
            <div className="absolute right-2 top-1/2 w-2 h-3 bg-gradient-to-b from-gray-400 to-gray-600 rounded transform -translate-y-1/2" />
          </div>
        </div>

        {/* Bullet ridges */}
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute left-1 w-1 h-4 bg-amber-800 rounded-full opacity-60"
            style={{ left: `${i * 3 + 2}px`, top: '1px' }}
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ delay: i * 0.05, duration: 0.3, repeat: Infinity }}
          />
        ))}

        {/* Bullet glow effect */}
        <div className="absolute inset-0 bg-gradient-radial from-amber-400/30 to-transparent blur-xl" />
        
        {/* Muzzle flash effect when close to target */}
        <motion.div
          className="absolute -right-4 top-1/2 w-6 h-8 bg-gradient-to-r from-amber-300 to-amber-500 rounded-full transform -translate-y-1/2"
          animate={{ opacity: [0, 1, 0], scaleX: [0.5, 1.5, 0.5] }}
          transition={{ duration: 0.2, repeat: Infinity }}
        />
      </motion.div>

      {/* Enhanced ambient trail */}
      <motion.div
        className="fixed pointer-events-none"
        style={{
          left: bulletX,
          top: curvedY,
          opacity: trailOpacity,
        }}
      >
        <div className="absolute w-40 h-40 rounded-full bg-gradient-radial from-amber-500/20 to-transparent blur-3xl -left-20 -top-20" />
      </motion.div>

      {/* Target Design */}
      <motion.div
        className="fixed pointer-events-none"
        style={{
          left: useTransform(scrollYProgress, [0, 1], [0, windowSize.width * 0.9]),
          top: useTransform(scrollYProgress, [0, 1], [0, windowSize.height * 0.8]),
          opacity: targetOpacity,
          scale: targetScale,
        }}
      >
        {/* Target center */}
        <div className="absolute w-8 h-8 bg-red-500 rounded-full border-4 border-red-300 shadow-lg">
          <motion.div
            className="absolute inset-1 bg-red-400 rounded-full"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </div>

        {/* Target rings */}
        <motion.div
          className="absolute w-16 h-16 border-2 border-red-400 rounded-full -left-4 -top-4"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-24 h-24 border border-red-300 rounded-full -left-8 -top-8"
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
        />

        {/* Target stand */}
        <div className="absolute top-16 left-6 w-1 h-16 bg-gray-600" />
        <div className="absolute top-28 left-2 w-8 h-2 bg-gray-600 rounded" />

        {/* Target status indicator */}
        <motion.div
          className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="flex items-center justify-center gap-2 mb-1">
            <motion.div
              className="w-2 h-2 rounded-full bg-red-500"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="text-xs font-mono text-red-400 tracking-wider">
              TARGET LOCKED
            </span>
          </div>
        </motion.div>

        {/* Hit effect when bullet reaches target */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: useTransform(scrollYProgress, [0.95, 0.98], [0, 1]),
            scale: useTransform(scrollYProgress, [0.95, 0.98], [0.5, 2]),
          }}
        >
          <div className="absolute w-32 h-32 -left-12 -top-12">
            {/* Explosion effect */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-8 bg-gradient-to-b from-amber-400 to-transparent rounded-full"
                style={{
                  top: '50%',
                  left: '50%',
                  transformOrigin: '0 50%',
                  transform: `translate(-50%, -50%) rotate(${i * 60}deg)`,
                }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: [0, 1, 0] }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Crosshair overlay */}
      <motion.div
        className="fixed pointer-events-none"
        style={{
          left: bulletX,
          top: curvedY,
          opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]),
        }}
      >
        <div className="absolute w-12 h-12 -left-6 -top-6">
          {/* Crosshair lines */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-amber-400 transform -translate-y-1/2" />
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-amber-400 transform -translate-x-1/2" />
          
          {/* Corner brackets */}
          <div className="absolute top-0 left-0 w-4 h-4">
            <div className="absolute top-0 left-0 w-2 h-px bg-amber-400" />
            <div className="absolute top-0 left-0 w-px h-2 bg-amber-400" />
          </div>
          <div className="absolute top-0 right-0 w-4 h-4">
            <div className="absolute top-0 right-0 w-2 h-px bg-amber-400" />
            <div className="absolute top-0 right-0 w-px h-2 bg-amber-400" />
          </div>
          <div className="absolute bottom-0 left-0 w-4 h-4">
            <div className="absolute bottom-0 left-0 w-2 h-px bg-amber-400" />
            <div className="absolute bottom-0 left-0 w-px h-2 bg-amber-400" />
          </div>
          <div className="absolute bottom-0 right-0 w-4 h-4">
            <div className="absolute bottom-0 right-0 w-2 h-px bg-amber-400" />
            <div className="absolute bottom-0 right-0 w-px h-2 bg-amber-400" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
