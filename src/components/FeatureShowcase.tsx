'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    title: 'Adaptive Tracking UI',
    description: 'Real-time dynamic interface that adapts to environmental changes and threat assessment levels.',
    icon: '⚡',
  },
  {
    title: 'Predictive Motion Engine',
    description: 'Advanced algorithms predict object trajectories with sub-millisecond latency.',
    icon: '🎯',
  },
  {
    title: '360° Situational Awareness',
    description: 'Omnidirectional sensor fusion providing complete environmental intelligence.',
    icon: '🛡️',
  },
];

export const FeatureShowcase = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-8 md:px-16 lg:px-24 py-32 overflow-hidden"
      style={{ opacity, y }}
    >
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
      >
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-amber-500" />
          <h2 className="text-sm font-mono text-amber-500 tracking-widest">CAPABILITIES</h2>
          <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-amber-500" />
        </div>
        <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-4" style={{ letterSpacing: '-0.02em' }}>
          What Is SENTRY
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Engineered for precision. Built for autonomy. Designed for the future.
        </p>
      </motion.div>

      <div className="w-full max-w-6xl grid md:grid-cols-3 gap-8 lg:gap-6">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            className="group relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            viewport={{ once: false }}
            whileHover={{ y: -10 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-midnight-700 to-midnight-800 border border-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative p-8 border border-gray-700 group-hover:border-amber-500 transition-colors duration-300 backdrop-blur-sm">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-chrome mb-4 group-hover:text-amber-400 transition-colors duration-300">
                {feature.title}
              </h3>

              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">
                {feature.description}
              </p>

              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-amber-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
              />

              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-500 opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
            </div>

            <motion.div
              className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-transparent opacity-0 group-hover:opacity-20 blur-lg -z-10 transition-opacity duration-300"
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-24 w-32 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        viewport={{ once: false }}
      />
    </motion.section>
  );
};
