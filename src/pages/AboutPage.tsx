import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Home,
  Leaf,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { PageHeader } from '../components/PageHeader';
import { AnimatedHeading, Reveal } from '../components/MotionPrimitives';
import { ScrollMorphLayer } from '../components/ScrollMorphLayer';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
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

      {/* Editorial Section 2: About Dr. Mubasshara Shaikh (Upgraded UI & Content) */}
      <section className="py-16 lg:py-22 bg-[#F2FAE9]/75 border-y border-[#D9EBC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Section 2 Image Card (Scroll-morph target Card B) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative max-w-sm mx-auto">
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -inset-2 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-[#314C19]/20 bg-[#E6F2D8]/60"
                />
                <div
                  ref={sectionTwoCardRef}
                  className="relative rounded-3xl overflow-hidden border-2 border-[#D9EBC8] shadow-xl bg-white p-3 aspect-[4/5]"
                  style={{ opacity: showStaticTarget ? 1 : 0 }}
                >
                  <img
                    src="/images/dr-mubasshara-shaikh.jpg"
                    alt="Dr. Mubasshara Shaikh (B.O.Th, D.Cup.T)"
                    className="w-full h-full object-cover object-top rounded-2xl"
                  />
                  <div className="pointer-events-none absolute inset-x-3 bottom-3 rounded-b-2xl bg-gradient-to-t from-[#172619]/85 via-[#172619]/40 to-transparent p-4 pt-10">
                    <p className="font-heading text-lg font-bold text-white">
                      {CLINIC_INFO.therapistName}
                    </p>
                    <p className="text-xs font-medium text-[#D9EBC8]">
                      {CLINIC_INFO.qualifications}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Reveal direction="right" className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F2D8] border border-[#D9EBC8] text-[11px] font-bold uppercase tracking-[0.16em] text-[#314C19]">
                  Lead Therapist &amp; Founder
                </span>
                <AnimatedHeading
                  text={CLINIC_INFO.therapistName}
                  className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#172619] mt-3"
                />
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#314C19] text-[#FBFCF5] text-xs font-semibold tracking-wider shadow-xs">
                    <ShieldCheck className="w-4 h-4 text-[#D9EBC8]" />
                    <span>Qualifications: {CLINIC_INFO.qualifications}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FBFCF5] border border-[#D9EBC8] text-[#314C19] text-xs font-semibold">
                    <Leaf className="w-3.5 h-3.5 text-[#557A29]" />
                    <span>Holistic &amp; Clinical Care</span>
                  </span>
                </div>
              </div>

              <div className="space-y-3.5 text-base text-[#59634F] leading-relaxed bg-[#FBFCF5]/80 rounded-2xl border border-[#D9EBC8] p-5 shadow-2xs">
                <p>
                  {CLINIC_INFO.therapistName} ({CLINIC_INFO.qualifications}) leads care at The
                  Therapy Hub with a calm, patient-first philosophy—uniting evidence-based
                  occupational therapy and structured rehabilitation with time-tested therapeutic
                  cupping.
                </p>
                <p>
                  Every treatment plan begins with listening closely to your symptoms, daily
                  movement challenges, and recovery goals, ensuring you feel heard, safe, and
                  confident at every stage of healing.
                </p>
              </div>

              {/* Certifications Grid (Dummy Certificate Images without icons) */}
              <div>
                <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#314C19] mb-3.5">
                  Certifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.code}
                      className="rounded-2xl bg-[#FBFCF5] border border-[#D9EBC8] border-l-4 border-l-[#314C19] p-3.5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-3"
                    >
                      <div className="rounded-xl overflow-hidden border border-[#D9EBC8]/80 bg-white aspect-[20/13]">
                        <img
                          src={cert.image}
                          alt={`${cert.code} — ${cert.title}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F2FAE9] border border-[#D9EBC8] text-[10px] font-semibold text-[#557A29] mb-1.5">
                          {cert.certificateLabel}
                        </span>
                        <p className="text-xs font-bold text-[#314C19] tracking-wide">
                          {cert.code}
                        </p>
                        <p className="text-xs font-semibold text-[#172619] mt-0.5 leading-snug">
                          {cert.title}
                        </p>
                        <p className="text-[11px] text-[#59634F] mt-1 leading-snug">
                          {cert.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#FBFCF5] border border-[#D9EBC8] p-4 sm:p-5 space-y-2.5">
                <div className="flex items-start gap-3 text-sm text-[#172619]">
                  <CheckCircle2 className="w-5 h-5 text-[#557A29] shrink-0 mt-0.5" />
                  <span>
                    One-on-one evaluation before every treatment plan to understand your specific
                    condition, posture, and comfort level.
                  </span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#172619]">
                  <Home className="w-5 h-5 text-[#557A29] shrink-0 mt-0.5" />
                  <span>
                    In-clinic consultation and home-visit availability, subject to prior
                    confirmation.
                  </span>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#314C19] hover:bg-[#253B12] active:scale-[0.98] text-[#FBFCF5] text-sm font-semibold transition-all shadow-sm"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FBFCF5] hover:bg-[#E6F2D8] text-[#314C19] border border-[#D9EBC8] text-sm font-semibold transition-colors"
                >
                  <span>Explore Treatments</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Why Choose Us (Imported from Homepage, light green section shade) */}
      <WhyChooseUsSection className="bg-[#F2FAE9]/70 border-b border-[#D9EBC8]/70" />
    </div>
  );
};
