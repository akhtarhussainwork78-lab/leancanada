import { ArrowUp } from 'lucide-react';
import { useQuoteModal } from '@/context/QuoteModalContext';

export default function MobileQuoteButton() {
  const { openQuote } = useQuoteModal();

  return (
    <>
      <button
        type="button"
        onClick={() => openQuote()}
        className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-center gap-2 rounded-2xl bg-teal-500 px-6 py-4 text-base font-semibold text-white shadow-lift transition active:scale-95 md:hidden"
      >
        Get Quote
      </button>
      <a
        href="#top"
        aria-label="Back to top"
        className="fixed bottom-20 right-4 z-40 hidden h-11 w-11 items-center justify-center rounded-full bg-white text-navy-900 shadow-lift ring-1 ring-grey-200 transition hover:bg-grey-50 md:flex"
      >
        <ArrowUp className="h-5 w-5" />
      </a>
    </>
  );
}
