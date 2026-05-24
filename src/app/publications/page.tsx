import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import FadeIn from '@/components/ui/FadeIn';
import { publications } from '@/data/doctor';
import { BookOpen, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Publications',
  description:
    'Selected publications and peer-reviewed contributions by Dr. Amrit Koirala in oncologic imaging and interventional radiology.',
};

export default function PublicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="— Publications"
        title="Contributing to the literature."
        description="Selected articles and proceedings authored or co-authored by Dr. Koirala in indexed journals and at conferences in interventional radiology and oncologic imaging."
        serial="04"
      />

      <section className="container-x py-12 md:py-20">
        <div className="space-y-px bg-navy-100 border border-navy-100">
          {publications.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.06}>
              <article className="grid gap-6 md:grid-cols-12 bg-ivory-50 p-6 md:p-10 hover:bg-ivory-100/60 transition-colors duration-500 group">
                <div className="md:col-span-1">
                  <span className="serial font-display text-2xl text-gold-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="md:col-span-2">
                  <div className="flex items-center gap-2">
                    <BookOpen size={14} className="text-navy-500" />
                    <span className="text-[11px] uppercase tracking-editorial text-navy-500">
                      {p.type}
                    </span>
                  </div>
                </div>
                <div className="md:col-span-7">
                  <h2 className="font-display text-xl md:text-2xl text-navy-950 leading-snug">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-sm text-navy-700">{p.venue}</p>
                </div>
                <div className="md:col-span-2 flex md:justify-end items-start">
                  <span className="inline-flex items-center gap-1.5 text-xs text-navy-600 group-hover:text-gold-600 transition-colors">
                    Reference <ExternalLink size={12} />
                  </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <p className="mt-12 text-sm text-navy-600 max-w-3xl">
            Selected representative publications. A complete and current list — including conference
            proceedings, invited talks and forthcoming work — is available on request.
          </p>
        </FadeIn>
      </section>
    </>
  );
}
