import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import FadeIn from '@/components/ui/FadeIn';
import { achievements } from '@/data/doctor';
import { Award, Trophy } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Achievements',
  description:
    'Awards and recognitions earned by Dr. Amrit Koirala — including multiple gold medals across MBBS subjects and clinical leadership in establishing Interventional Oncology in Nepal.',
};

export default function AchievementsPage() {
  const academic = achievements.filter((a) => a.category === 'Academic');
  const clinical = achievements.filter((a) => a.category === 'Clinical Leadership');

  return (
    <>
      <PageHeader
        eyebrow="— Achievements"
        title="A record measured in gold."
        description="Four gold medals across MBBS subjects, the introduction of new procedures to Nepal, and selection for international visiting scholarships — milestones reflecting both academic excellence and clinical impact."
        serial="03"
      />

      <section className="container-x py-12 md:py-20">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Academic */}
          <div>
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <Trophy size={18} className="text-gold-500" />
                <span className="overline-gold">— Academic Distinctions</span>
              </div>
            </FadeIn>

            <ul className="space-y-px bg-navy-100 border border-navy-100">
              {academic.map((a, i) => (
                <FadeIn key={a.title} delay={i * 0.08}>
                  <li className="bg-ivory-50 p-6 md:p-8">
                    <div className="flex items-start gap-4">
                      <span className="serial font-display text-xl text-gold-500 shrink-0 mt-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-display text-xl md:text-2xl text-navy-950 leading-tight">
                          {a.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-navy-700">
                          {a.description}
                        </p>
                      </div>
                    </div>
                  </li>
                </FadeIn>
              ))}
            </ul>
          </div>

          {/* Clinical leadership */}
          <div>
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <Award size={18} className="text-gold-500" />
                <span className="overline-gold">— Clinical Leadership</span>
              </div>
            </FadeIn>

            <ul className="space-y-px bg-navy-100 border border-navy-100">
              {clinical.map((a, i) => (
                <FadeIn key={a.title} delay={i * 0.08}>
                  <li className="bg-ivory-50 p-6 md:p-8">
                    <div className="flex items-start gap-4">
                      <span className="serial font-display text-xl text-gold-500 shrink-0 mt-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-display text-xl md:text-2xl text-navy-950 leading-tight">
                          {a.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-navy-700">
                          {a.description}
                        </p>
                      </div>
                    </div>
                  </li>
                </FadeIn>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="container-x py-20 md:py-32">
        <FadeIn>
          <div className="relative max-w-4xl mx-auto text-center">
            <span
              aria-hidden
              className="absolute -top-10 left-1/2 -translate-x-1/2 font-display text-[8rem] leading-none text-gold-200 select-none"
            >
              ★
            </span>
            <p className="font-display text-3xl md:text-4xl leading-tight text-navy-950 tracking-tightest">
              Recognition has never been the goal — but academic discipline and clinical curiosity tend to be noticed.
            </p>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
