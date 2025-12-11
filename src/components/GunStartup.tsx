'use client';

import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';

export const GunStartup = () => {
  const controls = useAnimation();
  const [isComplete, setIsComplete] = useState(false);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const startupSequence = async () => {
      // Stage 1: System boot (0-2s)
      setStage(1);
      await controls.start({
        opacity: [0, 1],
        scale: [0.8, 1],
        transition: { duration: 1 }
      });

      // Stage 2: Calibration (2-4s)
      setStage(2);
      await controls.start({
        x: [-5, 5, -5, 0],
        y: [-3, 3, -3, 0],
        transition: { duration: 2, repeat: 2, repeatType: 'reverse' }
      });

      // Stage 3: Targeting system (4-6s)
      setStage(3);
      await controls.start({
        rotateY: [0, 10, -10, 0],
        transition: { duration: 2 }
      });

      // Stage 4: Power charge (6-8s)
      setStage(4);
      await controls.start({
        scale: [1, 1.1, 1],
        boxShadow: [
          '0 0 0px rgba(248, 183, 58, 0)',
          '0 0 30px rgba(248, 183, 58, 0.8)',
          '0 0 60px rgba(248, 183, 58, 0.4)',
          '0 0 30px rgba(248, 183, 58, 0.8)',
          '0 0 0px rgba(248, 183, 58, 0)'
        ],
        transition: { duration: 2 }
      });

      // Stage 5: Ready state (8-10s)
      setStage(5);
      await controls.start({
        opacity: [1, 0.8, 1],
        transition: { duration: 2, repeat: 2 }
      });

      setIsComplete(true);
    };

    startupSequence();
  }, [controls]);

  const getStageText = () => {
    switch (stage) {
      case 1: return 'INITIALIZING SYSTEMS...';
      case 2: return 'CALIBRATING TARGETING...';
      case 3: return 'ENGAGING SENSORS...';
      case 4: return 'CHARGING WEAPON SYSTEMS...';
      case 5: return 'SYSTEMS READY';
      default: return 'BOOTING...';
    }
  };

  if (isComplete) return null;

  return (
    <div className="fixed inset-0 bg-midnight-900/90 backdrop-blur-sm flex items-center justify-center z-50">
      <motion.div
        animate={controls}
        className="text-center space-y-8"
      >
        {/* Tactical Gun Visual */}
        <div className="relative mx-auto w-80 h-40">
          {/* Gun Base */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-900 rounded-lg border-2 border-amber-500/30 shadow-2xl">
            {/* Gun Details */}
            <div className="absolute top-4 left-4 w-6 h-2 bg-amber-500/60 rounded" />
            <div className="absolute top-4 right-4 w-4 h-2 bg-amber-500/60 rounded" />
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-16 h-3 bg-gray-600 rounded border border-amber-500/40" />
            
            {/* Barrel */}
            <div className="absolute top-6 right-0 w-16 h-6 bg-gradient-to-r from-gray-900 to-black rounded-r border-l border-amber-500/50">
              <div className="absolute inset-1 bg-black rounded" />
            </div>

            {/* Tactical Rails */}
            <div className="absolute bottom-4 left-4 right-16 h-1 bg-gray-600 rounded" />
            <div className="absolute bottom-6 left-8 right-20 h-1 bg-gray-600 rounded" />
            
            {/* Chamber Indicator */}
            <motion.div
              className="absolute top-12 left-8 w-3 h-3 rounded-full bg-amber-500"
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </div>

          {/* Startup Energy Effects */}
          <motion.div
            className="absolute inset-0 rounded-lg"
            animate={{
              boxShadow: [
                '0 0 0px rgba(248, 183, 58, 0)',
                '0 0 40px rgba(248, 183, 58, 0.8)',
                '0 0 80px rgba(248, 183, 58, 0.4)',
                '0 0 40px rgba(248, 183, 58, 0.8)',
                '0 0 0px rgba(248, 183, 58, 0)'
              ]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />

          {/* Scanning Lines */}
          <motion.div
            className="absolute inset-0 overflow-hidden rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="absolute top-0 w-full h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
          </motion.div>
        </div>

        {/* Status Display */}
        <div className="space-y-4">
          <motion.div
            className="text-2xl font-mono text-amber-500 tracking-wider"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {getStageText()}
          </motion.div>

          {/* Progress Bar */}
          <div className="w-80 mx-auto">
            <div className="flex justify-between text-xs text-gray-400 mb-2">
              <span>SYSTEM BOOT</span>
              <span>{(stage * 20)}%</span>
            </div>
            <div className="w-full h-2 bg-gray-800 rounded overflow-hidden border border-amber-500/20">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-500 to-amber-400"
                initial={{ width: '0%' }}
                animate={{ width: `${stage * 20}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* System Indicators */}
          <div className="flex justify-center space-x-4 mt-8">
            {['POWER', 'SENSORS', 'TARGET', 'WEAPON'].map((label, i) => (
              <div key={label} className="text-center">
                <motion.div
                  className="w-3 h-3 mx-auto mb-1 rounded-full border border-amber-500/50"
                  animate={{
                    backgroundColor: stage >= i + 1 ? '#F8B73A' : 'transparent',
                    boxShadow: stage >= i + 1 ? '0 0 10px rgba(248, 183, 58, 0.8)' : 'none'
                  }}
                  transition={{ duration: 0.3 }}
                />
                <div className="text-xs text-gray-400 font-mono">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};