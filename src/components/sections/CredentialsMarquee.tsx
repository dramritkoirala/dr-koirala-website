'use client';

const ITEMS = [
  'KATHMANDU MEDICAL COLLEGE',
  'UNIVERSITY OF SANTO TOMAS',
  'SIRIRAJ HOSPITAL · MAHIDOL UNIVERSITY',
  'ASAN MEDICAL CENTER · SEOUL',
  'SUN-YAT SEN CANCER INSTITUTE',
  'YUNNAN CANCER CENTER',
  'NEPAL CANCER HOSPITAL',
];

export default function CredentialsMarquee() {
  return (
    <section className="relative border-y border-navy-100 bg-ivory-100 overflow-hidden">
      <div className="container-x py-6 flex items-center gap-6">
        <span className="overline-gold whitespace-nowrap shrink-0">— Training & Affiliations</span>
        <div className="flex-1 overflow-hidden relative">
          {/* Gradient masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ivory-100 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ivory-100 to-transparent z-10" />

          <div className="flex gap-12 animate-[scroll_38s_linear_infinite]">
            {[...ITEMS, ...ITEMS].map((it, i) => (
              <span
                key={i}
                className="text-xs uppercase tracking-editorial text-navy-700 whitespace-nowrap flex items-center gap-12"
              >
                {it}
                <span className="h-1 w-1 rounded-full bg-gold-500" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
