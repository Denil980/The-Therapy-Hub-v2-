import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Image as ImageIcon,
  Leaf,
  Phone,
  Play,
  Video,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { TREATMENT_SECTIONS } from '../data/treatmentsData';
import { PageHeader } from '../components/PageHeader';
import { AnimatedHeading, Reveal } from '../components/MotionPrimitives';
import { LeafCorner } from '../components/BotanicalDecor';

export const TreatmentDetailPage: React.FC = () => {
  const { treatmentId } = useParams<{ treatmentId: string }>();
  const section = TREATMENT_SECTIONS.find((item) => item.id === treatmentId);

  if (!section) {
    return <Navigate to="/treatments" replace />;
  }

  const otherSections = TREATMENT_SECTIONS.filter((item) => item.id !== section.id);

  return (
    <div>
      <PageHeader
        title={section.title}
        subtitle={section.description}
        breadcrumb={section.navLabel}
        parentBreadcrumb={{ label: 'Treatments', to: '/treatments' }}
      />

      {/* Main Treatment Overview & Video/Image Showcase */}
      <section className="py-12 lg:py-16 bg-[#FBFCF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#314C19] hover:text-[#557A29] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Treatments</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Main Image + Caption */}
            <Reveal direction="left" className="lg:col-span-6 space-y-3">
              <div className="relative rounded-3xl overflow-hidden border border-[#D9EBC8] shadow-lg bg-white aspect-[4/3]">
                <img
                  src={section.mainImage}
                  alt={section.mainImageAlt}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FBFCF5]/95 backdrop-blur-sm border border-[#D9EBC8] text-xs font-semibold text-[#314C19] shadow-sm">
                  <Leaf className="w-3.5 h-3.5 text-[#557A29]" />
                  <span>{section.floatingLabel}</span>
                </span>
              </div>
              <p className="flex items-start gap-2 text-xs sm:text-sm text-[#59634F] px-1">
                <ImageIcon className="w-4 h-4 text-[#557A29] shrink-0 mt-0.5" />
                <span>
                  <strong>Image Caption:</strong> This is about {section.title} —{' '}
                  {section.mainImageAlt}.
                </span>
              </p>
            </Reveal>

            {/* Right: Overview & Category Video Placeholder */}
            <Reveal direction="right" delayMs={100} className="lg:col-span-6 space-y-6">
              <div className="card-botanical p-6 sm:p-7 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
                  Treatment Overview
                </span>
                <AnimatedHeading
                  as="h2"
                  text={`About ${section.title}`}
                  className="font-heading text-2xl sm:text-3xl font-bold text-[#172619]"
                />
                <p className="text-sm sm:text-base text-[#59634F] leading-relaxed">
                  {section.description}
                </p>

                <div className="pt-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#314C19] mb-2.5">
                    Included Treatments ({section.subTreatments.length}):
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {section.subTreatments.map((sub) => (
                      <li
                        key={sub.id}
                        className="flex items-center gap-2 text-sm text-[#172619]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#557A29] shrink-0" />
                        <span>{sub.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to={`/book-appointment?service=${encodeURIComponent(section.title)}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#314C19] hover:bg-[#253B12] text-[#FBFCF5] text-sm font-semibold transition-all shadow-sm"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Book Appointment</span>
                  </Link>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F2FAE9] hover:bg-[#E6F2D8] text-[#314C19] border border-[#D9EBC8] text-sm font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>

              {/* Category Overview Video Placeholder */}
              <div className="card-botanical p-4 sm:p-5 space-y-3">
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#314C19] via-[#3F6022] to-[#263C13] aspect-video flex flex-col items-center justify-center text-center p-6 border border-[#D9EBC8]">
                  <div className="w-14 h-14 rounded-full bg-[#FBFCF5]/15 border border-[#D9EBC8]/40 flex items-center justify-center text-[#FBFCF5] mb-3">
                    <Play className="w-6 h-6 ml-0.5" />
                  </div>
                  <p className="font-heading text-xl sm:text-2xl font-bold text-white">
                    {section.navLabel} — Video Placeholder
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#D9EBC8] max-w-md">
                    Clinic walkthrough video slot ready for verified treatment footage.
                  </p>
                </div>
                <p className="flex items-start gap-2 text-xs sm:text-sm text-[#59634F]">
                  <Video className="w-4 h-4 text-[#557A29] shrink-0 mt-0.5" />
                  <span>
                    <strong>Video Caption:</strong> This video is about {section.title} —
                    explaining how the consultation, assessment, and therapy session are carried
                    out safely.
                  </span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Detailed Breakdown of Every Sub-Treatment (Images + Video Placeholders + Captions) */}
      <section className="py-14 lg:py-18 bg-[#F2FAE9]/70 border-y border-[#D9EBC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
              Detailed Guide
            </span>
            <AnimatedHeading
              text={`All ${section.navLabel} Treatments`}
              className="font-heading text-3xl sm:text-4xl font-bold text-[#172619] mt-1"
            />
            <p className="mt-2 text-sm sm:text-base text-[#59634F]">
              Explore each treatment option below with dedicated images, video placeholders, and
              detailed descriptions.
            </p>
          </div>

          <div className="space-y-10">
            {section.subTreatments.map((sub, idx) => (
              <Reveal key={sub.id} direction="up" delayMs={idx * 80}>
                <article className="card-botanical p-6 sm:p-8 lg:p-10 space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F2FAE9] pb-4">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
                        0{idx + 1} &bull; {section.navLabel}
                      </span>
                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#172619] mt-0.5">
                        {sub.name}
                      </h3>
                    </div>
                    <Link
                      to={`/book-appointment?service=${encodeURIComponent(sub.name)}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#314C19] hover:bg-[#253B12] text-[#FBFCF5] text-xs sm:text-sm font-semibold transition-all self-start md:self-auto shrink-0"
                    >
                      <span>Book {sub.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <p className="text-sm sm:text-base text-[#59634F] leading-relaxed">
                    {sub.detailedDesc}
                  </p>

                  {/* Side-by-side Image + Video Placeholder with Captions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-1">
                    {/* Image Card + Caption */}
                    <div className="space-y-2.5">
                      <div className="rounded-2xl overflow-hidden border border-[#D9EBC8] bg-[#FBFCF5] aspect-video">
                        <img
                          src={sub.image}
                          alt={sub.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="flex items-start gap-2 text-xs sm:text-sm text-[#59634F]">
                        <ImageIcon className="w-4 h-4 text-[#557A29] shrink-0 mt-0.5" />
                        <span>
                          <strong>Image:</strong> This is about {sub.name} — {sub.shortDesc}
                        </span>
                      </p>
                    </div>

                    {/* Video Placeholder Card + Caption */}
                    <div className="space-y-2.5">
                      <div className="rounded-2xl overflow-hidden border border-[#D9EBC8] bg-gradient-to-br from-[#2E4817] via-[#3D5E20] to-[#233711] aspect-video flex flex-col items-center justify-center text-center p-5">
                        <div className="w-12 h-12 rounded-full bg-[#FBFCF5]/15 border border-[#D9EBC8]/40 flex items-center justify-center text-[#FBFCF5] mb-2.5">
                          <Play className="w-5 h-5 ml-0.5" />
                        </div>
                        <p className="font-heading text-lg sm:text-xl font-bold text-white">
                          {sub.name} — Video Placeholder
                        </p>
                        <p className="mt-1 text-xs text-[#D9EBC8] max-w-xs">
                          Dedicated treatment video slot ready for clinic footage.
                        </p>
                      </div>
                      <p className="flex items-start gap-2 text-xs sm:text-sm text-[#59634F]">
                        <Video className="w-4 h-4 text-[#557A29] shrink-0 mt-0.5" />
                        <span>
                          <strong>Video:</strong> This is about {sub.name} — demonstrating the
                          session setup, patient comfort, and guided care approach.
                        </span>
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Other Treatments */}
      <section className="py-12 lg:py-14 bg-[#FBFCF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#172619] text-center mb-6">
            Explore Other Treatment Categories
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {otherSections.map((other) => (
              <Link
                key={other.id}
                to={`/treatments/${other.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F2FAE9] hover:bg-[#314C19] text-[#314C19] hover:text-[#FBFCF5] border border-[#D9EBC8] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>{other.navLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#314C19] via-[#3D5E20] to-[#314C19] text-[#FBFCF5] py-12 lg:py-14">
        <LeafCorner position="bottom-right" light className="opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              Ready to Schedule Your {section.navLabel} Session?
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#D9EBC8]">
              Contact The Therapy Hub to discuss your assessment and personalised care plan.
            </p>
          </div>
          <Link
            to={`/book-appointment?service=${encodeURIComponent(section.title)}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FBFCF5] hover:bg-[#E6F2D8] text-[#314C19] text-sm font-semibold shadow-md transition-all shrink-0"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
