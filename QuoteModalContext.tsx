import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export interface QuotePrefill {
  serviceType?: string;
}

interface QuoteModalContextValue {
  isOpen: boolean;
  prefill: QuotePrefill;
  openQuote: (prefill?: QuotePrefill) => void;
  closeQuote: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextValue | null>(null);

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<QuotePrefill>({});

  const openQuote = useCallback((p?: QuotePrefill) => {
    setPrefill(p ?? {});
    setIsOpen(true);
  }, []);
  const closeQuote = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, prefill, openQuote, closeQuote }),
    [isOpen, prefill, openQuote, closeQuote]
  );
  return <QuoteModalContext.Provider value={value}>{children}</QuoteModalContext.Provider>;
}

export function useQuoteModal() {
  const ctx = useContext(QuoteModalContext);
  if (!ctx) throw new Error('useQuoteModal must be used within QuoteModalProvider');
  return ctx;
}
