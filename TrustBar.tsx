import { Star, Home, Users, BadgeCheck } from 'lucide-react';

const BRANDS = ['HomeDigest', 'UrbanLiving', 'TheMorningPost', 'CityHome Weekly'];

const STATS = [
  { icon: Home, value: '2,000+', label: 'Homes Cleaned' },
  { icon: Star, value: '4.9/5', label: 'Rating' },
  { icon: Users, value: '50+', label: 'Expert Cleaners' },
  { icon: BadgeCheck, value: '100%', label: 'Satisfaction Guarantee' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-grey-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col items-center gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-900/40">
            As featured in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {BRANDS.map((brand) => (
              <span key={brand} className="text-lg font-bold tracking-tight text-navy-900/30">
                {brand}
              </span>
            ))}
          </div>
        </div>

        <div className="reveal mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 rounded-2xl bg-grey-50 px-4 py-8 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-2xl font-bold text-navy-900 sm:text-3xl">{value}</span>
              <span className="text-xs font-medium text-navy-900/50 sm:text-sm">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
