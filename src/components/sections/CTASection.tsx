'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="container-x">
      <div className="relative overflow-hidden border border-navy-200 bg-ivory-100 px-8 py-16 md:px-16 md:py-24">
        {/* Decorative grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #0e1d3a 1px, transparent 1px), linear-gradient(to bottom, #0e1d3a 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8"
          >
            <div className="flex items-center gap-3">
              <span className="rule-gold" />
              <span className="overline">— Consultation</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tightest text-navy-950 leading-[1.05] mt-5">
              Discuss your case with a specialist.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-700">
              For second opinions on cancer imaging, evaluation for image-guided therapy,
              or referrals — please reach out for a confidential consultation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 flex flex-col gap-3"
          >
            <Link href="/contact" className="btn-primary justify-center">
              Book Consultation <ArrowUpRight size={16} />
            </Link>
            <Link href="/patient-education" className="btn-ghost justify-center">
              Learn About Procedures
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
