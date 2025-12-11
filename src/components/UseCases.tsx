'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const useCases = [
  {
    title: 'Industrial Automation',
    description: 'Real-time motion tracking for precision manufacturing and robotic arm control systems.',
    icon: '⚙️',
  },
  {
    title: 'Robotics Perception',
    description: 'Advanced spatial awareness enabling autonomous navigation and obstacle avoidance.',
    icon: '🤖',
  },
  {
    title: 'Autonomous Monitoring',
    description: 'Continuous environmental surveillance with predictive alert systems.',
    icon: '📡',
  },
  {
    title: 'Safety Systems',
    description: 'Rapid response mechanisms for threat detection and prevention.',
    icon: '⚡',
  },
];

export const UseCases = () => {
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
          <h2 className="text-sm font-mono text-amber-500 tracking-widest">APPLICATIONS</h2>
          <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-amber-500" />
        </div>
        <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-4" style={{ letterSpacing: '-0.02em' }}>
          Real-World Applications
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Deployed across industries for mission-critical awareness
        </p>
      </motion.div>

      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8">
        {useCases.map((useCase, idx) => (
          <motion.div
            key={idx}
            className="group relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15, duration: 0.6 }}
            viewport={{ once: false }}
          >
            <div className="relative h-full p-8 border border-gray-700 hover:border-amber-500 transition-all duration-300 backdrop-blur-sm overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              />

              <div className="relative z-10">
                <div className="text-5xl mb-6 inline-block group-hover:scale-110 transition-transform duration-300">
                  {useCase.icon}
                </div>

                <h3 className="text-2xl font-bold text-chrome mb-4 group-hover:text-amber-400 transition-colors duration-300">
                  {useCase.title}
                </h3>

                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">
                  {useCase.description}
                </p>

                <motion.div
                  className="mt-6 h-0.5 bg-gradient-to-r from-amber-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                />
              </div>

              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-amber-500 opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
            </div>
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
