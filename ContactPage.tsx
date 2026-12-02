import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { US_STATES } from '../data/syntheticDataset';
import type { NavSection } from '../types/valuation';

interface ContactPageProps {
  onNavigate: (section: NavSection) => void;
}

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  state: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

const INITIAL_CONTACT_FORM: ContactFormState = {
  fullName: '',
  email: '',
  phone: '',
  topic: 'Property Valuation Support',
  state: 'TX',
  message: '',
};

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<ContactFormState | null>(
    null,
  );

  const validate = (): ContactErrors => {
    const nextErrors: ContactErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim()) {
      const digits = form.phone.replace(/\D/g, '');
      if (digits.length < 10) {
        nextErrors.phone = 'Enter a 10-digit US phone number or leave blank.';
      }
    }
    if (form.message.trim().length < 15) {
      nextErrors.message =
        'Please share a brief message (at least 15 characters) about your enquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmittedSummary({ ...form });
  };

  const updateField = <K extends keyof ContactFormState>(
    field: K,
    value: ContactFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const inputClass = (field: keyof ContactFormState) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white transition-colors focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
        : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
    }`;

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14 space-y-3">
          <p className="text-sm font-semibold text-[#1D4ED8]">
            Client &amp; Enterprise Enquiries
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B36]">
            Contact EstateValue
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Have questions about a property estimate, FastAPI valuation integration, or
            regional market coverage? Send an enquiry to our advisory team.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Information Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 space-y-6">
              <div className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-[#0B1B36]">
                  Get in Touch
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Our residential valuation specialists and engineering team support
                  homeowners, brokerage partners, and analytical teams across the United
                  States.
                </p>
              </div>

              <div className="space-y-4 border-t border-slate-200 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail
                    className="h-5 w-5 text-[#1D4ED8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B1B36]">Client Advisory</p>
                    <p className="text-slate-600">advisory@estatevalue.example</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="h-5 w-5 text-[#1D4ED8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B1B36]">Office Hours</p>
                    <p className="text-slate-600">
                      Monday – Friday · 8:30 AM – 6:00 PM EST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-5 w-5 text-[#1D4ED8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B1B36]">Coverage</p>
                    <p className="text-slate-600">
                      All 50 US States &amp; District of Columbia
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-6 space-y-3">
              <h3 className="font-display text-base font-semibold text-[#0B1B36]">
                Looking for an instant property estimate?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Skip the wait and submit your property&apos;s square footage, location, and
                condition directly through our valuation worksheet.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('valuation')}
                className="inline-flex items-center rounded-lg bg-[#0B1B36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#173766] transition-colors whitespace-nowrap"
              >
                Go to Property Valuation
              </button>
            </div>
          </div>

          {/* Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8"
          >
            {submittedSummary ? (
              <div className="py-8 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-6 w-6 text-emerald-600 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-bold text-[#0B1B36]">
                      Enquiry Received
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Thank you,{' '}
                      <span className="font-semibold text-slate-900">
                        {submittedSummary.fullName}
                      </span>
                      . Your enquiry regarding{' '}
                      <span className="font-medium text-slate-900">
                        {submittedSummary.topic}
                      </span>{' '}
                      has been recorded for demonstration follow-up (no external email was
                      transmitted from this client preview).
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-5 text-sm space-y-2">
                  <p>
                    <span className="text-slate-500">Reply Email:</span>{' '}
                    <span className="font-medium text-slate-900">
                      {submittedSummary.email}
                    </span>
                  </p>
                  <p>
                    <span className="text-slate-500">Market / State:</span>{' '}
                    <span className="font-medium text-slate-900">
                      {submittedSummary.state}
                    </span>
                  </p>
                  <p className="text-slate-700 pt-1">{submittedSummary.message}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedSummary(null);
                    setForm(INITIAL_CONTACT_FORM);
                  }}
                  className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1B36] hover:bg-slate-50 transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#0B1B36]">
                    Send Us a Message
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Fields marked required help us route your enquiry appropriately.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Jordan Miller"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      className={inputClass('fullName')}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="jordan@example.com"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={inputClass('email')}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Phone Number <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="(512) 555-0148"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className={inputClass('phone')}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-state"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      State / Market of Interest
                    </label>
                    <select
                      id="contact-state"
                      value={form.state}
                      onChange={(e) => updateField('state', e.target.value)}
                      className={inputClass('state')}
                    >
                      {US_STATES.map((st) => (
                        <option key={st.code} value={st.code}>
                          {st.code} — {st.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Enquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => updateField('topic', e.target.value)}
                    className={inputClass('topic')}
                  >
                    <option value="Property Valuation Support">
                      Property Valuation Support
                    </option>
                    <option value="FastAPI Backend & API Integration">
                      FastAPI Backend &amp; API Integration
                    </option>
                    <option value="Regional Market Insights">
                      Regional Market Insights
                    </option>
                    <option value="Brokerage or Enterprise Demo">
                      Brokerage or Enterprise Demo
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell us about your property, market region, or valuation enquiry..."
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    className={inputClass('message')}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B1B36] px-6 py-3 text-sm font-semibold text-white hover:bg-[#173766] transition-colors whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
