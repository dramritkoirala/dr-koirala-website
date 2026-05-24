import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { doctor } from '@/data/doctor';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const siteUrl = 'https://www.dramritkoirala.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${doctor.name} | Consultant Diagnostic & Interventional Radiologist`,
    template: `%s | ${doctor.name}`,
  },
  description:
    `${doctor.name} (${doctor.qualifications}) — Consultant Diagnostic and Interventional Radiologist with a special interest in Interventional Oncology. Program Director of the Interventional Oncology Unit at Nepal Cancer Hospital and General Secretary of the Nepalese Society of Vascular and Interventional Radiology.`,
  keywords: [
    'Dr. Amrit Koirala',
    'Interventional Radiologist Nepal',
    'Interventional Oncology Nepal',
    'Microwave Ablation Nepal',
    'TACE Nepal',
    'Radioembolization Nepal',
    'Diagnostic Radiology Kathmandu',
    'Nepal Cancer Hospital',
    'Image-guided cancer treatment',
    'Liver cancer treatment Nepal',
  ],
  authors: [{ name: doctor.name }],
  creator: doctor.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: `${doctor.name} | Consultant Diagnostic & Interventional Radiologist`,
    description: doctor.shortBio,
    siteName: doctor.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: doctor.name,
    description: doctor.shortBio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Physician',
  name: doctor.name,
  honorificPrefix: 'Dr.',
  honorificSuffix: doctor.qualifications,
  jobTitle: doctor.title,
  medicalSpecialty: ['Radiology', 'Interventional Radiology', 'Interventional Oncology'],
  identifier: {
    '@type': 'PropertyValue',
    name: 'NMC Registration',
    value: doctor.nmcRegistration,
  },
  worksFor: {
    '@type': 'Hospital',
    name: 'Nepal Cancer Hospital and Research Center',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'NP',
      addressRegion: 'Bagmati Province',
    },
  },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Kathmandu Medical College' },
    { '@type': 'CollegeOrUniversity', name: 'University of Santo Tomas' },
    { '@type': 'CollegeOrUniversity', name: 'Mahidol University — Siriraj Hospital' },
  ],
  memberOf: [
    'Nepal Medical Association',
    'Nepal Radiologists Association',
    'Nepalese Society of Vascular and Interventional Radiology',
    'Asia-Pacific Society of Interventional Radiology',
    'Asia-Oceania Society of Radiology',
  ],
  url: siteUrl,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
