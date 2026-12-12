import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Leaf,
  Phone,
  X,
  ZoomIn,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import {
  TREATMENT_SECTIONS,
  type SubTreatment,
  type TreatmentSectionData,
} from '../data/treatmentsData';
import { PageHeader } from '../components/PageHeader';
import { AnimatedHeading, Reveal } from '../components/MotionPrimitives';
import { LeafCorner } from '../components/BotanicalDecor';
import { usePrefersReducedMotion } from '../hooks/useInViewOnce';

interface TreatmentSectionBlockProps {
  section: TreatmentSectionData;
  index: number;
  onSelectSubTreatment: (sub: SubTreatment) => void;
}

const TreatmentSectionBlock: React.FC<TreatmentSectionBlockProps> = ({
  section,
  index,
  onSelectSubTreatment,
}) => {
  const isImageLeft = index % 2 === 0;
  const isMintBg = index % 2 === 1;
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState<boolean>(reducedMotion || index === 0);

  useEffect(() => {
    if (reducedMotion) {
      setInView(true);
      return;
    }

    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.08, rootMargin: '-40px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const visible = reducedMotion || inView;

  return (
    <section
      ref={sectionRef}
      id={section.id}
      className={`relative overflow-hidden scroll-mt-20 py-10 lg:py-12 lg:min-h-[calc(100vh-5rem)] flex items-center w-full ${
        isMintBg
          ? 'bg-[#F2FAE9]/70 border-y border-[#D9EBC8]/80'
          : 'bg-[#FBFCF5]'
      }`}
    >
      <LeafCorner
        position={isImageLeft ? 'top-right' : 'bottom-left'}
        className="opacity-20"
      />

      <div
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={
          reducedMotion
            ? undefined
            : {
                opacity: visible ? 1 : 0,
                transform: visible
                  ? 'translate3d(0, 0, 0) scale(1)'
                  : 'translate3d(0, 28px, 0) scale(0.97)',
                transitionProperty: 'opacity, transform',
                transitionDuration: visible ? '650ms' : '420ms',
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pointerEvents: visible ? 'auto' : 'none',
              }
        }
      >
        {/* Two-Column Hero for Each Treatment Category */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Main Image Card */}
          <div
            className={`lg:col-span-5 ${isImageLeft ? 'lg:order-1' : 'lg:order-2'}`}
            style={
              reducedMotion
                ? undefined
                : {
                    opacity: visible ? 1 : 0,
                    transform: visible
                      ? 'translate3d(0, 0, 0) scale(1)'
                      : isImageLeft
                        ? 'translate3d(-24px, 0, 0) scale(0.96)'
                        : 'translate3d(24px, 0, 0) scale(0.96)',
                    transitionProperty: 'opacity, transform',
                    transitionDuration: visible ? '680ms' : '380ms',
                    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    transitionDelay: visible ? '80ms' : '0ms',
                  }
            }
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#D9EBC8] shadow-md bg-white aspect-[16/10] max-h-[310px] w-full group">
              <img
                src={section.mainImage}
                alt={section.mainImageAlt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBFCF5]/95 backdrop-blur-sm border border-[#D9EBC8] text-[11px] font-semibold text-[#314C19] shadow-sm">
                <Leaf className="w-3 h-3 text-[#557A29]" />
                <span>{section.floatingLabel}</span>
              </span>
            </div>
          </div>

          {/* Text & CTAs */}
          <div
            className={`lg:col-span-7 space-y-3 ${
              isImageLeft ? 'lg:order-2' : 'lg:order-1'
            }`}
            style={
              reducedMotion
                ? undefined
                : {
                    opacity: visible ? 1 : 0,
                    transform: visible
                      ? 'translate3d(0, 0, 0)'
                      : isImageLeft
                        ? 'translate3d(24px, 0, 0)'
                        : 'translate3d(-24px, 0, 0)',
                    transitionProperty: 'opacity, transform',
                    transitionDuration: visible ? '680ms' : '380ms',
                    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    transitionDelay: visible ? '140ms' : '0ms',
                  }
            }
          >
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#172619] leading-tight">
              {section.title}
            </h2>

            <p className="text-sm sm:text-base text-[#59634F] leading-relaxed">
              {section.description}
            </p>

            {/* Sub-treatment quick pills */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {section.subTreatments.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onSelectSubTreatment(sub)}
                  className="px-2.5 py-1 rounded-full bg-[#E6F2D8] hover:bg-[#D9EBC8] text-[#314C19] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {sub.name}
                </button>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to={`/book-appointment?service=${encodeURIComponent(section.title)}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#314C19] hover:bg-[#253B12] active:scale-[0.98] text-[#FBFCF5] text-xs sm:text-sm font-semibold transition-all shadow-sm"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to={`/treatments/${section.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FBFCF5] hover:bg-[#E6F2D8] text-[#314C19] border border-[#D9EBC8] text-xs sm:text-sm font-semibold transition-all"
              >
                <span>{section.knowMoreLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Sub-Treatment Cards */}
        {section.subTreatments.length > 1 && (
          <div className="mt-8 flex flex-wrap justify-center gap-5">
            {section.subTreatments.map((sub, subIdx) => (
              <div
                key={sub.id}
                className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] flex"
                style={
                  reducedMotion
                    ? undefined
                    : {
                        opacity: visible ? 1 : 0,
                        transform: visible
                          ? 'translate3d(0, 0, 0) scale(1)'
                          : 'translate3d(0, 22px, 0) scale(0.95)',
                        transitionProperty: 'opacity, transform',
                        transitionDuration: visible ? '560ms' : '320ms',
                        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: visible ? `${200 + subIdx * 100}ms` : '0ms',
                      }
                }
              >
                <button
                  type="button"
                  onClick={() => onSelectSubTreatment(sub)}
                  className="group relative w-full h-full text-left card-botanical overflow-hidden flex flex-col justify-between hover:border-[#557A29]/60 hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#314C19]"
                >
                  <div>
                    <div className="relative h-32 overflow-hidden bg-[#F2FAE9]">
                      <img
                        src={sub.image}
                        alt={sub.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                      />
                      <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#FBFCF5]/90 text-[#314C19] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="p-3.5">
                      <h3 className="font-heading text-lg font-bold text-[#172619] group-hover:text-[#314C19] transition-colors leading-snug">
                        {sub.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#59634F] leading-snug line-clamp-2">
                        {sub.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-3.5 pb-3.5 pt-1 flex items-center justify-between text-xs font-semibold text-[#314C19]">
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const TreatmentsPage: React.FC = () => {
  const [selectedSub, setSelectedSub] = useState<SubTreatment | null>(null);

  useEffect(() => {
    if (!selectedSub) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSub(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSub]);

  return (
    <div>
      {/* Page Hero */}
      <PageHeader
        title="Treatments & Services"
        subtitle="Personalised care for better movement, recovery, and holistic wellbeing."
        breadcrumb="Treatments"
      />

      {/* Five Treatment Sections (Smooth appear on scroll, fade out completely when leaving) */}
      {TREATMENT_SECTIONS.map((section, idx) => (
        <TreatmentSectionBlock
          key={section.id}
          section={section}
          index={idx}
          onSelectSubTreatment={(sub) => setSelectedSub(sub)}
        />
      ))}

      {/* Section 6 — Final Appointment CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#314C19] via-[#3D5E20] to-[#314C19] text-[#FBFCF5] py-14 lg:py-16">
        <LeafCorner position="top-left" light className="opacity-20" />
        <LeafCorner position="bottom-right" light className="opacity-20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <Reveal direction="left" className="text-center lg:text-left max-w-2xl">
            <AnimatedHeading
              text="Not Sure Which Treatment Is Right for You?"
              className="font-heading text-3xl sm:text-4xl font-bold text-white"
            />
            <p className="mt-2.5 text-base text-[#D9EBC8]">
              Contact The Therapy Hub to discuss your rehabilitation and treatment needs.
            </p>
          </Reveal>

          <Reveal
            direction="right"
            delayMs={120}
            className="flex flex-wrap items-center justify-center gap-3.5 shrink-0"
          >
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FBFCF5] hover:bg-[#E6F2D8] active:scale-[0.98] text-[#314C19] text-sm font-semibold shadow-md transition-all"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-transparent hover:bg-[#FBFCF5]/10 text-[#FBFCF5] border border-[#D9EBC8]/60 text-sm font-semibold transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Sub-Treatment Detail Modal / Lightbox */}
      {selectedSub && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedSub.name}
          className="tth-backdrop-enter fixed inset-0 z-50 bg-[#172619]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedSub(null)}
        >
          <div
            className="tth-modal-enter relative max-w-2xl w-full bg-[#FBFCF5] rounded-3xl overflow-hidden shadow-2xl border border-[#D9EBC8]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSub(null)}
              aria-label="Close treatment details"
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-[#314C19]/90 hover:bg-[#314C19] text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] bg-[#172619] overflow-hidden">
              <img
                src={selectedSub.image}
                alt={selectedSub.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
                {selectedSub.categoryTitle}
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#172619]">
                {selectedSub.name}
              </h3>
              <p className="text-sm sm:text-base text-[#59634F] leading-relaxed">
                {selectedSub.detailedDesc}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to={`/book-appointment?service=${encodeURIComponent(selectedSub.name)}`}
                  onClick={() => setSelectedSub(null)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#314C19] hover:bg-[#253B12] text-[#FBFCF5] text-sm font-semibold transition-all shadow-sm"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedSub(null)}
                  className="px-5 py-3 rounded-full bg-[#F2FAE9] hover:bg-[#E6F2D8] text-[#314C19] border border-[#D9EBC8] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
