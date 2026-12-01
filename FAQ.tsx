import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'How do I book?',
    a: "Booking takes about 60 seconds. Use our online form or quote calculator to pick your service, home size and date — you'll get an instant confirmation and a cleaner assigned to your booking.",
  },
  {
    q: 'Do I need to provide supplies?',
    a: 'No. Every cleaner arrives fully equipped with professional-grade, eco-friendly supplies and equipment. Just let us in, and we take care of the rest.',
  },
  {
    q: 'Are cleaners background-checked?',
    a: "Absolutely. Every CleanCanada cleaner passes a criminal record check, reference checks, in-person training, and is fully insured and bonded before ever entering a home.",
  },
  {
    q: "What if I'm not happy?",
    a: "We back every clean with our 100% satisfaction guarantee. If something isn't up to standard, tell us within 24 hours and we'll send a cleaner back to re-clean the area free of charge — or refund you.",
  },
  {
    q: 'How do I cancel/reschedule?',
    a: 'Life happens — we get it. You can reschedule or cancel free of charge up to 24 hours before your booking, right from your confirmation email or by calling us.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-grey-50 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-navy-900/60 sm:text-lg">
            Everything you need to know before booking.
          </p>
        </div>

        <div className="reveal mt-10 space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.q}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${isOpen ? 'border-teal-200' : 'border-grey-200'}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-navy-900 sm:text-base">{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-teal-600 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-navy-900/60">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
