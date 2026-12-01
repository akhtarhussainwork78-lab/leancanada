import { Home, Sparkles, Truck, Building2, Sofa, Hammer, ArrowRight } from 'lucide-react';
import { useQuoteModal } from '@/context/QuoteModalContext';

const SERVICES = [
  {
    icon: Home,
    title: 'Regular Home Cleaning',
    description: 'Recurring tidying, dusting and sanitizing to keep your home fresh week after week.',
    price: '$99+',
  },
  {
    icon: Sparkles,
    title: 'Deep Cleaning',
    description: 'A top-to-bottom detail clean covering the spots regular cleans miss.',
    price: '$179+',
  },
  {
    icon: Truck,
    title: 'Move-In / Move-Out Cleaning',
    description: 'Get your full deposit back with an empty-home clean built for inspections.',
    price: '$249+',
  },
  {
    icon: Building2,
    title: 'Office & Commercial Cleaning',
    description: 'Reliable after-hours cleaning that keeps your workspace sharp and healthy.',
    price: '$149+',
  },
  {
    icon: Sofa,
    title: 'Carpet & Upholstery',
    description: 'Professional steam cleaning that lifts stains, odours and allergens.',
    price: '$129+',
  },
  {
    icon: Hammer,
    title: 'Post-Renovation Cleaning',
    description: 'Heavy-duty removal of dust, debris and residue after construction work.',
    price: '$299+',
  },
];

export default function Services() {
  const { openQuote } = useQuoteModal();

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">What We Clean</h2>
          <p className="mt-4 text-base text-navy-900/60 sm:text-lg">
            Every service includes eco-friendly supplies and our satisfaction guarantee.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, description, price }) => (
            <div
              key={title}
              className="reveal group flex flex-col rounded-3xl border border-grey-200 bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-lift"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 transition group-hover:bg-teal-500 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-navy-900">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-900/60">{description}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm text-navy-900/50">
                  From <span className="text-lg font-bold text-navy-900">{price}</span>
                </span>
                <button
                  type="button"
                  onClick={() => openQuote({ serviceType: title })}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 transition hover:gap-2.5 hover:text-teal-700"
                >
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
