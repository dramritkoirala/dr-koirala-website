import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn';
import { getArticle, getArticleSlugs, articles } from '@/data/articles';

interface Props { params: { slug: string } }

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = getArticle(params.slug);
  if (!article) return { title: 'Article not found' };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
    },
  };
}

export default function ArticlePage({ params }: Props) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  // Related articles — same category, different slug
  const related = articles
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 2);

  return (
    <>
      {/* Article header */}
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-20 bg-grain border-b border-navy-100">
        <div className="container-x">
          <FadeIn>
            <Link
              href="/patient-education"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-navy-600 hover:text-navy-950 transition-colors"
            >
              <ArrowLeft size={14} />
              All Articles
            </Link>
          </FadeIn>

          <div className="grid lg:grid-cols-12 gap-12 mt-10">
            <FadeIn delay={0.1} className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="rule-gold" />
                <span className="overline-gold">— {article.category}</span>
              </div>

              <h1 className="headline mt-6 text-4xl md:text-6xl lg:text-7xl">
                {article.title}
              </h1>

              <p className="mt-8 max-w-3xl text-lg md:text-xl leading-relaxed text-navy-700">
                {article.excerpt}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-xs uppercase tracking-editorial text-navy-600">
                <span className="flex items-center gap-2">
                  <Clock size={12} /> {article.readTime}
                </span>
                <span className="hidden md:inline-block h-3 w-px bg-navy-200" />
                <span>{article.publishedNote}</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Article body */}
      <article className="container-x py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Key takeaways — sidebar */}
          <FadeIn className="lg:col-span-4 lg:order-2">
            <aside className="lg:sticky lg:top-32">
              <div className="border border-navy-200 bg-ivory-100 p-6 md:p-8">
                <div className="overline-gold mb-4">— Key Takeaways</div>
                <ul className="space-y-3">
                  {article.keyTakeaways.map((kt, i) => (
                    <li key={i} className="flex gap-3 text-sm text-navy-800 leading-relaxed">
                      <span className="serial font-display text-gold-500 shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{kt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </FadeIn>

          {/* Main prose */}
          <FadeIn delay={0.1} className="lg:col-span-8 lg:order-1">
            <div className="space-y-12">
              {article.sections.map((section, i) => (
                <section key={i}>
                  {section.heading && (
                    <h2 className="font-display text-3xl md:text-4xl text-navy-950 tracking-tightest leading-tight mb-6">
                      {section.heading}
                    </h2>
                  )}

                  {section.paragraphs?.map((p, pi) => (
                    <p
                      key={pi}
                      className="text-[17px] leading-[1.8] text-navy-800 max-w-prose mb-5 last:mb-0"
                    >
                      {p}
                    </p>
                  ))}

                  {section.list && (
                    <ul className="mt-5 space-y-3 max-w-prose">
                      {section.list.items.map((item, li) => (
                        <li key={li} className="flex gap-4 text-[17px] leading-[1.7] text-navy-800">
                          {section.list!.type === 'numbered' ? (
                            <span className="serial font-display text-gold-500 shrink-0 mt-0.5">
                              {String(li + 1).padStart(2, '0')}
                            </span>
                          ) : (
                            <span className="mt-3 h-1 w-1 shrink-0 bg-gold-500" />
                          )}
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.callout && (
                    <aside className="mt-8 border-l-2 border-gold-500 bg-ivory-100 p-6 md:p-8 max-w-prose">
                      <div className="overline mb-2">— {section.callout.title}</div>
                      <p className="text-navy-800 text-[15px] leading-relaxed">
                        {section.callout.body}
                      </p>
                    </aside>
                  )}
                </section>
              ))}
            </div>

            {/* Author block */}
            <div className="mt-20 pt-10 border-t border-navy-100">
              <div className="overline-gold mb-3">— Reviewed by</div>
              <p className="font-display text-2xl text-navy-950 leading-tight">
                Dr. Amrit Koirala
              </p>
              <p className="mt-2 text-sm text-navy-600">
                MBBS, MD, FBIR · Consultant Diagnostic & Interventional Radiologist
              </p>
              <p className="mt-6 max-w-prose text-sm text-navy-700 leading-relaxed">
                This article is intended for general patient education and to support informed
                conversations with your clinician. It is not a substitute for personalised medical
                advice. Please discuss your specific situation with your own doctor.
              </p>
            </div>
          </FadeIn>
        </div>
      </article>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="border-t border-navy-100 bg-ivory-100 py-20">
          <div className="container-x">
            <FadeIn>
              <div className="flex items-center gap-3 mb-10">
                <span className="rule-gold" />
                <span className="overline">— Continue Reading</span>
              </div>
            </FadeIn>

            <div className="grid gap-px bg-navy-100 md:grid-cols-2 border border-navy-100">
              {related.map((r, i) => (
                <FadeIn key={r.slug} delay={i * 0.1}>
                  <Link
                    href={`/patient-education/${r.slug}`}
                    className="group block bg-ivory-50 p-8 md:p-10 h-full hover:bg-ivory-100/60 transition-colors duration-500"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="overline-gold">{r.category}</span>
                      <span className="text-navy-500">{r.readTime}</span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl mt-6 leading-tight text-navy-950">
                      {r.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-navy-700">{r.excerpt}</p>
                    <div className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-navy-700 group-hover:text-navy-950 transition-colors">
                      Read article
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
