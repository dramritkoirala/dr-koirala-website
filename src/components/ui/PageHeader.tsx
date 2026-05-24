'use client';

import { motion } from 'framer-motion';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  serial?: string;
}

export default function PageHeader({ eyebrow, title, description, serial }: PageHeaderProps) {
  return (
    <section className="relative pt-40 pb-20 md:pt-48 md:pb-24 bg-grain">
      {/* Decorative serial in corner */}
      {serial && (
        <div className="container-x pointer-events-none absolute inset-x-0 top-28 flex justify-end">
          <span className="serial text-[10rem] md:text-[14rem] font-display leading-none text-navy-50 select-none">
            {serial}
          </span>
        </div>
      )}

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3">
            <span className="rule-gold" />
            <span className="overline">{eyebrow}</span>
          </div>

          <h1 className="headline mt-6 text-5xl md:text-7xl lg:text-8xl max-w-5xl">
            {title}
          </h1>

          {description && (
            <p className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-navy-700">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
