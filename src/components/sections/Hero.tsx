'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, Stethoscope } from 'lucide-react';
import { doctor } from '@/data/doctor';
import RevealText from '@/components/ui/RevealText';
import ScrollIndicator from '@/components/ui/ScrollIndicator';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-grain pt-40 pb-24 md:pt-44 md:pb-32">
      {/* Decorative serial */}
      <div className="container-x pointer-events-none absolute inset-0 flex items-start justify-end pt-32">
        <span className="serial text-[12rem] md:text-[20rem] lg:text-[24rem] font-display leading-none text-navy-50 select-none -mr-4">
          IO
        </span>
      </div>

      <div className="container-x relative">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10 items-end">
          {/* Left — copy */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="rule-gold" />
              <span className="overline">Consultant · Interventional Radiologist</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              className="headline mt-7 text-[3.4rem] sm:text-7xl lg:text-[7.5rem] leading-[0.95]"
            >
              <RevealText text={doctor.name.replace('Dr. ', '')} delay={0.25} />
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="block italic font-light text-navy-700 mt-2 text-3xl sm:text-4xl lg:text-5xl"
              >
                {doctor.qualifications}
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 max-w-2xl text-lg md:text-xl leading-relaxed text-navy-700"
            >
              {doctor.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              <Link href="/contact" className="btn-primary">
                Request Consultation
                <ArrowUpRight size={16} />
              </Link>
              <Link href="/expertise" className="btn-ghost">
                Explore Expertise
              </Link>
            </motion.div>
          </div>

          {/* Right — portrait */}
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 relative"
          >
            <div className="relative">
              {/* Decorative gold corner accents */}
              <span className="absolute -top-3 -left-3 h-12 w-12 border-t border-l border-gold-500 z-10" />
              <span className="absolute -bottom-3 -right-3 h-12 w-12 border-b border-r border-gold-500 z-10" />

              {/* The portrait */}
              <div className="relative overflow-hidden border border-navy-200 shadow-[0_30px_60px_-30px_rgba(7,15,34,0.35)] aspect-[4/5]">
                <Image
                  src="/images/dr-koirala-portrait.png"
                  alt="Dr. Amrit Koirala — Consultant Diagnostic and Interventional Radiologist"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              {/* Small credential strip below */}
              <div className="mt-6 flex items-center gap-4">
                <Stethoscope size={16} className="text-gold-600 shrink-0" />
                <div className="text-xs uppercase tracking-editorial text-navy-700 leading-relaxed">
                  Program Director · Interventional Oncology Unit
                  <br />
                  Nepal Cancer Hospital and Research Center
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}