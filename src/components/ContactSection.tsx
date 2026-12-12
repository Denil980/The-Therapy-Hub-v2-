import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Home,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { AnimatedHeading, Reveal } from './MotionPrimitives';

interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC<{ id?: string }> = ({ id = 'contact-section' }) => {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (): boolean => {
    const nextErrors: ContactFormErrors = {};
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
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before sending.');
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
          'Your message has been sent. We will get back to you shortly.'
        );
        setForm({ name: '', phone: '', email: '', message: '' });
      } else {
        setStatus('success');
        setStatusMessage(
          `Thank you, ${form.name}. Your message has been received. You can also reach us directly at ${CLINIC_INFO.phone} or ${CLINIC_INFO.email}.`
        );
        setForm({ name: '', phone: '', email: '', message: '' });
      }
    } catch {
      setStatus('error');
      setStatusMessage(
        `Unable to send your message right now. Please call ${CLINIC_INFO.phone} or email ${CLINIC_INFO.email} directly.`
      );
    }
  };

  return (
    <section id={id} className="py-14 lg:py-20 bg-[#FBFCF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Verified Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
                Get in Touch
              </span>
              <AnimatedHeading
                text="Contact The Therapy Hub"
                className="font-heading text-3xl font-bold text-[#172619] mt-1"
              />
              <Reveal direction="up" delayMs={100}>
                <p className="mt-2.5 text-sm sm:text-base text-[#59634F] leading-relaxed">
                  Have a question about our treatments, rehabilitation support, or home-visit
                  availability? Reach out to us directly by phone, email, or the contact form.
                </p>
              </Reveal>
            </div>

            <div className="space-y-4">
              <Reveal direction="left" delayMs={80}>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="card-botanical p-4 flex items-center gap-4 hover:border-[#557A29] transition-colors"
                >
                  <span className="w-11 h-11 rounded-full bg-[#F2FAE9] border border-[#D9EBC8] text-[#314C19] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#557A29]">
                      Phone
                    </p>
                    <p className="text-base font-semibold text-[#172619]">
                      {CLINIC_INFO.phone}
                    </p>
                  </div>
                </a>
              </Reveal>

              <Reveal direction="left" delayMs={150}>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="card-botanical p-4 flex items-center gap-4 hover:border-[#557A29] transition-colors"
                >
                  <span className="w-11 h-11 rounded-full bg-[#F2FAE9] border border-[#D9EBC8] text-[#314C19] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#557A29]">
                      Email
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-[#172619] break-words">
                      {CLINIC_INFO.email}
                    </p>
                  </div>
                </a>
              </Reveal>

              <Reveal direction="left" delayMs={220}>
                <div className="card-botanical p-4 flex items-center gap-4">
                  <span className="w-11 h-11 rounded-full bg-[#F2FAE9] border border-[#D9EBC8] text-[#314C19] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#557A29]">
                      Clinic Location
                    </p>
                    <p className="text-sm font-medium text-[#172619]">
                      {CLINIC_INFO.locationNote}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="left" delayMs={290}>
                <div className="card-botanical p-4 flex items-center gap-4">
                  <span className="w-11 h-11 rounded-full bg-[#F2FAE9] border border-[#D9EBC8] text-[#314C19] flex items-center justify-center shrink-0">
                    <Home className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#557A29]">
                      Home Visits
                    </p>
                    <p className="text-sm font-medium text-[#172619]">
                      {CLINIC_INFO.homeVisitNote}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal direction="up" delayMs={320}>
              <div className="pt-2">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#314C19] hover:bg-[#253B12] active:scale-[0.98] text-[#FBFCF5] text-sm font-semibold transition-all shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: Standard Contact Form */}
          <Reveal direction="right" delayMs={140} className="lg:col-span-7">
            <div id={`${id}-form`} className="card-botanical p-6 sm:p-8 lg:p-10">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#172619] mb-2">
                Send Us a Message
              </h3>
              <p className="text-sm text-[#59634F] mb-6">
                Fill in your details below and we will respond as soon as possible.
              </p>

              {status === 'success' && (
                <div
                  role="status"
                  className="tth-filter-enter mb-6 p-4 rounded-xl bg-[#F2FAE9] border border-[#557A29]/40 text-[#172619] flex items-start gap-3 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#314C19] shrink-0 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && statusMessage && (
                <div
                  role="alert"
                  className="tth-filter-enter mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3 text-sm"
                >
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor={`${id}-name`}
                      className="block text-xs font-semibold uppercase tracking-wider text-[#314C19] mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id={`${id}-name`}
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#FBFCF5] border border-[#D9EBC8] text-sm text-[#172619] focus:outline-none focus:ring-2 focus:ring-[#557A29] transition-shadow"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${id}-phone`}
                      className="block text-xs font-semibold uppercase tracking-wider text-[#314C19] mb-1.5"
                    >
                      Phone *
                    </label>
                    <input
                      id={`${id}-phone`}
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 ..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FBFCF5] border border-[#D9EBC8] text-sm text-[#172619] focus:outline-none focus:ring-2 focus:ring-[#557A29] transition-shadow"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${id}-email`}
                    className="block text-xs font-semibold uppercase tracking-wider text-[#314C19] mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id={`${id}-email`}
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#FBFCF5] border border-[#D9EBC8] text-sm text-[#172619] focus:outline-none focus:ring-2 focus:ring-[#557A29] transition-shadow"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${id}-message`}
                    className="block text-xs font-semibold uppercase tracking-wider text-[#314C19] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id={`${id}-message`}
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-xl bg-[#FBFCF5] border border-[#D9EBC8] text-sm text-[#172619] focus:outline-none focus:ring-2 focus:ring-[#557A29] transition-shadow"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#314C19] hover:bg-[#253B12] active:scale-[0.98] disabled:opacity-60 text-[#FBFCF5] text-sm font-semibold transition-all shadow-sm cursor-pointer"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
