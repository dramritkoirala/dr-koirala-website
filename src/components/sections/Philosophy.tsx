'use client';

import { motion } from 'framer-motion';

export default function Philosophy() {
  return (
    <section className="container-x py-28 md:py-40">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-20 items-start">
        <div className="lg:col-span-3">
          <div className="flex items-center gap-3">
            <span className="rule-gold" />
            <span className="overline">— Philosophy</span>
          </div>
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-9 relative"
        >
          <span
            aria-hidden
            className="absolute -top-12 -left-2 font-display text-[10rem] leading-none text-gold-200 select-none"
          >
            “
          </span>
          <p className="relative font-display text-3xl md:text-4xl lg:text-5xl leading-[1.15] tracking-tightest text-navy-950">
            Cancer care should not always begin and end with the scalpel. Where imaging can see,
            a careful hand can reach — and where a careful hand can reach, treatment can be
            delivered with millimetric precision and humane restraint.
          </p>
          <footer className="mt-10 flex items-center gap-3">
            <span className="rule-gold" />
            <cite className="not-italic overline text-navy-700">Dr. Amrit Koirala</cite>
          </footer>
        </motion.blockquote>
      </div>
    </section>
  );
}
