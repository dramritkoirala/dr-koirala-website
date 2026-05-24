import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import FadeIn from '@/components/ui/FadeIn';
import { doctor, roles, education, visitingScholarships, memberships } from '@/data/doctor';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About',
  description:
    `Learn about ${doctor.name} (${doctor.qualifications}) — academic background, training, professional roles, and international fellowships in diagnostic and interventional radiology.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="— About"
        title="A practitioner shaped by three continents."
        description="From Kathmandu Medical College — where he graduated as Gold Medalist — to residency in Manila and fellowship in Bangkok, Dr. Koirala’s training spans South, Southeast and East Asia’s most reputed academic medical centres."
        serial="01"
      />

      {/* Bio narrative */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <FadeIn className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <div className="overline">— Biography</div>
              <h2 className="font-display text-3xl lg:text-4xl mt-4 leading-tight text-navy-950 tracking-tightest">
                Bringing the fourth pillar of cancer care to Nepal.
              </h2>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-8 space-y-6 text-navy-800 text-[17px] leading-[1.8] max-w-prose">
            <p>
              Dr. Amrit Koirala is a consultant diagnostic and interventional radiologist with a special
              interest in interventional oncology. He earned his MBBS from{' '}
              <span className="text-navy-950 font-medium">Kathmandu Medical College</span>, graduating
              as a Gold Medalist with first position in the final examination, before completing his
              residency in diagnostic radiology at the{' '}
              <span className="text-navy-950 font-medium">University of Santo Tomas Hospital</span>,
              Manila.
            </p>
            <p>
              He further subspecialised by completing a Fellowship in Body and Interventional Radiology
              (FBIR) at <span className="text-navy-950 font-medium">Siriraj Hospital, Mahidol University</span>,
              Bangkok — one of South-East Asia’s most respected academic training programs for IR. His
              advanced exposure includes Visiting Scholarships at{' '}
              <span className="text-navy-950 font-medium">Asan Medical Center</span> in Seoul and at the{' '}
              <span className="text-navy-950 font-medium">Sun-Yat Sen Cancer Institute</span> and{' '}
              <span className="text-navy-950 font-medium">Yunnan Cancer Center</span> in China.
            </p>
            <p>
              With over five years of focused practice in oncologic imaging and interventional
              radiology, he currently serves as the Program Director of the Interventional Oncology
              Unit at <span className="text-navy-950 font-medium">Nepal Cancer Hospital and Research Center</span> and as
              General Secretary of the{' '}
              <span className="text-navy-950 font-medium">Nepalese Society of Vascular and Interventional Radiology</span>.
              He previously served as a Lecturer and Interventional Radiologist at Patan Academy of Health Sciences.
            </p>
            <p>
              Dr. Koirala is credited with introducing <span className="text-navy-950 font-medium">Microwave Ablation</span> to
              Nepal and initiating the country’s first dedicated Interventional Oncology outpatient clinic —
              helping establish image-guided therapy as the fourth pillar of cancer care, alongside surgery,
              chemotherapy and radiation oncology.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Education */}
      <section className="bg-ivory-100 border-y border-navy-100 py-20 md:py-28">
        <div className="container-x">
          <FadeIn>
            <div className="flex items-center gap-3">
              <span className="rule-gold" />
              <span className="overline">— Education & Training</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl mt-5 leading-tight text-navy-950 tracking-tightest max-w-3xl">
              Three institutions. One unbroken line of training.
            </h2>
          </FadeIn>

          <ol className="mt-16 space-y-px bg-navy-100 border border-navy-100">
            {education.map((ed, i) => (
              <FadeIn key={ed.degree} delay={i * 0.08}>
                <li className="grid gap-6 md:grid-cols-12 bg-ivory-50 px-6 md:px-10 py-8 md:py-10 items-start">
                  <div className="md:col-span-2">
                    <span className="serial font-display text-3xl text-gold-500">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="font-display text-xl md:text-2xl text-navy-950 leading-tight">
                      {ed.degree}
                    </h3>
                    <p className="mt-2 text-sm text-navy-700">{ed.institution} · {ed.location}</p>
                  </div>
                  <div className="md:col-span-5 text-navy-700 text-[15px] leading-relaxed">
                    {ed.note}
                  </div>
                </li>
              </FadeIn>
            ))}
          </ol>

          {/* Visiting scholarships */}
          <FadeIn delay={0.2}>
            <div className="mt-20">
              <div className="overline-gold mb-6">— Visiting Scholarships</div>
              <div className="grid gap-px bg-navy-100 md:grid-cols-3 border border-navy-100">
                {visitingScholarships.map((v) => (
                  <div key={v.institution} className="bg-ivory-50 p-8">
                    <h4 className="font-display text-xl text-navy-950 leading-tight">{v.institution}</h4>
                    <p className="mt-2 text-sm text-navy-600">{v.location}</p>
                    <p className="mt-4 text-sm text-navy-700 leading-relaxed">{v.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Roles & Memberships */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <div className="overline">— Professional Roles</div>
            <h2 className="font-display text-3xl md:text-4xl mt-4 leading-tight text-navy-950 tracking-tightest">
              Where he serves.
            </h2>

            <ul className="mt-10 space-y-8">
              {roles.map((r) => (
                <li key={r.title} className="border-l border-navy-200 pl-6 relative">
                  <span className="absolute -left-px top-0 h-6 w-px bg-gold-500" />
                  <div className="font-display text-xl text-navy-950 leading-tight">{r.title}</div>
                  <div className="mt-1 text-sm text-navy-700">{r.organisation}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-editorial text-gold-600">{r.period}</div>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="overline">— Memberships</div>
            <h2 className="font-display text-3xl md:text-4xl mt-4 leading-tight text-navy-950 tracking-tightest">
              Professional societies.
            </h2>

            <ul className="mt-10 space-y-3">
              {memberships.map((m, i) => (
                <li key={m} className="flex items-baseline gap-4 border-b border-navy-100 pb-3">
                  <span className="serial text-xs text-gold-500 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-navy-800">{m}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-20 flex justify-center">
            <Link href="/expertise" className="btn-primary">
              See Clinical Expertise <ArrowUpRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
