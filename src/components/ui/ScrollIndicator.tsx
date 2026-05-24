'use client';

import { motion } from 'framer-motion';

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 pointer-events-none"
      aria-hidden
    >
      <span className="overline text-navy-500">Scroll</span>
      <span className="relative h-12 w-px bg-navy-200 overflow-hidden">
        <motion.span
          className="absolute inset-x-0 top-0 h-4 bg-gold-500"
          animate={{ y: ['-100%', '300%'] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
    </motion.div>
  );
}
