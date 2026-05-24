'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface Props {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  align?: 'left' | 'center';
}

export default function SectionHeading({ eyebrow, title, description, align = 'left' }: Props) {
  const alignCls = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col max-w-3xl ${alignCls}`}
    >
      <div className="flex items-center gap-3">
        <span className="rule-gold" />
        <span className="overline">{eyebrow}</span>
      </div>
      <h2 className="headline mt-5 text-4xl md:text-5xl lg:text-6xl">{title}</h2>
      {description && (
        <p className="mt-6 text-lg leading-relaxed text-navy-700">{description}</p>
      )}
    </motion.div>
  );
}
