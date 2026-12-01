import { useEffect, useState } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import { useQuoteModal } from '@/context/QuoteModalContext';

const LINKS = [
  { label: 'Results', href: '#results' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const { openQuote } = useQuoteModal();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur shadow-soft' : 'bg-white/80 backdrop-blur'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500 text-white shadow-soft">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-navy-900">
            Clean<span className="text-teal-500">Canada</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy-900/70 transition hover:text-teal-600"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openQuote()}
            className="hidden md:inline-flex rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-teal-600 hover:shadow-lift"
          >
            Get a Free Quote
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden rounded-lg p-2 text-navy-900 transition hover:bg-grey-100"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-grey-200 bg-white px-4 pb-4 pt-2">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-medium text-navy-900/80 transition hover:bg-grey-50 hover:text-teal-600"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openQuote();
            }}
            className="mt-2 w-full rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-teal-600"
          >
            Get a Free Quote
          </button>
        </div>
      )}
    </header>
  );
}
