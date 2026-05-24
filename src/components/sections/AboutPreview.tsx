'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import StatCard from '@/components/ui/StatCard';
import { stats } from '@/data/doctor';

export default function AboutPreview() {
  return (
    <section className="container-x py-28 md:py-40">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="— About"
            title="A surgeon’s precision, without the surgery."
            description={
              <>
                Dr. Amrit Koirala practises at the intersection of imaging and intervention —
                using ultrasound, CT and angiography to deliver cancer treatment through punctures
                measured in millimetres. He is credited with introducing{' '}
                <span className="text-navy-950 font-medium">Microwave Ablation</span> to Nepal and
                establishing the country’s first dedicated{' '}
                <span className="text-navy-950 font-medium">Interventional Oncology outpatient clinic</span>.
              </>
            }
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10"
          >
            <Link href="/about" className="link-gold inline-flex items-center gap-2 text-sm uppercase tracking-editorial">
              Read full biography <ArrowUpRight size={14} />
            </Link>
          </motion.div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:gap-x-10">
            {stats.map((s, i) => (
              <StatCard key={s.label} value={s.value} label={s.label} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
