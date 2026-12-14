import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Home,
  Leaf,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { PageHeader } from '../components/PageHeader';
import { AnimatedHeading, Reveal } from '../components/MotionPrimitives';
import { ScrollMorphLayer } from '../components/ScrollMorphLayer';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { ReadyToTakeNextStepBanner } from '../components/ReadyToTakeNextStepBanner';
import { useScrollMorph } from '../hooks/useScrollMorph';

const CERTIFICATIONS = [
  {
    code: 'B.O.Th',
    title: 'Bachelor of Occupational Therapy',
    detail: 'Clinical Orthopaedic & Neurological Rehabilitation',
    certificateLabel: 'Dummy Certificate #01 — Degree Credential',
    image: '/images/cert-both.svg',
  },
  {
    code: 'D.Cup.T',
    title: 'Diploma in Cupping Therapy (Hijamah)',
    detail: 'Sterile Traditional & Therapeutic Cupping',
    certificateLabel: 'Dummy Certificate #02 — Diploma Credential',
    image: '/images/cert-dcupt.svg',
  },
  {
    code: 'IASTM & Myofascial Release',
    title: 'Soft Tissue Mobilization Practitioner',
    detail: 'Instrument-Assisted & Hands-On Fascial Care',
    certificateLabel: 'Dummy Certificate #03 — Practitioner Certificate',
    image: '/images/cert-iastm.svg',
  },
  {
    code: 'Kinesiology Taping',
    title: 'Clinical Therapeutic Taping Certification',
    detail: 'Dynamic Joint & Postural Movement Support',
    certificateLabel: 'Dummy Certificate #04 — Clinical Certification',
    image: '/images/cert-taping.svg',
  },
];

