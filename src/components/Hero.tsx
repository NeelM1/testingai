'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SpinningGun } from './SpinningGun';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-between px-8 md:px-20 lg:px-32 py-32 overflow-hidden"
      style={{ opacity, y }}
    >
      {/* Enhanced Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1200 900">
          <defs>
            <pattern
              id="heroGrid"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M80,0 L0,0 0,80"
                fill="none"
                stroke="rgba(248, 183, 58, 0.3)"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(248, 183, 58, 0.1)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="1200" height="900" fill="url(#heroGrid)" />
          <circle cx="600" cy="450" r="300" fill="url(#heroGlow)" />
        </svg>
      </div>

      <div className="relative z-10 w-full grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
        {/* Left Content */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-amber-500 to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            />
            <motion.span
              className="text-sm font-mono text-amber-500 tracking-[0.2em]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              NEXT-GEN DEFENSE SYSTEM
            </motion.span>
          </motion.div>

          <motion.h1
            className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] mb-8"
            style={{
              background: 'linear-gradient(135deg, #F8B73A 0%, #C8C8CC 30%, #F8B73A 70%, #C8C8CC 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.03em',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            SENTRY
          </motion.h1>

          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-light text-chrome mb-10 tracking-wide"
            style={{ letterSpacing: '-0.01em' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Precision. Awareness. Control.
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Advanced tactical awareness system with real-time situational intelligence. 
            Engineered for autonomous defense environments with sub-millisecond response times.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <motion.button
              className="relative px-10 py-5 bg-gradient-to-r from-amber-500 to-amber-400 text-midnight-900 font-bold text-lg tracking-wide hover:from-amber-400 hover:to-amber-300 transition-all duration-300 group overflow-hidden rounded-lg shadow-2xl"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(248, 183, 58, 0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30"
                animate={{ x: [-1000, 1000] }}
                transition={{ repeat: Infinity, duration: 3, repeatDelay: 2 }}
              />
              <span className="relative z-10">Request System Access</span>
            </motion.button>

            <motion.button
              className="px-10 py-5 border-2 border-amber-500 text-amber-500 font-bold text-lg tracking-wide hover:bg-amber-500 hover:text-midnight-900 transition-all duration-300 rounded-lg backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              View Specifications
            </motion.button>
          </motion.div>

          <motion.div
            className="flex items-center gap-4 pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <motion.div
              className="w-3 h-3 rounded-full bg-amber-500"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-gray-400 font-mono tracking-wider">SYSTEM OPERATIONAL</span>
            <motion.div
              className="w-8 h-px bg-gradient-to-r from-amber-500 to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            />
          </motion.div>
        </motion.div>

        {/* Right Content - Spinning Gun */}
        <motion.div
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
        >
          <SpinningGun />
        </motion.div>
      </div>

      {/* Ambient corner elements */}
      <div className="absolute top-12 left-12 w-16 h-16 border-t-2 border-l-2 border-amber-500 opacity-40" />
      <div className="absolute bottom-12 right-12 w-16 h-16 border-b-2 border-r-2 border-amber-500 opacity-40" />
      
      {/* Additional scan lines */}
      <motion.div
        className="absolute left-0 top-1/4 w-full h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-30"
        animate={{ x: [-100, 100] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute left-0 top-3/4 w-full h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-20"
        animate={{ x: [100, -100] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
      />
    </motion.section>
  );
};
