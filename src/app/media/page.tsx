import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import FadeIn from '@/components/ui/FadeIn';
import { media } from '@/data/doctor';
import { Mic, Newspaper, Radio, Video } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Media',
  description:
    'Media features, interviews and speaking engagements by Dr. Amrit Koirala on interventional oncology and cancer care in Nepal.',
};

const ICONS: Record<string, any> = {
  'Feature interview': Newspaper,
  'News feature': Video,
  'Podcast appearance': Mic,
  'Speaking engagement': Radio,
};

export default function MediaPage() {
  return (
    <>
      <PageHeader
        eyebrow="— Media"
        title="Public conversations on cancer care."
        description="Selected media features, interviews and speaking engagements where Dr. Koirala has contributed to public understanding of interventional oncology, image-guided treatment and cancer care infrastructure in Nepal."
        serial="05"
      />

      <section className="container-x py-12 md:py-20">
        <div className="grid gap-px bg-navy-100 md:grid-cols-2 border border-navy-100">
          {media.map((m, i) => {
            const Icon = ICONS[m.type] ?? Newspaper;
            return (
              <FadeIn key={m.title} delay={i * 0.08}>
                <article className="bg-ivory-50 p-8 md:p-10 h-full group">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center border border-navy-200 text-navy-700 group-hover:border-gold-500 group-hover:text-gold-600 transition-colors duration-500">
                      <Icon size={18} />
                    </span>
                    <span className="text-[11px] uppercase tracking-editorial text-navy-500">
                      {m.type}
                    </span>
                  </div>

                  <h2 className="mt-8 font-display text-2xl md:text-3xl leading-tight text-navy-950">
                    {m.title}
                  </h2>
                  <p className="mt-3 text-sm text-navy-700">{m.outlet}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-16 border border-navy-200 p-8 md:p-10 bg-ivory-100 max-w-3xl">
            <div className="overline-gold">— Press & Inquiries</div>
            <h3 className="font-display text-2xl md:text-3xl mt-3 leading-tight text-navy-950 tracking-tightest">
              For interviews and editorial collaborations
            </h3>
            <p className="mt-4 text-sm text-navy-700 leading-relaxed">
              Journalists, editors and program producers are welcome to reach out through the
              contact page for interview requests, expert commentary and educational
              collaborations.
            </p>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
