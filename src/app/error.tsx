'use client';

import Link from 'next/link';
import { RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container-x flex min-h-[80vh] items-center pt-32 pb-20">
      <div className="grid lg:grid-cols-12 gap-12 items-center w-full">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="rule-gold" />
            <span className="overline">— Something went wrong</span>
          </div>
          <h1 className="headline mt-6 text-5xl md:text-7xl">
            An unexpected error occurred.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-navy-700 leading-relaxed">
            Please try again. If the problem persists, please reach out via the contact page —
            we will look into it promptly.
          </p>
          {error.digest && (
            <p className="mt-4 text-xs font-mono text-navy-500">Reference: {error.digest}</p>
          )}
          <div className="mt-10 flex flex-wrap gap-4">
            <button onClick={reset} className="btn-primary">
              Try again <RefreshCw size={14} />
            </button>
            <Link href="/" className="btn-ghost">Return Home</Link>
          </div>
        </div>
        <div className="lg:col-span-5 flex justify-end">
          <span className="serial font-display text-[14rem] lg:text-[18rem] leading-none text-navy-100 select-none">
            500
          </span>
        </div>
      </div>
    </section>
  );
}
