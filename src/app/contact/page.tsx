import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import FadeIn from '@/components/ui/FadeIn';
import ContactForm from '@/components/ui/ContactForm';
import { doctor } from '@/data/doctor';
import { Mail, MapPin, Phone, Clock, Building2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    `Contact Dr. Amrit Koirala for consultations, second opinions on cancer imaging, referrals, and media inquiries.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="— Contact"
        title="Begin a conversation."
        description="For patient consultations, second opinions on cancer imaging, referrals from colleagues, media inquiries and speaking invitations — please use the form below."
        serial="07"
      />

      <section className="container-x py-12 md:py-20">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Contact details */}
          <FadeIn className="lg:col-span-4">
            <div className="lg:sticky lg:top-32 space-y-10">
              <div>
                <div className="overline-gold mb-3">— Practice</div>
                <div className="font-display text-2xl text-navy-950 leading-tight">
                  Nepal Cancer Hospital and Research Center
                </div>
                <div className="mt-2 text-sm text-navy-700">
                  Interventional Oncology Unit
                </div>
              </div>

              <ul className="space-y-6 border-t border-navy-100 pt-8">
                <ContactItem icon={MapPin} label="Address">
                  {doctor.location}
                </ContactItem>
                <ContactItem icon={Mail} label="Email">
                  <a href={`mailto:${doctor.email}`} className="link-gold">
                    {doctor.email}
                  </a>
                </ContactItem>
                <ContactItem icon={Phone} label="Phone">
                  {doctor.phone}
                </ContactItem>
                <ContactItem icon={Clock} label="Consultation hours">
                  By appointment, weekdays
                </ContactItem>
                <ContactItem icon={Building2} label="NMC Registration">
                  <span className="font-mono">{doctor.nmcRegistration}</span>
                </ContactItem>
              </ul>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.15} className="lg:col-span-8">
            <div className="border border-navy-200 bg-ivory-50 p-8 md:p-12">
              <div className="overline-gold mb-3">— Inquiry Form</div>
              <h2 className="font-display text-3xl md:text-4xl text-navy-950 tracking-tightest leading-tight">
                How can the office help?
              </h2>

              <div className="mt-10">
                <ContactForm />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Note for emergencies */}
      <section className="container-x pb-28">
        <FadeIn>
          <div className="border-l-2 border-gold-500 bg-ivory-100 p-6 md:p-8 max-w-4xl">
            <div className="overline">— Important</div>
            <p className="mt-3 text-navy-800 text-[15px] leading-relaxed">
              This form is not monitored continuously and is not for medical emergencies. If you or
              a loved one is experiencing a medical emergency, please proceed directly to the nearest
              emergency department or call your local emergency services.
            </p>
          </div>
        </FadeIn>
      </section>
    </>
  );
}

function ContactItem({
  icon: Icon,
  label,
  children,
}: {
  icon: any;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-navy-200 text-navy-700">
        <Icon size={16} />
      </span>
      <div>
        <div className="overline">{label}</div>
        <div className="mt-1 text-navy-800 text-[15px] leading-relaxed">{children}</div>
      </div>
    </li>
  );
}
