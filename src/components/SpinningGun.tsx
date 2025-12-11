'use client';

import { motion } from 'framer-motion';

export const SpinningGun = () => {
  return (
    <div className="relative w-96 h-96 flex items-center justify-center">
      {/* Gun Barrel */}
      <motion.div
        className="absolute w-64 h-12 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-900 rounded-full shadow-2xl border border-gray-600"
        animate={{ rotateY: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        style={{
          boxShadow: '0 0 30px rgba(248, 183, 58, 0.3), inset 0 0 20px rgba(0,0,0,0.5)',
        }}
      >
        {/* Barrel details */}
        <div className="absolute left-4 top-1/2 w-3 h-6 bg-gray-600 rounded transform -translate-y-1/2" />
        <div className="absolute left-8 top-1/2 w-3 h-6 bg-gray-600 rounded transform -translate-y-1/2" />
        <div className="absolute left-12 top-1/2 w-3 h-6 bg-gray-600 rounded transform -translate-y-1/2" />
        
        {/* Muzzle flash simulation */}
        <motion.div
          className="absolute -right-2 top-1/2 w-8 h-12 bg-gradient-to-r from-amber-500 to-transparent rounded-full transform -translate-y-1/2"
          animate={{ opacity: [0, 1, 0], scaleX: [0.5, 1.2, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Gun Body/Cylinder */}
      <motion.div
        className="absolute w-32 h-32 bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-2xl shadow-2xl border border-gray-600"
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        style={{
          boxShadow: '0 0 40px rgba(248, 183, 58, 0.2), inset 0 0 30px rgba(0,0,0,0.8)',
        }}
      >
        {/* Cylinder chambers */}
        {[0, 60, 120, 180, 240, 300].map((rotation, i) => (
          <motion.div
            key={i}
            className="absolute w-6 h-8 bg-gradient-to-b from-gray-900 to-black rounded border border-gray-700"
            style={{
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) rotate(${rotation}deg) translateY(-20px)`,
            }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ delay: i * 0.1, duration: 2, repeat: Infinity }}
          />
        ))}

        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-amber-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-lg">
          <div className="absolute inset-1 bg-amber-300 rounded-full animate-pulse" />
        </div>
      </motion.div>

      {/* Gun Handle */}
      <motion.div
        className="absolute w-16 h-24 bg-gradient-to-br from-gray-900 to-black rounded-lg shadow-xl border border-gray-700 -bottom-16 left-12"
        animate={{ rotate: [0, -5, 5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{
          boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 0 20px rgba(0,0,0,0.8)',
        }}
      >
        {/* Handle details */}
        <div className="absolute left-2 right-2 top-4 h-0.5 bg-gray-700 rounded" />
        <div className="absolute left-2 right-2 top-8 h-0.5 bg-gray-700 rounded" />
        <div className="absolute left-2 right-2 top-12 h-0.5 bg-gray-700 rounded" />
      </motion.div>

      {/* Trigger Guard */}
      <motion.div
        className="absolute w-12 h-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full border border-gray-600 -bottom-4 left-16"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      />

      {/* Tactical Rails */}
      <motion.div
        className="absolute top-12 w-48 h-2 bg-gradient-to-r from-gray-700 to-gray-800 rounded border border-gray-600"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          boxShadow: '0 0 10px rgba(248, 183, 58, 0.3)',
        }}
      />

      {/* Rail Mounts */}
      {[4, 20, 36, 52].map((left, i) => (
        <motion.div
          key={i}
          className="absolute top-10 w-3 h-6 bg-gray-700 rounded border border-gray-600"
          style={{ left: `${left}px` }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ delay: i * 0.1, duration: 2, repeat: Infinity }}
        />
      ))}

      {/* Ejection Port */}
      <motion.div
        className="absolute w-8 h-4 bg-gray-900 rounded border border-amber-500 top-20 left-20"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

      {/* Ambient glow effects */}
      <div className="absolute inset-0 bg-gradient-radial from-amber-500/10 to-transparent blur-3xl" />
      
      {/* Corner brackets */}
      <motion.div
        className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-amber-500 opacity-60"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-amber-500 opacity-60"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-amber-500 opacity-60"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-amber-500 opacity-60"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
      />

      {/* Status indicator */}
      <motion.div
        className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <div className="flex items-center gap-2 justify-center mb-2">
          <motion.div
            className="w-2 h-2 rounded-full bg-amber-500"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-sm font-mono text-amber-500 tracking-widest">
            SYSTEM ARMED
          </span>
        </div>
        <p className="text-xs text-gray-500 font-mono tracking-wider">
          PRECISION MODE ACTIVE
        </p>
      </motion.div>
    </div>
  );
};