'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { doctor } from '@/data/doctor';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/',                   label: 'Home' },
  { href: '/about',              label: 'About' },
  { href: '/expertise',          label: 'Expertise' },
  { href: '/achievements',       label: 'Achievements' },
  { href: '/publications',       label: 'Publications' },
  { href: '/media',              label: 'Media' },
  { href: '/patient-education',  label: 'Patient Education' },
  { href: '/contact',            label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo',
        scrolled
          ? 'bg-ivory-50/85 backdrop-blur-xl border-b border-navy-100'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="container-x flex h-20 items-center justify-between">
        {/* Brand mark */}
        <Link href="/" className="group flex items-center gap-3">
          <Monogram />
          <div className="hidden sm:block leading-tight">
            <div className="font-display text-lg tracking-tight text-navy-950">
              {doctor.name}
            </div>
            <div className="text-[10px] uppercase tracking-editorial text-navy-600">
              {doctor.qualifications}
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative text-[13px] uppercase tracking-editorial transition-colors',
                  active ? 'text-navy-950' : 'text-navy-700 hover:text-navy-950'
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-2 left-0 right-0 h-px bg-gold-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <Link href="/contact" className="hidden lg:inline-flex btn-primary">
          Book Consultation
        </Link>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-navy-900"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-navy-100 bg-ivory-50"
          >
            <nav className="container-x flex flex-col py-6">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 + 0.05 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center justify-between py-3 border-b border-navy-100 text-sm uppercase tracking-editorial',
                      pathname === item.href ? 'text-navy-950' : 'text-navy-700'
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="serial text-xs text-gold-500">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <Link href="/contact" className="btn-primary mt-6 w-full justify-center">
                Book Consultation
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Monogram() {
  return (
    <span className="relative inline-flex h-11 w-11 items-center justify-center border border-navy-300 text-navy-950 transition-all duration-500 group-hover:border-gold-500">
      <span className="font-display text-lg leading-none">A</span>
      <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-gold-500" />
    </span>
  );
}
