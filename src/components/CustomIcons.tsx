'use client';

import { motion } from 'framer-motion';

// Custom Shield Icon
export const ShieldIcon = ({ size = 64, className = "" }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
    initial={{ pathLength: 0, opacity: 0 }}
    whileInView={{ pathLength: 1, opacity: 1 }}
    transition={{ duration: 1.5, ease: "easeInOut" }}
    viewport={{ once: true }}
  >
    <path
      d="M32 4L12 8V24C12 40 20 52 32 56C44 52 52 40 52 24V8L32 4Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-amber-500"
    />
    <path
      d="M32 12L20 16V28C20 40 26 48 32 52C38 48 44 40 44 28V16L32 12Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="text-amber-400"
      opacity="0.7"
    />
    <motion.circle
      cx="32"
      cy="24"
      r="3"
      fill="currentColor"
      className="text-amber-300"
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
    <motion.path
      d="M24 28L28 32L40 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-chrome"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      viewport={{ once: true }}
    />
  </motion.svg>
);

// Custom Radar/Eye Icon
export const RadarIcon = ({ size = 64, className = "" }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
    initial={{ scale: 0, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 1 }}
    transition={{ duration: 1, ease: "easeOut" }}
    viewport={{ once: true }}
  >
    <circle
      cx="32"
      cy="32"
      r="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-amber-500"
    />
    <circle
      cx="32"
      cy="32"
      r="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="text-amber-400"
      opacity="0.7"
    />
    <circle
      cx="32"
      cy="32"
      r="8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="text-amber-300"
      opacity="0.5"
    />
    
    {/* Radar sweep */}
    <motion.g
      animate={{ rotate: 360 }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      style={{ transformOrigin: "32px 32px" }}
    >
      <path
        d="M32 32L32 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="text-amber-300"
        strokeLinecap="round"
      />
      <path
        d="M32 32L48 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="text-amber-400"
        strokeLinecap="round"
        opacity="0.8"
      />
    </motion.g>
    
    {/* Blips */}
    {[0, 60, 120, 180, 240, 300].map((rotation, i) => (
      <motion.circle
        key={i}
        cx={32 + Math.cos(rotation * Math.PI / 180) * 20}
        cy={32 + Math.sin(rotation * Math.PI / 180) * 20}
        r="2"
        fill="currentColor"
        className="text-amber-400"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          delay: i * 0.3,
          repeatDelay: 1
        }}
      />
    ))}
  </motion.svg>
);

// Custom Target/Bullseye Icon
export const TargetIcon = ({ size = 64, className = "" }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
    initial={{ rotate: -180, opacity: 0 }}
    whileInView={{ rotate: 0, opacity: 1 }}
    transition={{ duration: 1.2, ease: "easeOut" }}
    viewport={{ once: true }}
  >
    {/* Outer rings */}
    <circle
      cx="32"
      cy="32"
      r="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-amber-500"
    />
    <circle
      cx="32"
      cy="32"
      r="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-amber-400"
    />
    <circle
      cx="32"
      cy="32"
      r="8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-amber-300"
    />
    <circle
      cx="32"
      cy="32"
      r="3"
      fill="currentColor"
      className="text-chrome"
    />
    
    {/* Crosshairs */}
    <motion.g
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
      viewport={{ once: true }}
    >
      <path
        d="M32 8L32 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="text-amber-400"
        strokeLinecap="round"
      />
      <path
        d="M32 40L32 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="text-amber-400"
        strokeLinecap="round"
      />
      <path
        d="M8 32L24 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="text-amber-400"
        strokeLinecap="round"
      />
      <path
        d="M40 32L56 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="text-amber-400"
        strokeLinecap="round"
      />
    </motion.g>
    
    {/* Corner brackets */}
    {[
      { x: 12, y: 12, dx: 1, dy: 1 },
      { x: 52, y: 12, dx: -1, dy: 1 },
      { x: 12, y: 52, dx: 1, dy: -1 },
      { x: 52, y: 52, dx: -1, dy: -1 },
    ].map((bracket, i) => (
      <motion.g
        key={i}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
        viewport={{ once: true }}
      >
        <path
          d={`M${bracket.x} ${bracket.y}L${bracket.x + 8 * bracket.dx} ${bracket.y}M${bracket.x} ${bracket.y}L${bracket.x} ${bracket.y + 8 * bracket.dy}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-amber-500"
          strokeLinecap="round"
        />
      </motion.g>
    ))}
  </motion.svg>
);

// Custom Circuit/Network Icon
export const CircuitIcon = ({ size = 64, className = "" }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
    initial={{ pathLength: 0, opacity: 0 }}
    whileInView={{ pathLength: 1, opacity: 1 }}
    transition={{ duration: 2, ease: "easeInOut" }}
    viewport={{ once: true }}
  >
    {/* Central processor */}
    <rect
      x="24"
      y="24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-amber-500"
      rx="2"
    />
    
    {/* Connection points */}
    {[
      { x: 32, y: 16 },
      { x: 48, y: 32 },
      { x: 32, y: 48 },
      { x: 16, y: 32 },
    ].map((point, i) => (
      <motion.circle
        key={i}
        cx={point.x}
        cy={point.y}
        r="3"
        fill="currentColor"
        className="text-amber-400"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          delay: i * 0.4,
          repeatDelay: 1
        }}
      />
    ))}
    
    {/* Connection lines */}
    <motion.path
      d="M32 16L32 24M48 32L40 32M32 48L32 40M16 32L24 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-amber-500"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
      viewport={{ once: true }}
    />
    
    {/* Data flow animation */}
    <motion.circle
      cx="32"
      cy="32"
      r="8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="text-amber-300"
      strokeDasharray="4 4"
      animate={{ rotate: 360 }}
      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
    />
  </motion.svg>
);