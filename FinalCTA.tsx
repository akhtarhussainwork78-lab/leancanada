import { Phone } from 'lucide-react';
import { useQuoteModal } from '@/context/QuoteModalContext';

export default function FinalCTA() {
  const { openQuote } = useQuoteModal();

  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="reveal mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-navy-900 px-6 py-16 text-center sm:px-12 sm:py-20 relative">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl"
        />
        <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Your Spotless Home Is One Click Away.
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-base text-white/60 sm:text-lg">
          Join 2,000+ happy Canadian homes. Book today and pay only when you're thrilled with the result.
        </p>
        <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => openQuote()}
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-teal-500 px-10 py-4 text-base font-semibold text-white shadow-lift transition hover:bg-teal-400"
          >
            Get a Free Quote
          </button>
          <a
            href="tel:+15551234567"
            className="inline-flex items-center gap-2.5 rounded-xl border-2 border-white/20 px-8 py-4 text-base font-semibold text-white transition hover:border-teal-400 hover:text-teal-300"
          >
            <Phone className="h-5 w-5" />
            (555) 123-4567
          </a>
        </div>
      </div>
    </section>
  );
}
