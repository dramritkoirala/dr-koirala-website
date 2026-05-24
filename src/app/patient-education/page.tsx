import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import FadeIn from '@/components/ui/FadeIn';
import { patientEducation } from '@/data/doctor';
import { getArticleSlugs } from '@/data/articles';
import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Patient Education',
  description:
    'Plain-language guides on interventional radiology, cancer treatment, and image-guided procedures — for patients and families.',
};

export default function PatientEducationPage() {
  // Group by category
  const categories = Array.from(new Set(patientEducation.map((p) => p.category)));

  return (
    <>
      <PageHeader
        eyebrow="— Patient Education"
        title="Understanding, before consent."
        description="Carefully written guides to demystify image-guided procedures and oncologic imaging. The goal: that patients and families walk into a consultation already understanding the vocabulary, the principles, and the questions worth asking."
        serial="06"
      />

      <section className="container-x py-12 md:py-20">
        {categories.map((cat, ci) => {
          const items = patientEducation.filter((p) => p.category === cat);
          return (
            <FadeIn key={cat} delay={ci * 0.08}>
              <div className={ci > 0 ? 'mt-20' : ''}>
                <div className="flex items-center gap-3 mb-8">
                  <BookOpen size={16} className="text-gold-500" />
                  <span className="overline-gold">— {cat}</span>
                </div>

                <div className="grid gap-px bg-navy-100 md:grid-cols-2 border border-navy-100">
                  {items.map((p, i) => {
                    const hasArticle = getArticleSlugs().includes(p.slug);
                    const Wrapper: any = hasArticle ? Link : 'article';
                    const wrapperProps = hasArticle ? { href: `/patient-education/${p.slug}` } : {};
                    return (
                      <Wrapper
                        key={p.slug}
                        {...wrapperProps}
                        className="group block bg-ivory-50 p-8 md:p-10 h-full transition-colors duration-500 hover:bg-ivory-100/60"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="serial text-gold-500">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="uppercase tracking-editorial text-navy-500 text-[10px]">
                            {p.readTime}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl md:text-3xl mt-6 leading-tight text-navy-950">
                          {p.title}
                        </h3>
                        <p className="mt-4 text-[15px] leading-relaxed text-navy-700">
                          {p.excerpt}
                        </p>

                        <div className="mt-8 flex items-center gap-2 text-sm text-navy-700 group-hover:text-navy-950 transition-colors">
                          <span className="uppercase tracking-editorial text-xs">Read article</span>
                          <ArrowUpRight
                            size={14}
                            className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                          />
                        </div>
                      </Wrapper>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          );
        })}

        {/* Disclaimer */}
        <FadeIn delay={0.2}>
          <div className="mt-20 border-l-2 border-gold-500 bg-ivory-100 p-8 md:p-10 max-w-4xl">
            <div className="overline mb-3">— A note for readers</div>
            <p className="text-navy-800 text-[15px] leading-relaxed">
              Information on this page is intended for general education and to support informed
              conversations with your clinician. It is not a substitute for personalised medical
              advice, diagnosis or treatment. Every patient and every scan is unique — please discuss
              your specific situation with your own doctor.
            </p>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
