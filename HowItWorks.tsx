import { CalendarCheck, Sparkles, Coffee } from 'lucide-react';

const STEPS = [
  {
    icon: CalendarCheck,
    step: 'Step 1',
    title: 'Book Online',
    description: 'Pick your date & service in 60 seconds',
  },
  {
    icon: Sparkles,
    step: 'Step 2',
    title: 'We Clean',
    description: 'Vetted cleaner arrives with supplies',
  },
  {
    icon: Coffee,
    step: 'Step 3',
    title: 'Relax',
    description: "Enjoy a spotless home, pay after you're happy",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-navy-900 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">How It Works</h2>
          <p className="mt-4 text-base text-white/60 sm:text-lg">
            From booking to sparkling clean in three simple steps.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {STEPS.map(({ icon: Icon, step, title, description }, i) => (
            <div key={title} className="reveal relative flex flex-col items-center text-center">
              {i < STEPS.length - 1 && (
                <div
                  aria-hidden
                  className="absolute top-8 left-[calc(50%+3.5rem)] hidden h-0.5 w-[calc(100%-7rem)] bg-white/10 md:block"
                />
              )}
              <div className="relative">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-500 text-white shadow-lift">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-navy-900">
                  {i + 1}
                </span>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">{step}</p>
              <h3 className="mt-2 text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
