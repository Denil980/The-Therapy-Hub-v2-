import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { PageHeader } from '../components/PageHeader';

export const PrivacyPolicyPage: React.FC = () => (
  <div>
    <PageHeader
      title="Privacy Policy"
      subtitle="How we handle appointment inquiries and patient information."
      breadcrumb="Privacy Policy"
    />
    <section className="py-14 bg-[#FBFCF5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#59634F] leading-relaxed">
        <div className="card-botanical p-6 sm:p-8 space-y-4">
          <h2 className="font-heading text-2xl font-bold text-[#172619]">
            Information You Share
          </h2>
          <p>
            When you contact {CLINIC_INFO.name} by phone, email, or through our appointment
            inquiry form, the details you provide (such as your name, phone number, email address,
            and service inquiry) are used solely to respond to your request and coordinate
            consultations.
          </p>
          <h2 className="font-heading text-2xl font-bold text-[#172619] pt-2">
            Confidentiality
          </h2>
          <p>
            Patient health and consultation details are treated with strict clinical
            confidentiality. For questions about your information, please contact{' '}
            <a href={CLINIC_INFO.emailHref} className="text-[#314C19] underline">
              {CLINIC_INFO.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  </div>
);

export const TermsPage: React.FC = () => (
  <div>
    <PageHeader
      title="Terms & Conditions"
      subtitle="General information regarding consultations and website use."
      breadcrumb="Terms & Conditions"
    />
    <section className="py-14 bg-[#FBFCF5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#59634F] leading-relaxed">
        <div className="card-botanical p-6 sm:p-8 space-y-4">
          <h2 className="font-heading text-2xl font-bold text-[#172619]">
            Healthcare Information
          </h2>
          <p>
            Information on this website is provided for general educational and appointment
            coordination purposes. All treatments and rehabilitation programmes at{' '}
            {CLINIC_INFO.name} are determined following an individual clinical consultation with{' '}
            {CLINIC_INFO.therapistName} ({CLINIC_INFO.qualifications}).
          </p>
          <h2 className="font-heading text-2xl font-bold text-[#172619] pt-2">
            Appointments &amp; Home Visits
          </h2>
          <p>
            All clinic appointments and home visits are subject to prior confirmation and
            scheduling availability.
          </p>
        </div>
      </div>
    </section>
  </div>
);
