'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export const KineticDiagram = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);
  const rotation = useTransform(scrollYProgress, [0, 1], [0, 360]);

  // Sensor states for interactive simulation
  const [activeSensors, setActiveSensors] = useState(new Set());
  const [threatLevel, setThreatLevel] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('LOW');

  // Simulate sensor activity
  useEffect(() => {
    const interval = setInterval(() => {
      const sensorId = Math.floor(Math.random() * 16);
      setActiveSensors(prev => {
        const newSet = new Set(prev);
        if (Math.random() > 0.6) {
          newSet.add(sensorId);
        } else {
          newSet.delete(sensorId);
        }
        return newSet;
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  // Threat level simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const levels: ('LOW' | 'MEDIUM' | 'HIGH')[] = ['LOW', 'MEDIUM', 'HIGH'];
      setThreatLevel(levels[Math.floor(Math.random() * levels.length)]);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const getThreatColor = () => {
    switch (threatLevel) {
      case 'LOW': return 'text-green-400';
      case 'MEDIUM': return 'text-amber-400';
      case 'HIGH': return 'text-red-400';
      default: return 'text-green-400';
    }
  };

  const getThreatBg = () => {
    switch (threatLevel) {
      case 'LOW': return 'from-green-400/20 to-green-600/10';
      case 'MEDIUM': return 'from-amber-400/20 to-amber-600/10';
      case 'HIGH': return 'from-red-400/20 to-red-600/10';
      default: return 'from-green-400/20 to-green-600/10';
    }
  };

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-8 md:px-20 lg:px-32 py-40 overflow-hidden"
      style={{ opacity, scale }}
    >
      {/* Enhanced Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <pattern
              id="diagramGrid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M60,0 L0,0 0,60"
                fill="none"
                stroke="rgba(248, 183, 58, 0.3)"
                strokeWidth="1"
              />
              <circle cx="30" cy="30" r="1" fill="rgba(248, 183, 58, 0.4)" />
            </pattern>
            <radialGradient id="diagramGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(248, 183, 58, 0.1)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill="url(#diagramGrid)" />
          <circle cx="600" cy="400" r="200" fill="url(#diagramGlow)" />
        </svg>
      </div>

      <motion.div
        className="text-center mb-20 relative z-10"
        initial={{ opacity: 0, y: 30 }}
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
            className="h-px w-24 bg-gradient-to-r from-transparent to-amber-500"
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
            TACTICAL INTERFACE
          </motion.span>
          <motion.div
            className="h-px w-24 bg-gradient-to-l from-transparent to-amber-500"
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
          SYSTEM VISUALIZATION
        </motion.h2>

        <motion.p
          className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          viewport={{ once: false }}
        >
          Advanced tactical interface with real-time grid analysis, neural network integration, 
          and autonomous threat assessment protocols.
        </motion.p>
      </motion.div>

      {/* Enhanced Main Diagram */}
      <motion.div
        className="relative w-full max-w-6xl mx-auto"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        viewport={{ once: false }}
      >
        <div className="relative aspect-square bg-gradient-to-br from-midnight-900/95 to-midnight-800/95 border-2 border-amber-500/60 overflow-hidden rounded-3xl backdrop-blur-sm shadow-2xl">
          {/* Central Processing Unit */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-40 h-40 -translate-x-1/2 -translate-y-1/2"
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          >
            <div className="absolute inset-0 border-2 border-amber-500 rounded-full opacity-80" />
            <div className="absolute inset-2 border border-amber-400 rounded-full opacity-60" />
            <div className="absolute inset-4 border border-amber-300 rounded-full opacity-40" />
            
            <motion.div
              className="absolute top-1/2 left-1/2 w-4 h-4 -translate-x-1/2 -translate-y-1/2 bg-amber-500 rounded-full shadow-lg"
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(248, 183, 58, 0.5)',
                  '0 0 40px rgba(248, 183, 58, 0.8)',
                  '0 0 20px rgba(248, 183, 58, 0.5)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="absolute inset-1 bg-amber-300 rounded-full animate-pulse" />
            </motion.div>
          </motion.div>

          {/* Rotating Scanner */}
          <motion.svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            style={{ pointerEvents: 'none' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          >
            <motion.circle
              cx="50"
              cy="50"
              r="35"
              fill="none"
              stroke="rgba(248, 183, 58, 0.4)"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.circle
              cx="50"
              cy="50"
              r="25"
              fill="none"
              stroke="rgba(248, 183, 58, 0.3)"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
            />
            <motion.circle
              cx="50"
              cy="50"
              r="15"
              fill="none"
              stroke="rgba(248, 183, 58, 0.2)"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            />
          </motion.svg>

          {/* Sensor Grid */}
          <div className="absolute inset-8 grid grid-cols-4 grid-rows-4 gap-4">
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.div
                key={i}
                className="relative"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                viewport={{ once: false }}
              >
                <motion.div
                  className="w-full h-full border border-amber-500/40 rounded-lg bg-amber-500/5 hover:bg-amber-500/20 transition-colors duration-300"
                  animate={{
                    backgroundColor: activeSensors.has(i) 
                      ? 'rgba(248, 183, 58, 0.2)' 
                      : 'rgba(248, 183, 58, 0.05)',
                    borderColor: activeSensors.has(i) 
                      ? 'rgba(248, 183, 58, 0.8)' 
                      : 'rgba(248, 183, 58, 0.4)',
                  }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeSensors.has(i) && (
                    <motion.div
                      className="absolute inset-0 rounded-lg border-2 border-amber-400"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Threat Level Indicator */}
          <motion.div
            className="absolute top-8 left-8 bg-midnight-800/90 border border-gray-600 rounded-xl p-4 backdrop-blur-sm"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            viewport={{ once: false }}
          >
            <div className="flex items-center gap-3 mb-3">
              <motion.div
                className={`w-3 h-3 rounded-full ${getThreatColor().replace('text-', 'bg-')}`}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-sm font-mono text-gray-400">THREAT LEVEL</span>
            </div>
            <motion.div
              className={`text-2xl font-bold ${getThreatColor()}`}
              key={threatLevel}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {threatLevel}
            </motion.div>
          </motion.div>

          {/* Processing Status */}
          <motion.div
            className="absolute top-8 right-8 bg-midnight-800/90 border border-gray-600 rounded-xl p-4 backdrop-blur-sm"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            viewport={{ once: false }}
          >
            <div className="flex items-center gap-3 mb-3">
              <motion.div
                className="w-3 h-3 rounded-full bg-green-400"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-mono text-gray-400">STATUS</span>
            </div>
            <div className="text-2xl font-bold text-green-400">ONLINE</div>
          </motion.div>

          {/* Bottom Status Bar */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 bg-midnight-900/90 border-t border-gray-700 px-6 py-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            viewport={{ once: false }}
          >
            <div className="flex justify-between items-center">
              <motion.div
                className="flex items-center gap-4"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <motion.span className="text-amber-500 text-xl">●</motion.span>
                <span className="font-mono text-gray-400 tracking-wider">ANALYZING</span>
              </motion.div>
              
              <div className="flex items-center gap-8 text-sm font-mono text-gray-400">
                <span>SCAN RANGE: 360°</span>
                <span>FREQUENCY: 1000 Hz</span>
                <motion.span
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  ● ACTIVE
                </motion.span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Enhanced Specifications Grid */}
      <motion.div
        className="mt-20 grid md:grid-cols-4 gap-8 w-full max-w-6xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        viewport={{ once: false }}
      >
        {[
          { 
            label: 'Processing Latency', 
            value: '<1ms',
            description: 'Quantum-enhanced processing',
            icon: 'speed'
          },
          { 
            label: 'Detection Range', 
            value: '360°',
            description: 'Omnidirectional coverage',
            icon: 'radar'
          },
          { 
            label: 'Update Frequency', 
            value: '1000 Hz',
            description: 'Real-time data processing',
            icon: 'pulse'
          },
          { 
            label: 'Accuracy Threshold', 
            value: '99.97%',
            description: 'Military-grade precision',
            icon: 'target'
          },
        ].map((spec, i) => (
          <motion.div 
            key={i} 
            className="group relative p-8 bg-gradient-to-br from-midnight-800/90 to-midnight-700/90 border border-gray-700 hover:border-amber-500/50 transition-all duration-500 rounded-2xl backdrop-blur-sm hover:transform hover:scale-105"
            initial={{ opacity: 0, y: 30, rotateY: -10 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ delay: i * 0.1 + 0.3, duration: 0.8 }}
            viewport={{ once: false }}
            whileHover={{ y: -10 }}
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            
            <div className="relative z-10">
              <motion.div
                className="mb-4 group-hover:scale-110 transition-transform duration-300"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
              >
                {spec.icon === 'speed' && (
                  <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )}
                {spec.icon === 'radar' && (
                  <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )}
                {spec.icon === 'pulse' && (
                  <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                )}
                {spec.icon === 'target' && (
                  <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2v20M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 01-4-10z" />
                  </svg>
                )}
              </motion.div>
              
              <p className="text-gray-500 text-sm font-mono mb-2 tracking-wider">{spec.label}</p>
              <p className="text-3xl font-bold text-amber-500 mb-2">{spec.value}</p>
              <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">
                {spec.description}
              </p>
            </div>

            {/* Corner accent */}
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-amber-500/30 group-hover:border-amber-500/60 transition-colors duration-500" />
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Processing Animation */}
      <motion.div
        className="mt-16 flex items-center justify-center gap-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        viewport={{ once: false }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-amber-500"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              delay: i * 0.2,
              repeatDelay: 1
            }}
          />
        ))}
      </motion.div>
    </motion.section>
  );
};
