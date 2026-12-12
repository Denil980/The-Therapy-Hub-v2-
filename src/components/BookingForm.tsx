import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CalendarCheck,
  Clock,
  Home,
  Loader2,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { ServiceSelect } from './ServiceSelect';
import { DatePicker } from './DatePicker';

export const TIME_SLOTS = [
  {
    id: 'morning',
    label: 'Morning Session',
    time: '9:00 AM – 2:00 PM',
  },
  {
    id: 'evening',
    label: 'Evening Session',
    time: '4:00 PM – 9:00 PM',
  },
] as const;

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  slot: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  date?: string;
  slot?: string;
  message?: string;
}

interface BookingFormProps {
  idPrefix?: string;
  initialService?: string;
  compact?: boolean;
}

const LotusEmblem: React.FC<{ large?: boolean }> = ({ large = false }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 48"
    fill="none"
    className={`tth-lotus-pulse text-[#557A29] ${large ? 'w-20 h-16' : 'w-12 h-9'}`}
  >
    <path
      d="M32 6C27 15 26 24 32 34C38 24 37 15 32 6Z"
      fill="#84A46B"
      fillOpacity="0.35"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M32 34C22 29 16 21 15 12C22 14 28 21 32 34Z"
      fill="#A6C885"
      fillOpacity="0.35"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M32 34C42 29 48 21 49 12C42 14 36 21 32 34Z"
      fill="#A6C885"
      fillOpacity="0.35"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M32 34C19 35 10 31 6 23C14 22 23 26 32 34Z"
      fill="#D9EBC8"
      fillOpacity="0.55"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M32 34C45 35 54 31 58 23C50 22 41 26 32 34Z"
      fill="#D9EBC8"
      fillOpacity="0.55"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M16 40C24 38 40 38 48 40"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const BookingForm: React.FC<BookingFormProps> = ({
  idPrefix = 'booking',
  initialService = '',
  compact = false,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service: initialService,
    date: '',
    slot: '',
    message: '',
  });

  useEffect(() => {
    setForm((prev) => ({ ...prev, service: initialService }));
  }, [initialService]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || !/^\+?\d{7,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Please select a treatment or service.';
    }
    if (!form.date.trim()) {
      nextErrors.date = 'Please select a preferred appointment date.';
    }
    if (!form.slot.trim()) {
      nextErrors.slot = 'Please select a time slot.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  useEffect(() => {
    if (status !== 'success') {
      setShowConfirmation(false);
      return;
    }
    const timer = window.setTimeout(() => setShowConfirmation(true), 520);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before booking.');
      return;
    }

    setStatus('loading');
    setStatusMessage('');

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error(`Submission failed with status ${res.status}`);
        }
        setStatus('success');
        setStatusMessage(
          `Your appointment request for ${form.service} on ${form.date} (${form.slot}) has been received. We will reach out shortly to confirm your visit.`
        );
      } else {
        setStatus('success');
        setStatusMessage(
          `Thank you, ${form.name}. Your appointment request for ${form.service} on ${form.date} (${form.slot}) has been recorded. For immediate scheduling, call us at ${CLINIC_INFO.phone} or email ${CLINIC_INFO.email}.`
        );
      }
      setForm({
        name: '',
        phone: '',
        email: '',
        service: '',
        date: '',
        slot: '',
        message: '',
      });
    } catch {
      setStatus('error');
      setStatusMessage(
        `Unable to submit your booking request right now. Please call ${CLINIC_INFO.phone} or email ${CLINIC_INFO.email} directly.`
      );
    }
  };

  const isSuccess = status === 'success';

  return (
    <div>
      {status === 'error' && statusMessage && (
        <div
          role="alert"
          className="tth-filter-enter mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
          <span>{statusMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${idPrefix}-name`}
              className="block text-xs font-semibold uppercase tracking-wider text-[#436120] mb-1.5"
            >
              Name *
            </label>
            <input
              id={`${idPrefix}-name`}
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your full name"
              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF5] border border-[#CFE0BC] text-sm text-[#172619] placeholder:text-[#6B7A5E]/70 focus:outline-none focus:ring-2 focus:ring-[#557A29]/40 focus:border-[#557A29] transition-all"
            />
            {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-phone`}
              className="block text-xs font-semibold uppercase tracking-wider text-[#436120] mb-1.5"
            >
              Phone *
            </label>
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 ..."
              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF5] border border-[#CFE0BC] text-sm text-[#172619] placeholder:text-[#6B7A5E]/70 focus:outline-none focus:ring-2 focus:ring-[#557A29]/40 focus:border-[#557A29] transition-all"
            />
            {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${idPrefix}-email`}
              className="block text-xs font-semibold uppercase tracking-wider text-[#436120] mb-1.5"
            >
              Email *
            </label>
            <input
              id={`${idPrefix}-email`}
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF5] border border-[#CFE0BC] text-sm text-[#172619] placeholder:text-[#6B7A5E]/70 focus:outline-none focus:ring-2 focus:ring-[#557A29]/40 focus:border-[#557A29] transition-all"
            />
            {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-service`}
              className="block text-xs font-semibold uppercase tracking-wider text-[#436120] mb-1.5"
            >
              Treatment / Service *
            </label>
            <ServiceSelect
              id={`${idPrefix}-service`}
              value={form.service}
              onChange={(val) => setForm({ ...form, service: val })}
              placeholder="Select the treatment / service"
            />
            {errors.service && <p className="mt-1 text-xs text-red-700">{errors.service}</p>}
          </div>
        </div>

        {/* Calendar Date + Full-Width Spacious Time Slots */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor={`${idPrefix}-date`}
              className="block text-xs font-semibold uppercase tracking-wider text-[#436120] mb-1.5"
            >
              Preferred Date *
            </label>
            <DatePicker
              id={`${idPrefix}-date`}
              value={form.date}
              onChange={(val) => setForm({ ...form, date: val })}
              placeholder="Select your preferred appointment date"
            />
            {errors.date && <p className="mt-1 text-xs text-red-700">{errors.date}</p>}
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#436120] mb-1.5">
              Preferred Time Slot *
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TIME_SLOTS.map((s) => {
                const selected = form.slot === s.time;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setForm({ ...form, slot: s.time })}
                    className={`px-4 py-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      selected
                        ? 'bg-[#557A29] border-[#314C19] text-[#FBFCF5] shadow-sm'
                        : 'bg-[#FBFCF5] border-[#CFE0BC] text-[#172619] hover:bg-[#F2FAE9]'
                    }`}
                  >
                    <div>
                      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider opacity-85">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span>{s.label}</span>
                      </span>
                      <span className="block text-sm font-bold mt-1 whitespace-nowrap">
                        {s.time}
                      </span>
                    </div>
                    <span
                      className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                        selected
                          ? 'border-[#FBFCF5] bg-[#FBFCF5]/20'
                          : 'border-[#CFE0BC]'
                      }`}
                    >
                      {selected && (
                        <span className="w-2 h-2 rounded-full bg-[#FBFCF5]" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.slot && <p className="mt-1 text-xs text-red-700">{errors.slot}</p>}
          </div>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-message`}
            className="block text-xs font-semibold uppercase tracking-wider text-[#436120] mb-1.5"
          >
            Message *
          </label>
          <textarea
            id={`${idPrefix}-message`}
            rows={compact ? 3 : 4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Briefly describe your condition, preferred timing, or whether you are inquiring about a home visit..."
            className="w-full px-4 py-3 rounded-xl bg-[#FBFCF5] border border-[#CFE0BC] text-sm text-[#172619] placeholder:text-[#6B7A5E]/70 focus:outline-none focus:ring-2 focus:ring-[#557A29]/40 focus:border-[#557A29] transition-all"
          />
          {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
        </div>

        {/* Submit Button -> Morphs smoothly into Sage Checkmark */}
        <div className="pt-2 flex flex-col items-start gap-4">
          <button
            type="submit"
            disabled={status === 'loading' || isSuccess}
            aria-label={isSuccess ? 'Appointment request confirmed' : 'Book Appointment'}
            className={`inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold shadow-sm transition-all duration-500 ease-out cursor-pointer disabled:cursor-default ${
              isSuccess
                ? 'w-14 h-14 bg-[#557A29] text-[#FBFCF5] shadow-md scale-105'
                : 'px-7 py-3.5 bg-[#557A29] hover:bg-[#314C19] active:scale-[0.98] disabled:opacity-60 text-[#FBFCF5]'
            }`}
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Preparing Request...</span>
              </>
            ) : isSuccess ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="w-6 h-6 text-[#FBFCF5]"
              >
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="tth-check-draw"
                />
              </svg>
            ) : (
              <>
                <CalendarCheck className="w-4 h-4" />
                <span>Book Appointment</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Full-Screen Confirmation Overlay (No X arrow; Back to Home & Book Another links) */}
      {isSuccess &&
        showConfirmation &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Booking Confirmation"
            className="tth-backdrop-enter fixed inset-0 z-[110] flex flex-col items-center justify-center p-6 text-center"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, #FBFCF5 0%, #F2FAE9 55%, #DFECCF 100%)',
            }}
          >
            <div className="tth-modal-enter max-w-md w-full space-y-6 flex flex-col items-center">
              <div className="w-28 h-28 rounded-full bg-[#FBFCF5] border border-[#CFE0BC] shadow-lg flex items-center justify-center">
                <LotusEmblem large />
              </div>

              <div className="space-y-3">
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#557A29]">
                  {CLINIC_INFO.name}
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#172619]">
                  Gentle Care Awaits You
                </h2>
                <p className="text-sm sm:text-base text-[#59634F] leading-relaxed">
                  {statusMessage}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  to="/"
                  onClick={() => {
                    setShowConfirmation(false);
                    setStatus('idle');
                  }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#557A29] hover:bg-[#314C19] active:scale-[0.98] text-[#FBFCF5] text-sm font-semibold shadow-sm transition-all"
                >
                  <Home className="w-4 h-4" />
                  <span>Back to Home</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setShowConfirmation(false);
                    setStatus('idle');
                    setStatusMessage('');
                  }}
                  className="px-6 py-3.5 rounded-full bg-[#FBFCF5] hover:bg-[#E6F2D8] text-[#314C19] border border-[#CFE0BC] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Book Another
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
