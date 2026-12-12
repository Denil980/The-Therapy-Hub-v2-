import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CalendarCheck, Clock, Home, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { PageHeader } from '../components/PageHeader';
import { BookingForm } from '../components/BookingForm';
import { Reveal } from '../components/MotionPrimitives';

export const BookAppointmentPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <div>
      <PageHeader
        title="Book Appointment"
        subtitle="Select your preferred treatment, date, and clinic session slot for personalised holistic care."
        breadcrumb="Book Appointment"
      />

      <section className="py-12 lg:py-16 bg-gradient-to-b from-[#FBFCF5] to-[#F2FAE9]/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#314C19] hover:text-[#557A29] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Card */}
            <Reveal direction="left" className="lg:col-span-4 space-y-5">
              <div className="card-botanical p-6 bg-[#FBFCF5] space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-[#F2FAE9] border border-[#CFE0BC] text-[#557A29] flex items-center justify-center">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-[#172619]">
                  Session Timings
                </h2>
                <div className="space-y-3 text-sm text-[#59634F]">
                  <div className="p-3 rounded-xl bg-[#F2FAE9] border border-[#D9EBC8]">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#557A29] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Morning Slot</span>
                    </p>
                    <p className="font-semibold text-[#172619] mt-0.5">
                      9:00 AM – 2:00 PM
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F2FAE9] border border-[#D9EBC8]">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#557A29] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Evening Slot</span>
                    </p>
                    <p className="font-semibold text-[#172619] mt-0.5">
                      4:00 PM – 9:00 PM
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#F2FAE9] space-y-2.5 text-xs sm:text-sm text-[#59634F]">
                  <p className="flex items-start gap-2">
                    <Home className="w-4 h-4 text-[#557A29] shrink-0 mt-0.5" />
                    <span>{CLINIC_INFO.homeVisitNote}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#557A29] shrink-0" />
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="font-semibold text-[#314C19] hover:underline"
                    >
                      {CLINIC_INFO.phone}
                    </a>
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right Form Card */}
            <Reveal direction="right" delayMs={100} className="lg:col-span-8">
              <div className="rounded-3xl bg-gradient-to-b from-[#FBFCF5] to-[#F2FAE9]/50 border border-[#CFE0BC] shadow-lg p-6 sm:p-8 lg:p-10">
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#172619] mb-2">
                  Schedule Your Visit
                </h2>
                <p className="text-sm text-[#59634F] mb-6">
                  Choose your treatment, preferred calendar date, and session slot below.
                </p>
                <BookingForm idPrefix="page-booking" initialService={initialService} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
