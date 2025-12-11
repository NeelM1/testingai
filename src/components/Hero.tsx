'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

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
      className="relative min-h-screen flex items-center justify-between px-8 md:px-16 lg:px-24 py-20 overflow-hidden"
      style={{ opacity, y }}
    >
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1000 800">
          <defs>
            <pattern
              id="heroGrid"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M100,0 L0,0 0,100"
                fill="none"
                stroke="rgba(248, 183, 58, 0.2)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="1000" height="800" fill="url(#heroGrid)" />
        </svg>
      </div>

      <motion.div
        className="relative z-10 flex-1 max-w-2xl"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="w-20 h-1 mb-8 bg-gradient-to-r from-amber-500 to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        />

        <motion.h1
          className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none mb-6"
          style={{
            background: 'linear-gradient(135deg, #F8B73A 0%, #C8C8CC 50%, #F8B73A 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          SENTRY
        </motion.h1>

        <motion.h2
          className="text-2xl md:text-3xl font-light text-chrome mb-8 tracking-widest"
          style={{ letterSpacing: '-0.01em' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Precision. Awareness. Control.
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-gray-300 mb-12 leading-relaxed max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Advanced tactical awareness system. Real-time situational intelligence. Engineered for autonomous environments.
        </motion.p>

        <motion.button
          className="relative px-8 py-4 bg-amber-500 text-midnight-900 font-bold text-lg tracking-wide hover:bg-amber-400 transition-all duration-300 group overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
            animate={{ x: [-1000, 1000] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
          <span className="relative z-10">Request Access</span>
        </motion.button>

        <motion.div
          className="mt-12 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-sm text-gray-400">System Ready</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="hidden lg:flex flex-1 relative justify-center items-center"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative w-80 h-80">
          <div className="absolute inset-0 border-2 border-amber-500 opacity-60" />
          <div className="absolute -inset-2 border border-chrome opacity-20" />

          <div className="absolute inset-4 border border-gray-700 opacity-40">
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-4 p-4">
              {Array.from({ length: 9 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="border border-amber-500 opacity-0 bg-gradient-to-br from-amber-500 to-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.4, 0] }}
                  transition={{
                    delay: i * 0.1,
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              ))}
            </div>
          </div>

          <motion.div
            className="absolute top-1/2 left-1/2 w-16 h-16 -translate-x-1/2 -translate-y-1/2"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <div className="w-full h-full border-2 border-amber-500 rounded-full opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2 h-2 bg-amber-500 rounded-full" />
            </div>
          </motion.div>

          {[
            'top-0 left-0',
            'top-0 right-0',
            'bottom-0 left-0',
            'bottom-0 right-0',
          ].map((pos, i) => (
            <motion.div
              key={i}
              className={`absolute w-3 h-3 border-l-2 border-t-2 border-amber-500 opacity-60 ${pos}`}
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ delay: i * 0.3, duration: 1.5, repeat: Infinity }}
            />
          ))}

          <div className="absolute -bottom-8 left-0 right-0 text-center">
            <p className="text-sm text-amber-500 font-mono">SYSTEM ONLINE</p>
          </div>
        </div>
      </motion.div>

      <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-amber-500 opacity-40" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-amber-500 opacity-40" />
    </motion.section>
  );
};