export const AboutPage: React.FC = () => {
  const {
    sourceRef: sectionOneCardRef,
    targetRef: sectionTwoCardRef,
    geometry: morph,
  } = useScrollMorph<HTMLDivElement, HTMLDivElement>();

  const showStaticSource = !morph.active || morph.progress === 0;
  const showStaticTarget = !morph.active || morph.progress >= 1;

  return (
    <div>
      <ScrollMorphLayer
        geometry={morph}
        sourceImage="/images/clinic-environment.png"
        targetImage="/images/dr-mubasshara-shaikh.jpg"
      />

      <PageHeader
        title="About Us"
        subtitle="Our journey, our purpose — dedicated to holistic healing and patient-centred rehabilitation."
        breadcrumb="About"
      />

      {/* Editorial Section 1: The Therapy Hub & Philosophy */}
      <section className="py-14 lg:py-20 bg-[#FBFCF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
                Welcome to {CLINIC_INFO.name}
              </span>
              <AnimatedHeading
                text="Personalised Care for Better Movement & Recovery"
                className="font-heading text-3xl sm:text-4xl font-bold text-[#172619]"
              />
              <p className="text-base text-[#59634F] leading-relaxed">
                The Therapy Hub is dedicated to providing holistic and personalised care through
                therapeutic techniques including Cupping Therapy (Hijamah), Instrument-Assisted
                Soft Tissue Mobilization (IASTM), Myofascial Release, Kinesiology Taping, and
                structured Orthopaedic &amp; Neurological Rehabilitation.
              </p>
              <p className="text-base text-[#59634F] leading-relaxed">
                Our focus is on helping each individual move with greater comfort, regain functional
                independence, and support long-term physical wellbeing.
              </p>

              {/* Our Philosophy Box */}
              <div className="mt-6 p-5 rounded-2xl bg-[#F2FAE9] border border-[#D9EBC8] flex items-start gap-4">
                <span className="w-11 h-11 rounded-full bg-[#314C19] text-[#FBFCF5] flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#172619]">
                    Our Philosophy
                  </h3>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#557A29] mt-0.5">
                    {CLINIC_INFO.tagline}
                  </p>
                  <p className="mt-2 text-sm text-[#59634F] leading-relaxed">
                    Every body heals differently. We combine careful clinical assessment with
                    thoughtful, evidence-informed rehabilitation and traditional holistic care.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Section 1 Image Card (Scroll-morph source) */}
            <div className="lg:col-span-6">
              <div
                ref={sectionOneCardRef}
                className="rounded-3xl overflow-hidden border border-[#D9EBC8] shadow-lg bg-white aspect-[4/3]"
                style={{ opacity: showStaticSource ? 1 : 0 }}
              >
                <img
                  src="/images/clinic-environment.png"
                  alt="Calm, hygienic holistic therapy and rehabilitation environment"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-[#59634F] text-right">
                Representative treatment space illustration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Section 2: About Dr. Mubasshara Shaikh (Clean & Simplified Layout) */}
      <section className="py-16 lg:py-20 bg-[#F2FAE9]/70 border-y border-[#D9EBC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Section 2 Image Card (Scroll-morph target Card B) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div
                ref={sectionTwoCardRef}
                className="rounded-3xl overflow-hidden border border-[#D9EBC8] shadow-lg bg-white p-2.5 aspect-[4/5] max-w-sm mx-auto"
                style={{ opacity: showStaticTarget ? 1 : 0 }}
              >
                <img
                  src="/images/dr-mubasshara-shaikh.jpg"
                  alt="Dr. Mubasshara Shaikh (B.O.Th, D.Cup.T)"
                  className="w-full h-full object-cover object-top rounded-2xl"
                />
              </div>
            </div>

            <Reveal direction="right" className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
                  Lead Therapist &amp; Founder
                </span>
                <AnimatedHeading
                  text={CLINIC_INFO.therapistName}
                  className="font-heading text-3xl sm:text-4xl font-bold text-[#172619] mt-1.5"
                />
                <p className="mt-1.5 text-sm font-semibold text-[#314C19]">
                  {CLINIC_INFO.qualifications}
                </p>
              </div>

              <p className="text-base text-[#59634F] leading-relaxed">
                {CLINIC_INFO.therapistName} leads care at The Therapy Hub with a calm, patient-first
                approach—combining occupational therapy and structured rehabilitation with
                time-tested therapeutic cupping.
              </p>

              {/* Simple Certifications Grid with Dummy Certificate Images */}
              <div className="pt-1">
                <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#314C19] mb-3">
                  Certifications
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.code}
                      className="rounded-xl bg-[#FBFCF5] border border-[#D9EBC8] p-2.5 shadow-2xs hover:shadow-sm transition-shadow"
                    >
                      <div className="rounded-lg overflow-hidden border border-[#D9EBC8]/70 bg-white aspect-[20/13]">
                        <img
                          src={cert.image}
                          alt={`${cert.code} — ${cert.title}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs font-bold text-[#314C19] mt-2 leading-tight">
                        {cert.code}
                      </p>
                      <p className="text-[11px] text-[#59634F] mt-0.5 leading-snug">
                        {cert.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex items-start gap-2.5 text-sm text-[#172619]">
                  <CheckCircle2 className="w-4 h-4 text-[#557A29] shrink-0 mt-0.5" />
                  <span>One-on-one evaluation tailored to your condition and comfort level.</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-[#172619]">
                  <Home className="w-4 h-4 text-[#557A29] shrink-0 mt-0.5" />
                  <span>In-clinic consultation and home-visit availability, subject to confirmation.</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#314C19] hover:bg-[#253B12] active:scale-[0.98] text-[#FBFCF5] text-sm font-semibold transition-all shadow-sm"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Why Choose Us (Imported from Homepage, light green section shade) */}
      <WhyChooseUsSection className="bg-[#F2FAE9]/70 border-b border-[#D9EBC8]/70" />

      {/* Section 4: Ready to Take the Next Step? (Just above Footer) */}
      <ReadyToTakeNextStepBanner />
    </div>
  );
};
