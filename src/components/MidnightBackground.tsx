'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const MidnightBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const yOffset = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500, 1500], [0.2, 0.1, 0.05]);

  return (
    <>
      <div
        className="fixed inset-0 bg-gradient-to-br from-midnight-900 via-midnight-800 to-midnight-900 z-0"
        ref={containerRef}
      />

      <motion.div
        className="fixed inset-0 pointer-events-none z-1"
        style={{ y: yOffset, opacity }}
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1000 2000"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="grid"
              width="50"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke="rgba(248, 183, 58, 0.08)"
                strokeWidth="0.5"
              />
            </pattern>

            <linearGradient
              id="gridGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(248, 183, 58, 0.15)" />
              <stop offset="50%" stopColor="rgba(200, 200, 204, 0.05)" />
              <stop offset="100%" stopColor="rgba(248, 183, 58, 0.1)" />
            </linearGradient>

            <filter id="gridGlow">
              <feGaussianBlur stdDeviation="1" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.5" />
              </feComponentTransfer>
            </filter>
          </defs>

          <rect
            width="1000"
            height="2000"
            fill="url(#grid)"
          />

          <rect
            width="1000"
            height="2000"
            fill="url(#gridGradient)"
            opacity="0.6"
          />
        </svg>
      </motion.div>

      <motion.div
        className="fixed inset-0 pointer-events-none z-2"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            rgba(248, 183, 58, 0.03) 0px,
            rgba(248, 183, 58, 0.03) 1px,
            transparent 1px,
            transparent 2px
          )`,
          backgroundSize: '100% 4px',
        }}
      />

      <div className="vignette" />

      <div className="noise" />

      <div
        className="fixed inset-0 pointer-events-none z-3"
        style={{
          background: `radial-gradient(circle at 50% 0%, rgba(248, 183, 58, 0.1) 0%, transparent 60%)`,
        }}
      />

      <div className="fixed top-0 left-0 w-96 h-96 pointer-events-none z-1 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-transparent blur-3xl" />
      </div>

      <div className="fixed bottom-0 right-0 w-96 h-96 pointer-events-none z-1 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-tl from-amber-500 to-transparent blur-3xl" />
      </div>
    </>
  );
};
