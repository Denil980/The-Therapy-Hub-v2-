import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../components/ContactSection';
import { ReadyToTakeNextStepBanner } from '../components/ReadyToTakeNextStepBanner';

export const ContactPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out to schedule an appointment or ask about our services."
        breadcrumb="Contact"
      />
      <ContactSection id="contact-page" />
      <ReadyToTakeNextStepBanner />
    </div>
  );
};
