'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { patientEducation } from '@/data/doctor';

export default function PatientEducationPreview() {
  const featured = patientEducation.slice(0, 3);

  return (
    <section className="container-x py-28 md:py-40">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
        <SectionHeading
          eyebrow="— Patient Education"
          title="Knowledge, in plain language."
          description="Carefully written guides to demystify image-guided procedures and oncologic imaging — for patients, families, and referring clinicians."
        />
        <Link href="/patient-education" className="link-gold inline-flex items-center gap-2 text-sm uppercase tracking-editorial shrink-0">
          All articles <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="mt-16 grid gap-px bg-navy-100 md:grid-cols-3 border border-navy-100">
        {featured.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              href={`/patient-education/${p.slug}`}
              className="group block bg-ivory-50 p-8 md:p-10 h-full transition-colors duration-500 hover:bg-ivory-100"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="overline-gold">{p.category}</span>
                <span className="text-navy-500">{p.readTime}</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl mt-6 leading-tight text-navy-950">
                {p.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-navy-700">
                {p.excerpt}
              </p>
              <div className="mt-8 flex items-center gap-2 text-sm text-navy-700 group-hover:text-navy-950 transition-colors">
                <span className="uppercase tracking-editorial text-xs">Read</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
