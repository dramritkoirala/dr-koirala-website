'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { expertise } from '@/data/doctor';

export default function ExpertisePreview() {
  return (
    <section className="relative bg-navy-950 text-ivory-100 py-28 md:py-40 overflow-hidden">
      {/* Top gold rule */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

      <div className="container-x">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-gold-500" />
            <span className="text-xs uppercase tracking-editorial text-gold-300">— Expertise</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tightest mt-5 text-ivory-50 leading-[1.05]">
            Image-guided. Minimally invasive. Profoundly precise.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ivory-100/75">
            A focused set of procedures spanning oncologic intervention, vascular work and advanced diagnostic imaging.
          </p>
        </div>

        <div className="mt-16 grid gap-px bg-ivory-100/10 md:grid-cols-2 lg:grid-cols-3 border border-ivory-100/10">
          {expertise.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-navy-950 p-8 md:p-10 hover:bg-navy-900 transition-colors duration-500"
            >
              <div className="flex items-start justify-between">
                <span className="serial font-display text-2xl text-gold-400">{e.serial}</span>
                <ArrowUpRight
                  size={20}
                  className="text-ivory-100/40 group-hover:text-gold-300 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-500"
                />
              </div>

              <h3 className="font-display text-2xl md:text-3xl mt-8 leading-tight text-ivory-50">
                {e.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory-100/70">
                {e.summary}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/expertise" className="inline-flex items-center gap-3 border border-gold-500/40 px-7 py-3.5 text-sm uppercase tracking-editorial text-gold-300 transition-all duration-500 hover:border-gold-400 hover:text-gold-200 hover:gap-4">
            See all expertise <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
