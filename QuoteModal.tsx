import { useEffect, useState, type FormEvent } from 'react';
import { X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useQuoteModal } from '@/context/QuoteModalContext';
import { supabase } from '@/lib/supabase';

const SERVICE_TYPES = [
  'Regular Home Cleaning',
  'Deep Cleaning',
  'Move-In / Move-Out Cleaning',
  'Office & Commercial Cleaning',
  'Carpet & Upholstery',
  'Post-Renovation Cleaning',
];

const inputClasses =
  'w-full rounded-xl border border-grey-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function QuoteModal() {
  const { isOpen, prefill, closeQuote } = useQuoteModal();
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuote();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeQuote]);

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setErrorMessage('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('submitting');
    setErrorMessage('');

    const { error } = await supabase.from('quote_requests').insert({
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim() || null,
      city: String(data.get('city') || '').trim() || null,
      service_type: String(data.get('serviceType') || '') || null,
      preferred_date: String(data.get('preferredDate') || '') || null,
    });

    if (error) {
      setErrorMessage('Something went wrong sending your request. Please try again in a moment.');
      setStatus('error');
      return;
    }
    setStatus('success');
    form.reset();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-navy-950/60 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Get a free quote"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuote();
      }}
    >
      <div className="animate-pop-in w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white shadow-lift">
        <div className="flex items-start justify-between gap-4 p-6 pb-0 sm:p-8 sm:pb-0">
          <div>
            <h3 className="text-2xl font-bold text-navy-900">Get Your Free Quote</h3>
            <p className="mt-1 text-sm text-navy-900/60">
              Tell us about your space — we'll get back to you within 1 business hour.
            </p>
          </div>
          <button
            type="button"
            onClick={closeQuote}
            aria-label="Close quote form"
            className="rounded-full p-2 text-navy-900/50 transition hover:bg-grey-100 hover:text-navy-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === 'success' ? (
          <div className="p-6 sm:p-8 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-teal-500" />
            <h4 className="mt-4 text-xl font-bold text-navy-900">Request received!</h4>
            <p className="mt-2 text-sm text-navy-900/60">
              Thanks for choosing CleanCanada. Our team will reach out shortly with your personalized quote.
            </p>
            <button
              type="button"
              onClick={closeQuote}
              className="mt-6 w-full rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-700"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-1">
              <label htmlFor="q-name" className="mb-1.5 block text-xs font-semibold text-navy-900">
                Name *
              </label>
              <input id="q-name" name="name" required placeholder="Jane Doe" className={inputClasses} />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="q-email" className="mb-1.5 block text-xs font-semibold text-navy-900">
                Email *
              </label>
              <input id="q-email" name="email" type="email" required placeholder="jane@email.com" className={inputClasses} />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="q-phone" className="mb-1.5 block text-xs font-semibold text-navy-900">
                Phone
              </label>
              <input id="q-phone" name="phone" type="tel" placeholder="(555) 123-4567" className={inputClasses} />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="q-city" className="mb-1.5 block text-xs font-semibold text-navy-900">
                City
              </label>
              <input id="q-city" name="city" placeholder="Toronto, ON" className={inputClasses} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="q-service" className="mb-1.5 block text-xs font-semibold text-navy-900">
                Service Type
              </label>
              <select
                id="q-service"
                name="serviceType"
                defaultValue={prefill.serviceType ?? ''}
                className={inputClasses}
              >
                <option value="">Choose a service…</option>
                {SERVICE_TYPES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="q-date" className="mb-1.5 block text-xs font-semibold text-navy-900">
                Preferred Date
              </label>
              <input id="q-date" name="preferredDate" type="date" min={new Date().toISOString().slice(0, 10)} className={inputClasses} />
            </div>

            {status === 'error' && (
              <div className="sm:col-span-2 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="sm:col-span-2 mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-500 px-6 py-4 text-sm font-semibold text-white shadow-soft transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" />}
              {status === 'submitting' ? 'Sending…' : 'Get My Free Quote'}
            </button>
            <p className="sm:col-span-2 text-center text-xs text-navy-900/40">
              No spam, ever. We only use your details to send your quote.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
