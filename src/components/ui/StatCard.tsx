'use client';

import { motion } from 'framer-motion';

interface Props {
  value: string;
  label: string;
  index?: number;
}

export default function StatCard({ value, label, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="relative border-l border-navy-200 pl-6 py-2"
    >
      <span className="absolute -left-px top-0 h-8 w-px bg-gold-500" />
      <div className="font-display text-5xl md:text-6xl text-navy-950 tracking-tightest leading-none">
        {value}
      </div>
      <div className="mt-3 text-sm text-navy-700 leading-snug max-w-[16ch]">
        {label}
      </div>
    </motion.div>
  );
}
