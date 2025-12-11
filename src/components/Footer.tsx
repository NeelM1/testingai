'use client';

import { motion } from 'framer-motion';

const footerLinks = [
  { label: 'Documentation', href: '#docs' },
  { label: 'Contact', href: '#contact' },
  { label: 'Privacy', href: '#privacy' },
];

export const Footer = () => {
  return (
    <motion.footer
      className="relative border-t border-gray-700"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false }}
    >
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

      <div className="px-8 md:px-16 lg:px-24 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: false }}
            >
              <h3 className="text-3xl font-black mb-4" style={{ letterSpacing: '-0.02em' }}>
                <span className="text-amber-500">SENTRY</span>
              </h3>
              <p className="text-gray-400 max-w-md">
                Advanced tactical awareness system engineered for autonomous environments and real-time situational intelligence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              viewport={{ once: false }}
              className="flex flex-col justify-start"
            >
              <p className="text-sm text-amber-500 font-mono mb-4 tracking-widest">GET IN TOUCH</p>
              <motion.a
                href="mailto:contact@sentry.ai"
                className="text-lg text-chrome hover:text-amber-500 transition-colors duration-300"
                whileHover={{ x: 5 }}
              >
                contact@sentry.ai
              </motion.a>
              <motion.a
                href="#"
                className="text-lg text-chrome hover:text-amber-500 transition-colors duration-300 mt-2"
                whileHover={{ x: 5 }}
              >
                Press Kit
              </motion.a>
            </motion.div>
          </div>

          <div className="h-0.5 bg-gradient-to-r from-transparent via-gray-700 to-transparent my-12" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <motion.div
              className="flex gap-8 flex-wrap justify-center md:justify-start"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: false }}
            >
              {footerLinks.map((link, i) => (
                <motion.a
                  key={i}
                  href={link.href}
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm font-mono"
                  whileHover={{ y: -2 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              className="flex items-center gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: false }}
            >
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} SENTRY. All rights reserved.
              </p>
            </motion.div>
          </div>

          <div className="absolute top-8 left-8 w-6 h-6 border-t-2 border-l-2 border-amber-500 opacity-20" />
          <div className="absolute bottom-8 right-8 w-6 h-6 border-b-2 border-r-2 border-amber-500 opacity-20" />
        </div>
      </div>
    </motion.footer>
  );
};
