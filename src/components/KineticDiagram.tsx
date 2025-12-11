'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const KineticDiagram = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-8 md:px-16 lg:px-24 py-32 overflow-hidden"
      style={{ opacity, scale }}
    >
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
      >
        <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-4" style={{ letterSpacing: '-0.02em' }}>
          System Visualization
        </h2>
        <p className="text-lg text-gray-400">
          Advanced tactical interface with real-time grid analysis
        </p>
      </motion.div>

      <motion.div
        className="relative w-full max-w-4xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
      >
        <div className="relative aspect-square bg-midnight-800 border-2 border-amber-500 overflow-hidden">
          <svg className="absolute inset-0 w-full h-full opacity-40">
            <defs>
              <pattern
                id="diagramGrid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M40,0 L0,0 0,40"
                  fill="none"
                  stroke="rgba(248, 183, 58, 0.3)"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diagramGrid)" />
          </svg>

          <motion.div
            className="absolute top-1/2 left-1/2 w-32 h-32 -translate-x-1/2 -translate-y-1/2"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          >
            <div className="absolute inset-0 border-2 border-amber-500 rounded-full opacity-60" />

            <div className="absolute inset-4 border border-amber-500 rounded-full opacity-40" />

            <div className="absolute inset-8 border-2 border-amber-500 rounded-full opacity-60" />

            <div className="absolute top-1/2 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 bg-amber-500 rounded-full" />
          </motion.div>

          <motion.svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            style={{ pointerEvents: 'none' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          >
            <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(248, 183, 58, 0.3)" strokeWidth="0.5" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(248, 183, 58, 0.3)" strokeWidth="0.5" />
            <line x1="15" y1="15" x2="85" y2="85" stroke="rgba(248, 183, 58, 0.2)" strokeWidth="0.5" />
            <line x1="85" y1="15" x2="15" y2="85" stroke="rgba(248, 183, 58, 0.2)" strokeWidth="0.5" />
          </motion.svg>

          {[
            { top: '5%', left: '5%' },
            { top: '5%', right: '5%' },
            { bottom: '5%', left: '5%' },
            { bottom: '5%', right: '5%' },
          ].map((pos, i) => (
            <motion.div
              key={i}
              className="absolute w-8 h-8 border-2 border-amber-500 opacity-40"
              style={pos}
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ delay: i * 0.3, duration: 1.5, repeat: Infinity }}
            />
          ))}

          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="absolute inset-0 border border-amber-500 rounded-full opacity-50" />
          </motion.div>

          <motion.div
            className="absolute left-0 right-0 h-0.5 bg-gradient-to-b from-amber-500 to-transparent"
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </div>

        <div className="mt-8 flex justify-between items-center text-sm font-mono text-gray-400">
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-amber-500">●</span> TRACKING
          </motion.div>
          <div>SCAN RANGE: 360°</div>
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          >
            <span className="text-amber-500">●</span> ACTIVE
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="mt-20 grid md:grid-cols-2 gap-8 w-full max-w-4xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: false }}
      >
        {[
          { label: 'Processing Latency', value: '<1ms' },
          { label: 'Detection Range', value: '360°' },
          { label: 'Update Frequency', value: '1000 Hz' },
          { label: 'Accuracy Threshold', value: '99.97%' },
        ].map((spec, i) => (
          <div key={i} className="p-6 border border-gray-700 hover:border-amber-500 transition-colors duration-300">
            <p className="text-gray-500 text-sm font-mono mb-2">{spec.label}</p>
            <p className="text-2xl font-bold text-amber-500">{spec.value}</p>
          </div>
        ))}
      </motion.div>
    </motion.section>
  );
};
