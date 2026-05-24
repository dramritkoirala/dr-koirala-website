import Link from 'next/link';
import { Mail, MapPin, Phone, Linkedin } from 'lucide-react';
import { doctor } from '@/data/doctor';

export default function Footer() {
  return (
    <footer className="relative mt-32 bg-navy-950 text-ivory-100">
      {/* Top accent line — gold */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="container-x py-20">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-5">
            <div className="overline-gold mb-4">— PRACTICE</div>
            <h3 className="font-display text-3xl md:text-4xl leading-[1.1] tracking-tightest">
              {doctor.name}
            </h3>
            <p className="mt-2 text-sm uppercase tracking-editorial text-ivory-100/70">
              {doctor.qualifications}
            </p>
            <p className="mt-6 max-w-md text-ivory-100/75 leading-relaxed">
              {doctor.title}. Special interest in {doctor.specialInterest}.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="text-xs uppercase tracking-editorial text-ivory-100/50">NMC No.</span>
              <span className="font-mono text-sm text-gold-300">{doctor.nmcRegistration}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <div className="overline-gold mb-4">— EXPLORE</div>
            <ul className="space-y-3 text-sm">
              {[
                { href: '/about', l: 'About' },
                { href: '/expertise', l: 'Expertise' },
                { href: '/achievements', l: 'Achievements' },
                { href: '/publications', l: 'Publications' },
                { href: '/media', l: 'Media' },
                { href: '/patient-education', l: 'Patient Education' },
                { href: '/contact', l: 'Contact' },
              ].map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-ivory-100/80 transition-colors hover:text-gold-300"
                  >
                    {n.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <div className="overline-gold mb-4">— REACH</div>
            <ul className="space-y-4 text-sm text-ivory-100/80">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" />
                <span>{doctor.location}</span>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold-400" />
                <a href={`mailto:${doctor.email}`} className="hover:text-gold-300">
                  {doctor.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold-400" />
                <span>{doctor.phone}</span>
              </li>
              <li className="flex gap-3">
                <Linkedin size={16} className="mt-0.5 shrink-0 text-gold-400" />
                <a href={doctor.social.linkedin} className="hover:text-gold-300">LinkedIn</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col gap-4 border-t border-ivory-100/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ivory-100/50">
            © {new Date().getFullYear()} {doctor.name}. All rights reserved.
          </p>
          <p className="text-xs text-ivory-100/40">
            Information on this site is educational and not a substitute for medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
