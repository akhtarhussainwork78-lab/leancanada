import { Star, ShieldCheck, CalendarCheck } from 'lucide-react';
import { useQuoteModal } from '@/context/QuoteModalContext';

export default function Hero() {
  const { openQuote } = useQuoteModal();

  return (
    <section id="top" className="relative overflow-hidden bg-grey-50 pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-teal-100 blur-3xl opacity-60"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal is-visible">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold text-teal-700 ring-1 ring-teal-100">
              <ShieldCheck className="h-4 w-4" />
              Canada's Trusted Home Cleaning
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem]">
              A Cleaner Home, <span className="text-teal-500">Without The Stress.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-900/60 sm:text-lg">
              Trusted, background-checked cleaners across Canada. Book in 60 seconds.
              100% satisfaction guaranteed.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => openQuote()}
                className="inline-flex items-center justify-center rounded-xl bg-teal-500 px-8 py-4 text-base font-semibold text-white shadow-soft transition hover:bg-teal-600 hover:shadow-lift"
              >
                Get a Free Quote
              </button>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-xl border-2 border-navy-900/15 bg-white px-8 py-4 text-base font-semibold text-navy-900 transition hover:border-teal-500 hover:text-teal-600"
              >
                View Services
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-navy-900/70">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                4.9 Rated
              </span>
              <span className="hidden h-4 w-px bg-navy-900/15 sm:block" />
              <span>2,000+ Happy Homes</span>
              <span className="hidden h-4 w-px bg-navy-900/15 sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-teal-500" />
                Insured &amp; Vetted
              </span>
            </div>
          </div>

          <div className="reveal is-visible relative">
            <div className="overflow-hidden rounded-3xl shadow-lift">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=75&auto=format&fit=crop"
                alt="Bright, clean modern living room"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="animate-floaty absolute -bottom-5 left-4 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-lift sm:left-auto sm:-right-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500 text-white">
                <CalendarCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-navy-900">Same-Day Booking</p>
                <p className="text-xs text-navy-900/60">Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
