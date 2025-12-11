'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const navItems = [
  { label: 'SYSTEMS', href: '#systems' },
  { label: 'TECHNOLOGY', href: '#technology' },
  { label: 'DEPLOYMENT', href: '#deployment' },
  { label: 'CONTACT', href: '#contact' },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const headerBlur = useTransform(scrollYProgress, [0, 0.1], [0, 20]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      ref={containerRef}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        opacity: headerOpacity,
        backdropFilter: `blur(${headerBlur}px)`,
      }}
    >
      <div className="absolute inset-0 bg-midnight-900/80 border-b border-gray-700/50" />
      
      <nav className="relative px-8 md:px-16 lg:px-24 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <div className="w-8 h-8 border-2 border-amber-500 flex items-center justify-center">
              <motion.div
                className="w-2 h-2 bg-amber-500 rounded-full"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <span className="text-xl font-black tracking-wider text-chrome">
              SENTRY
            </span>
          </motion.div>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="relative text-gray-300 hover:text-amber-400 transition-colors duration-300 font-mono text-sm tracking-widest"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <motion.span
                  className="relative z-10"
                  whileHover={{ opacity: 0.8 }}
                >
                  {item.label}
                </motion.span>
                
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-amber-500 to-transparent"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          {/* Status Indicator */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <motion.div
              className="w-2 h-2 rounded-full bg-green-400"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-sm font-mono text-gray-400 hidden sm:block">
              OPERATIONAL
            </span>
          </motion.div>
        </div>
      </nav>

      {/* Scan Line Effect */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50"
        animate={{ x: [-1000, 1000] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />
    </motion.header>
  );
};