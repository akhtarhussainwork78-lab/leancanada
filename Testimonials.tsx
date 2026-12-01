import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    city: 'Toronto, ON',
    quote:
      "I booked at 9am and had a spotless kitchen by noon. The cleaner was so friendly and professional — I'll never clean my own baseboards again.",
  },
  {
    name: 'Daniel K.',
    city: 'Vancouver, BC',
    quote:
      'The move-out clean got us our full deposit back. The landlord literally asked which company we used. Worth every dollar.',
  },
  {
    name: 'Priya S.',
    city: 'Calgary, AB',
    quote:
      "As a mom of three, CleanCanada has been a lifesaver. Same cleaner every two weeks, always thorough, always on time. Five stars isn't enough.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Canadians Love CleanCanada
          </h2>
          <p className="mt-4 text-base text-navy-900/60 sm:text-lg">
            Real reviews from real homes across the country.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="reveal flex flex-col rounded-3xl border border-grey-200 bg-grey-50 p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
            >
              <Quote className="h-7 w-7 text-teal-500" />
              <div className="mt-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy-900/75">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-grey-200 pt-4">
                <p className="text-sm font-bold text-navy-900">{t.name}</p>
                <p className="text-xs text-navy-900/50">{t.city}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
