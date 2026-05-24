import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] items-center pt-32 pb-20">
      <div className="grid lg:grid-cols-12 gap-12 items-center w-full">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="rule-gold" />
            <span className="overline">— Error · 404</span>
          </div>
          <h1 className="headline mt-6 text-6xl md:text-8xl">
            Page not found.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-navy-700 leading-relaxed">
            The page you were looking for does not exist — or may have been moved.
            Try one of the links below, or return to the home page.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/" className="btn-primary">
              Return Home <ArrowUpRight size={16} />
            </Link>
            <Link href="/contact" className="btn-ghost">Contact</Link>
          </div>
        </div>
        <div className="lg:col-span-5 flex justify-end">
          <span className="serial font-display text-[14rem] lg:text-[18rem] leading-none text-navy-100 select-none">
            404
          </span>
        </div>
      </div>
    </section>
  );
}
