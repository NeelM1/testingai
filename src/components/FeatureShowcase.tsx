'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ShieldIcon, RadarIcon, TargetIcon, CircuitIcon } from './CustomIcons';

const features = [
  {
    title: 'Adaptive Tracking UI',
    description: 'Real-time dynamic interface with neural network integration that adapts to environmental changes and multi-threat assessment levels.',
    icon: RadarIcon,
    specs: ['<1ms Response Time', '360° Coverage', 'AI-Powered'],
    gradient: 'from-amber-500/20 to-amber-600/10',
  },
  {
    title: 'Predictive Motion Engine',
    description: 'Advanced quantum-processing algorithms predict object trajectories with sub-millisecond latency and 99.97% accuracy.',
    icon: TargetIcon,
    specs: ['99.97% Accuracy', 'Quantum Processing', 'Sub-ms Latency'],
    gradient: 'from-amber-500/20 to-orange-600/10',
  },
  {
    title: '360° Situational Awareness',
    description: 'Omnidirectional sensor fusion providing complete environmental intelligence with multi-spectrum threat detection.',
    icon: ShieldIcon,
    specs: ['Multi-Spectrum', 'Full Coverage', 'Threat Detection'],
    gradient: 'from-amber-500/20 to-yellow-600/10',
  },
  {
    title: 'Neural Network Processing',
    description: 'Deep learning architecture with real-time pattern recognition and autonomous decision-making capabilities.',
    icon: CircuitIcon,
    specs: ['Deep Learning', 'Pattern Recognition', 'Autonomous'],
    gradient: 'from-amber-500/20 to-amber-700/10',
  },
];

export const FeatureShowcase = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [150, 0]);

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-8 md:px-20 lg:px-32 py-40 overflow-hidden"
      style={{ opacity, y }}
    >
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <pattern
              id="featureGrid"
              width="120"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M120,0 L0,0 0,120"
                fill="none"
                stroke="rgba(248, 183, 58, 0.2)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#featureGrid)" />
        </svg>
      </div>

      <motion.div
        className="text-center mb-24 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: false }}
      >
        <motion.div
          className="flex items-center justify-center gap-6 mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: false }}
        >
          <motion.div
            className="h-px w-20 bg-gradient-to-r from-transparent to-amber-500"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: false }}
          />
          <motion.span
            className="text-sm font-mono text-amber-500 tracking-[0.3em] font-bold"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: false }}
          >
            CORE CAPABILITIES
          </motion.span>
          <motion.div
            className="h-px w-20 bg-gradient-to-l from-transparent to-amber-500"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: false }}
          />
        </motion.div>

        <motion.h2
          className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8"
          style={{
            background: 'linear-gradient(135deg, #F8B73A 0%, #C8C8CC 50%, #F8B73A 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.025em',
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          viewport={{ once: false }}
        >
          ADVANCED SYSTEMS
        </motion.h2>

        <motion.p
          className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          viewport={{ once: false }}
        >
          Next-generation defense technology with quantum processing capabilities, 
          designed for autonomous threat detection and neutralization in multi-domain operations.
        </motion.p>
      </motion.div>

      {/* Enhanced Feature Grid */}
      <div className="w-full max-w-7xl grid md:grid-cols-2 gap-12 lg:gap-16 relative z-10">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            className="group relative"
            initial={{ opacity: 0, y: 80, rotateY: -15 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ 
              delay: idx * 0.2, 
              duration: 1, 
              ease: 'easeOut',
              type: 'spring',
              stiffness: 100
            }}
            viewport={{ once: false }}
            whileHover={{ 
              y: -20,
              rotateY: 5,
              transition: { duration: 0.3, ease: 'easeOut' }
            }}
          >
            {/* Enhanced Card Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />
            <div className="absolute inset-0 bg-midnight-800/95 border border-gray-700 group-hover:border-amber-500/50 transition-colors duration-500 rounded-2xl backdrop-blur-sm" />
            
            {/* Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-orange-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10" />

            <div className="relative p-12 rounded-2xl">
              {/* Icon Container */}
              <motion.div
                className="mb-8 relative"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ delay: idx * 0.2 + 0.3, duration: 0.8, type: 'spring' }}
                viewport={{ once: false }}
              >
                <div className="relative p-6 bg-midnight-700/50 rounded-2xl border border-gray-600 group-hover:border-amber-500/50 transition-colors duration-500">
                  <feature.icon 
                    size={80} 
                    className="text-amber-500 group-hover:text-amber-400 transition-colors duration-500" 
                  />
                  
                  {/* Pulse ring */}
                  <motion.div
                    className="absolute inset-0 border-2 border-amber-500/30 rounded-2xl"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity, delay: idx * 0.5 }}
                  />
                </div>
              </motion.div>

              {/* Content */}
              <div className="space-y-6">
                <motion.h3
                  className="text-3xl md:text-4xl font-bold text-chrome group-hover:text-amber-400 transition-colors duration-500 leading-tight"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.2 + 0.5, duration: 0.8 }}
                  viewport={{ once: false }}
                >
                  {feature.title}
                </motion.h3>

                <motion.p
                  className="text-lg text-gray-300 group-hover:text-gray-200 transition-colors duration-500 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2 + 0.7, duration: 0.8 }}
                  viewport={{ once: false }}
                >
                  {feature.description}
                </motion.p>

                {/* Specs */}
                <motion.div
                  className="flex flex-wrap gap-3 pt-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: idx * 0.2 + 0.9, duration: 0.8 }}
                  viewport={{ once: false }}
                >
                  {feature.specs.map((spec, specIdx) => (
                    <motion.span
                      key={specIdx}
                      className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-mono rounded-full group-hover:bg-amber-500/20 transition-colors duration-500"
                      whileHover={{ scale: 1.05, y: -2 }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.2 + 1 + specIdx * 0.1, duration: 0.5 }}
                      viewport={{ once: false }}
                    >
                      {spec}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Bottom accent line */}
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-amber-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ width: '100%' }}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.5 }}
              />

              {/* Corner accent */}
              <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-amber-500/30 group-hover:border-amber-500/60 transition-colors duration-500" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom separator */}
      <motion.div
        className="mt-24 flex items-center justify-center gap-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        viewport={{ once: false }}
      >
        <div className="h-px w-24 bg-gradient-to-r from-transparent to-amber-500" />
        <motion.div
          className="w-3 h-3 rounded-full bg-amber-500"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <div className="h-px w-24 bg-gradient-to-l from-transparent to-amber-500" />
      </motion.div>
    </motion.section>
  );
};
