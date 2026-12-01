import { Sparkles, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Results', href: '#results' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

const SERVICE_LINKS = [
  'Regular Home Cleaning',
  'Deep Cleaning',
  'Move-In / Move-Out Cleaning',
  'Office & Commercial Cleaning',
  'Carpet & Upholstery',
  'Post-Renovation Cleaning',
];

const AREAS = ['Toronto, ON', 'Vancouver, BC', 'Montreal, QC', 'Calgary, AB'];

const SOCIALS = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 pt-16 pb-8 text-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500 text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Clean<span className="text-teal-400">Canada</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Trusted, background-checked cleaners across Canada. Book in 60 seconds, relax in a spotless home.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white/60 transition hover:bg-teal-500 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-teal-400">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_LINKS.map((service) => (
                <li key={service}>
                  <a href="#services" className="transition hover:text-teal-400">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Service Areas</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {AREAS.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} CleanCanada. All rights reserved.</p>
          <p className="flex gap-6">
            <a href="#top" className="transition hover:text-teal-400">Privacy Policy</a>
            <a href="#top" className="transition hover:text-teal-400">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
