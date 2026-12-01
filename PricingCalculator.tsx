import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { useQuoteModal } from '@/context/QuoteModalContext';

const HOME_SIZES = [
  { label: '1 Bed', multiplier: 1 },
  { label: '2 Bed', multiplier: 1.25 },
  { label: '3 Bed', multiplier: 1.5 },
  { label: '4+ Bed', multiplier: 1.85 },
];

const CLEANING_TYPES = [
  { label: 'Standard', base: 99 },
  { label: 'Deep', base: 179 },
  { label: 'Move-Out', base: 249 },
];

const FREQUENCIES = [
  { label: 'One-time', factor: 1 },
  { label: 'Weekly', factor: 0.8 },
  { label: 'Bi-weekly', factor: 0.9 },
];

const OPTION_STYLES = 'rounded-xl border-2 px-4 py-3 text-sm font-semibold transition cursor-pointer text-center';

export default function PricingCalculator() {
  const { openQuote } = useQuoteModal();
  const [homeSize, setHomeSize] = useState(1);
  const [cleaningType, setCleaningType] = useState(0);
  const [frequency, setFrequency] = useState(0);

  const price = Math.round(
    CLEANING_TYPES[cleaningType].base * HOME_SIZES[homeSize].multiplier * FREQUENCIES[frequency].factor
  );

  const openWithSelection = () =>
    openQuote({
      serviceType:
        CLEANING_TYPES[cleaningType].label === 'Standard'
          ? 'Regular Home Cleaning'
          : `${CLEANING_TYPES[cleaningType].label} Cleaning`,
    });

  return (
    <section id="pricing" className="bg-grey-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Instant Price Estimate
          </h2>
          <p className="mt-4 text-base text-navy-900/60 sm:text-lg">
            Build your clean and see the price update live. No hidden fees, ever.
          </p>
        </div>

        <div className="reveal mt-12 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-8 rounded-3xl bg-white p-6 shadow-soft sm:p-10">
            <div>
              <p className="mb-3 text-sm font-semibold text-navy-900">1. Select Home Size</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {HOME_SIZES.map((size, i) => (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setHomeSize(i)}
                    aria-pressed={homeSize === i}
                    className={`${OPTION_STYLES} ${homeSize === i ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-grey-200 bg-white text-navy-900/70 hover:border-teal-200'}`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-semibold text-navy-900">2. Cleaning Type</p>
              <div className="grid grid-cols-3 gap-3">
                {CLEANING_TYPES.map((type, i) => (
                  <button
                    key={type.label}
                    type="button"
                    onClick={() => setCleaningType(i)}
                    aria-pressed={cleaningType === i}
                    className={`${OPTION_STYLES} ${cleaningType === i ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-grey-200 bg-white text-navy-900/70 hover:border-teal-200'}`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-semibold text-navy-900">3. Frequency</p>
              <div className="grid grid-cols-3 gap-3">
                {FREQUENCIES.map((freq, i) => (
                  <button
                    key={freq.label}
                    type="button"
                    onClick={() => setFrequency(i)}
                    aria-pressed={frequency === i}
                    className={`${OPTION_STYLES} ${frequency === i ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-grey-200 bg-white text-navy-900/70 hover:border-teal-200'}`}
                  >
                    {freq.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col rounded-3xl bg-navy-900 p-8 text-white shadow-lift sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500">
              <Calculator className="h-6 w-6" />
            </span>
            <p className="mt-6 text-sm font-medium text-white/60">Your estimated price</p>
            <p className="mt-2 text-5xl font-bold tracking-tight">
              ${price}
              <span className="text-lg font-medium text-white/50"> / visit</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              {HOME_SIZES[homeSize].label} • {CLEANING_TYPES[cleaningType].label} Cleaning •{' '}
              {FREQUENCIES[frequency].label}
            </p>
            <ul className="mt-6 space-y-2 text-sm text-white/70">
              <li>Supplies &amp; equipment included</li>
              <li>Vetted, background-checked cleaner</li>
              <li>Pay after you're happy</li>
            </ul>
            <button
              type="button"
              onClick={openWithSelection}
              className="mt-auto pt-8 w-full"
            >
              <span className="flex w-full items-center justify-center rounded-xl bg-teal-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-teal-600">
                Book This Cleaning
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
