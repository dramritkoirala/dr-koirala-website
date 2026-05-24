import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import FadeIn from '@/components/ui/FadeIn';
import { expertise } from '@/data/doctor';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Expertise',
  description:
    'Image-guided cancer treatments and interventional radiology procedures offered by Dr. Amrit Koirala — Microwave Ablation, TACE, Radioembolization (Y-90), biopsy and drainage, and vascular interventions.',
};

export default function ExpertisePage() {
  return (
    <>
      <PageHeader
        eyebrow="— Expertise"
        title="Clinical procedures, with editorial clarity."
        description="A focused set of image-guided procedures spanning oncologic intervention, vascular work and advanced diagnostic imaging. Each procedure is described in plain language alongside its primary indications."
        serial="02"
      />

      <section className="container-x py-12 md:py-20">
        <div className="space-y-px bg-navy-100 border border-navy-100">
          {expertise.map((e, i) => (
            <FadeIn key={e.id} delay={i * 0.05}>
              <article className="grid gap-8 md:grid-cols-12 bg-ivory-50 px-6 md:px-10 py-10 md:py-14 hover:bg-ivory-100/60 transition-colors duration-500">
                <div className="md:col-span-2">
                  <span className="serial font-display text-4xl md:text-5xl text-gold-500">
                    {e.serial}
                  </span>
                </div>

                <div className="md:col-span-6">
                  <h2 className="font-display text-3xl md:text-4xl text-navy-950 leading-tight tracking-tightest">
                    {e.title}
                  </h2>
                  <p className="mt-5 text-[16px] leading-relaxed text-navy-700 max-w-prose">
                    {e.summary}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <div className="overline-gold mb-4">— Primary Indications</div>
                  <ul className="space-y-2">
                    {e.indications.map((ind) => (
                      <li key={ind} className="flex items-start gap-2 text-sm text-navy-800">
                        <CheckCircle2 size={14} className="mt-1 shrink-0 text-gold-500" />
                        <span>{ind}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Note */}
      <section className="container-x py-20">
        <FadeIn>
          <div className="border border-navy-200 bg-navy-50 p-8 md:p-12 grid gap-8 md:grid-cols-12 items-start">
            <div className="md:col-span-3">
              <div className="overline">— Important</div>
            </div>
            <div className="md:col-span-9 text-navy-800 text-[15px] leading-relaxed">
              Suitability for any image-guided procedure depends on a careful, individualised
              assessment — including imaging review, multidisciplinary input, and discussion with the
              patient and family. The procedures listed here are described for informational purposes
              and are not a substitute for a clinical consultation.
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="container-x pb-28">
        <FadeIn>
          <div className="flex justify-center">
            <Link href="/contact" className="btn-primary">
              Request a Case Review <ArrowUpRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
