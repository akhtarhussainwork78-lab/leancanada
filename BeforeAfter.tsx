import { ArrowRight } from 'lucide-react';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { useQuoteModal } from '@/context/QuoteModalContext';

const W = 'w=900&q=72&auto=format&fit=crop';

const CARDS = [
  {
    title: 'Kitchen',
    before: `https://images.unsplash.com/photo-1556911220-bff31c812dba?${W}`,
    after: `https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?${W}`,
  },
  {
    title: 'Bathroom',
    before: `https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?${W}`,
    after: `https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?${W}`,
  },
  {
    title: 'Living Room',
    before: `https://images.unsplash.com/photo-1600121848594-d8644e57abab?${W}`,
    after: `https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?${W}`,
  },
];

export default function BeforeAfter() {
  const { openQuote } = useQuoteModal();

  return (
    <section id="results" className="bg-grey-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            See The CleanCanada Difference
          </h2>
          <p className="mt-4 text-base text-navy-900/60 sm:text-lg">
            Drag the slider to see real results.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => (
            <div key={card.title} className="reveal overflow-hidden rounded-3xl bg-white p-3 shadow-soft transition hover:shadow-lift">
              <BeforeAfterSlider before={card.before} after={card.after} alt={card.title} />
              <p className="py-3 text-center text-sm font-semibold text-navy-900">{card.title}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 text-center">
          <button
            type="button"
            onClick={() => openQuote()}
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-8 py-4 text-base font-semibold text-white shadow-soft transition hover:bg-navy-700 hover:shadow-lift"
          >
            Get My Home Like This
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
