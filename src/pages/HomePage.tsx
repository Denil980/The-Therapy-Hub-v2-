import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  HeartHandshake,
  Phone,
  Play,
  Quote,
  ShieldCheck,
  Stethoscope,
  Video,
} from 'lucide-react';
import { CLINIC_INFO, GALLERY_ITEMS } from '../data/clinicData';
import { BLOG_POSTS } from '../data/blogData';
import { TREATMENT_SECTIONS } from '../data/treatmentsData';
import { LeafCorner } from '../components/BotanicalDecor';
import {
  AnimatedCounter,
  AnimatedHeading,
  Reveal,
  TypingText,
} from '../components/MotionPrimitives';
import { AutoScrollGallery } from '../components/AutoScrollGallery';
import { BlogAutoShowcase } from '../components/BlogAutoShowcase';
import { ContactSection } from '../components/ContactSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { ReadyToTakeNextStepBanner } from '../components/ReadyToTakeNextStepBanner';
import { useInViewReplay } from '../hooks/useInViewOnce';

const HERO_STATS = [
  { target: 20, suffix: '+', label: 'Years of Experience' },
  { target: 500, suffix: '+', label: 'Patients Treated' },
  { target: 98, suffix: '%', label: 'Satisfied Patients' },
  { target: 100, suffix: '+', label: 'Rehabilitation & Cupping Programs' },
];

const STEPS = [
  {
    number: '01',
    icon: CalendarCheck,
    title: 'Book Your Appointment',
    description:
      'Choose your preferred treatment, calendar date, and morning or evening clinic slot in just a few clicks.',
  },
  {
    number: '02',
    icon: Stethoscope,
    title: 'Consultation & Assessment',
    description:
      'Meet Dr. Mubasshara Shaikh for a thorough one-on-one evaluation of your movement, symptoms, and health history.',
  },
  {
    number: '03',
    icon: HeartHandshake,
    title: 'Personalised Treatment',
    description:
      'Begin a tailored cupping, manual therapy, or rehabilitation programme paced safely around your recovery goals.',
  },
];

export const VIDEO_TESTIMONIALS = [
  {
    id: 'video-1',
    title: 'Cupping Therapy & Back Relief',
    category: 'Cupping Therapy (Hijamah)',
    duration: '1:24',
    poster: '/images/hero-cupping.png',
    caption: 'Sample patient video testimonial placeholder — Cupping & muscular recovery experience.',
  },
  {
    id: 'video-2',
    title: 'Post-Fracture Knee Recovery',
    category: 'Orthopaedic Rehabilitation',
    duration: '1:48',
    poster: '/images/knee-physio.jpg',
    caption: 'Sample patient video testimonial placeholder — Orthopaedic rehabilitation journey.',
  },
  {
    id: 'video-3',
    title: 'Neurological Mobility Progress',
    category: 'Neurological Rehabilitation',
    duration: '2:05',
    poster: '/images/neuro-stroke-rehab.jpg',
    caption: 'Sample patient video testimonial placeholder — Guided neurological care experience.',
  },
  {
    id: 'video-4',
    title: 'Kinesiology Taping & Daily Comfort',
    category: 'IASTM & Taping',
    duration: '1:15',
    poster: '/images/kinesiology-taping.png',
    caption: 'Sample patient video testimonial placeholder — Soft tissue & taping support.',
  },
];

const TEXT_TESTIMONIALS = [
  {
    id: 'text-t1',
    quote:
      'Sample placeholder — Approved patient feedback on Cupping Therapy (Hijamah) and recovery will appear here.',
    label: 'Sample Placeholder (Cupping Therapy)',
  },
  {
    id: 'text-t2',
    quote:
      'Sample placeholder — Approved patient feedback on Orthopaedic Rehabilitation and mobility will appear here.',
    label: 'Sample Placeholder (Orthopaedic Care)',
  },
  {
    id: 'text-t3',
    quote:
      'Sample placeholder — Approved patient feedback on Neurological & Holistic Care will appear here.',
    label: 'Sample Placeholder (Neurological Care)',
  },
];

const KneeJointIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Outer bent knee contour */}
    <path
      d="M32 10C22 12 14 16 11 23C9 28 12 35 16 42"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.45"
    />
    <path
      d="M35 20C28 21 23 23 22 27C21 31 23 36 25 41"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.35"
    />
    {/* Femur (upper bone) */}
    <path
      d="M34 14.5L21 19.5C19.2 19.2 17.5 20.5 17.8 22.3C18.1 24 19.8 24.8 21.5 24.2L35.2 18.8C36.4 18.3 36.9 16.9 36.4 15.7C35.9 14.6 34.9 14.1 34 14.5Z"
      fill="currentColor"
    />
    {/* Patella (kneecap) */}
    <ellipse cx="15.8" cy="24.2" rx="2.2" ry="3.1" transform="rotate(-18 15.8 24.2)" fill="currentColor" />
    {/* Tibia (lower bone) */}
    <path
      d="M17.5 27.2C16.8 28.8 18 30.2 19.2 30.6L21.8 40.5C22.1 41.7 23.3 42.3 24.4 41.9C25.5 41.5 26 40.3 25.7 39.2L23.2 29.3C24 27.9 23.2 26.2 21.5 25.8C19.8 25.4 18.1 25.9 17.5 27.2Z"
      fill="currentColor"
    />
  </svg>
);

const HeadBrainIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Head & neck profile */}
    <path
      d="M21 40V35.5C15.5 35.5 13.5 33.8 13.5 31.2C13.5 30.2 13.8 29.5 13.2 28.8C12.7 28.2 13.4 27.4 13.8 26.8C13.2 26.2 12.2 25.4 11.4 24.5C10.9 23.9 11.1 23.1 11.7 22.3L14.2 18.8C14.3 13 18.7 8.5 25.2 8.5C32.2 8.5 36.8 13.4 36.8 20.2C36.8 25.5 34.4 29.4 31.8 31.8V40"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Brain outline & folds */}
    <path
      d="M21.5 23.5C18.8 23.5 16.8 21.6 16.8 19.2C16.8 17.7 17.6 16.4 18.8 15.7C19.3 13.6 21.2 12.2 23.5 12.2C25 12.2 26.3 12.8 27.2 13.7C29.8 13.9 32 16 32 18.8C32 20.8 30.8 22.5 29.2 23.3C28.2 23.8 26.8 23.7 25.6 23.2"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20.5 19.2C21.5 17.5 24 17 25.8 18.2C27.2 19.1 27.3 21.2 25.8 22.2C24.5 23 22.8 23.2 21.5 23.5"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    {/* Cerebellum & brainstem */}
    <path
      d="M25.2 23.4C25.5 25.5 27.6 26.6 29.4 25.8C30.3 25.4 30.8 24.4 30.7 23.3"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M24 23.6L26.5 29.5"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

export const HomePage: React.FC = () => {
  const previewGallery = GALLERY_ITEMS.slice(0, 4);
  const featuredTreatments = TREATMENT_SECTIONS.slice(0, 4);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const {
    ref: timelineRef,
    inView: timelineEntered,
    reducedMotion: timelineReduced,
  } = useInViewReplay<HTMLDivElement>({ threshold: 0.16 });

  const {
    ref: treatmentsRef,
    inView: treatmentsInView,
    reducedMotion: treatmentsReduced,
  } = useInViewReplay<HTMLDivElement>({ threshold: 0.12 });

  const treatmentsVisible = treatmentsReduced || treatmentsInView;

  return (
    <div>
      {/* 1. Split-Layout Hero Section */}
      <section className="relative overflow-hidden botanical-gradient border-b border-[#D9EBC8]/80">
        <LeafCorner position="top-left" className="opacity-25" />
        <LeafCorner position="bottom-right" className="opacity-35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#172619] leading-[1.12]">
                <span className="block">
                  <TypingText
                    text="You Are in Safe Hands —"
                    speedMs={30}
                    startDelayMs={100}
                    showCursor={false}
                  />
                </span>
                <span className="block mt-1">
                  <TypingText
                    text="Care for Better Recovery"
                    accentWord="Recovery"
                    speedMs={30}
                    startDelayMs={780}
                  />
                </span>
              </h1>

              <Reveal direction="up" delayMs={220} className="space-y-3 max-w-xl">
                <p className="text-base sm:text-[1.03rem] text-[#59634F] leading-relaxed">
                  At The Therapy Hub, we unite clinical rehabilitation and holistic care so you
                  feel supported at every step. Led by {CLINIC_INFO.therapistName} (
                  {CLINIC_INFO.qualifications}), each session is paced around your comfort.
                </p>
                <p className="text-base sm:text-[1.03rem] text-[#59634F] leading-relaxed">
                  From Cupping Therapy (Hijamah) and Orthopaedic or Neurological Rehabilitation to
                  IASTM, Myofascial Release, and Kinesiology Taping, you are in safe hands for
                  lasting recovery.
                </p>
              </Reveal>

              <Reveal direction="up" delayMs={300}>
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link
                    to="/book-appointment"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#314C19] hover:bg-[#253B12] active:scale-[0.98] text-[#FBFCF5] text-sm font-semibold shadow-sm hover:shadow-md transition-all"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FBFCF5] hover:bg-[#E6F2D8] active:scale-[0.98] text-[#172619] border border-[#D9EBC8] text-sm font-semibold shadow-2xs transition-all"
                  >
                    <Phone className="w-4 h-4 text-[#314C19]" />
                    <span>Call Now</span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right Hero Image with Layered Botanical Boundary & Backdrop Design */}
            <div className="lg:col-span-6">
              <Reveal direction="scale" delayMs={160}>
                <div className="relative mx-auto max-w-xl lg:max-w-none">
                  {/* Soft glowing sage & mint backdrop aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-[#D9EBC8]/75 via-[#E6F2D8]/45 to-[#557A29]/20 blur-xl"
                  />
                  {/* Offset architectural frame behind image */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute -inset-1 translate-x-3 translate-y-3 rounded-[1.9rem] border-2 border-[#314C19]/20 bg-[#E6F2D8]/55"
                  />
                  {/* Decorative dashed botanical boundary */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-[2rem] border border-dashed border-[#557A29]/45"
                  />

                  {/* Main padded image frame */}
                  <div className="relative rounded-3xl p-2 bg-[#FBFCF5]/95 border-2 border-[#D9EBC8] shadow-2xl">
                    <div className="relative rounded-2xl overflow-hidden bg-[#E6F2D8]/50 aspect-[4/3]">
                      <img
                        src="/images/hero-cupping.png"
                        alt="Authentic glass cupping therapy session at The Therapy Hub"
                        className="w-full h-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172619]/20 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* 2. Animated Numbers / Stats Strip (counts immediately on load before scrolling) */}
          <Reveal direction="up" delayMs={240} className="mt-12 lg:mt-14">
            <div className="bg-[#FBFCF5]/95 backdrop-blur-sm border border-[#D9EBC8] rounded-2xl shadow-sm px-4 py-6 sm:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-[#D9EBC8]/70">
                {HERO_STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center justify-center text-center pt-4 first:pt-0 md:pt-0 md:px-4"
                  >
                    <span className="font-heading text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#314C19] leading-none">
                      <AnimatedCounter
                        target={stat.target}
                        suffix={stat.suffix}
                        delayMs={idx * 140}
                      />
                    </span>
                    <span className="mt-2 text-xs sm:text-sm font-medium text-[#59634F]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Our Rehabilitation Specialties */}
      <section className="relative overflow-hidden py-16 lg:py-20 bg-[#FBFCF5]">
        <LeafCorner position="top-left" className="opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <AnimatedHeading
              text="Our Rehabilitation Specialties"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#172619]"
            />
            <Reveal direction="up" delayMs={140}>
              <p className="mt-2.5 text-base text-[#59634F]">
                Comprehensive care for better recovery and mobility
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Orthopaedic Rehabilitation Card */}
            <Reveal direction="left" delayMs={80} className="lg:col-span-4 flex">
              <div className="card-botanical p-6 sm:p-7 flex flex-col justify-between w-full hover:border-[#557A29]/60 hover:-translate-y-0.5 transition-all duration-300">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#F2FAE9] border border-[#D9EBC8] flex items-center justify-center text-[#314C19] mb-5">
                    <KneeJointIcon className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#172619]">
                    Orthopaedic Rehabilitation
                  </h3>
                  <p className="mt-3 text-sm text-[#59634F] leading-relaxed">
                    Fractures, sprains, vertebral conditions, post-operative recovery &amp; bone
                    deformity correction.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#F2FAE9]">
                  <Link
                    to="/treatments#orthopaedic-rehab"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#314C19] hover:text-[#557A29] transition-colors group"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Neurological Rehabilitation Card */}
            <Reveal direction="up" delayMs={180} className="lg:col-span-4 flex">
              <div className="card-botanical p-6 sm:p-7 flex flex-col justify-between w-full hover:border-[#557A29]/60 hover:-translate-y-0.5 transition-all duration-300">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#F2FAE9] border border-[#D9EBC8] flex items-center justify-center text-[#314C19] mb-5">
                    <HeadBrainIcon className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#172619]">
                    Neurological Rehabilitation
                  </h3>
                  <p className="mt-3 text-sm text-[#59634F] leading-relaxed">
                    Stroke, hemiplegia / paresis, cerebral palsy / autism &amp; other neurological
                    conditions.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#F2FAE9]">
                  <Link
                    to="/treatments#neurological-rehab"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#314C19] hover:text-[#557A29] transition-colors group"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Rehabilitation Visual Accent */}
            <Reveal direction="right" delayMs={260} className="lg:col-span-4 flex">
              <div className="rounded-2xl overflow-hidden border border-[#D9EBC8] shadow-sm bg-[#F2FAE9] min-h-[240px] w-full">
                <img
                  src="/images/ortho-spine.png"
                  alt="Spinal and orthopaedic rehabilitation illustration"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3b. Treatments Preview Section (4 Treatments + View More + Staggered Card Animation) */}
      <section className="relative overflow-hidden py-16 lg:py-20 bg-[#F2FAE9]/50 border-t border-[#D9EBC8]/70">
        <LeafCorner position="bottom-right" className="opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
              Our Modalities
            </span>
            <AnimatedHeading
              text="Treatments"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#172619] mt-1"
            />
            <Reveal direction="up" delayMs={120}>
              <p className="mt-2.5 text-base text-[#59634F]">
                Targeted holistic and clinical therapies tailored to your comfort and recovery goals
              </p>
            </Reveal>
          </div>

          <div
            ref={treatmentsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredTreatments.map((item, idx) => (
              <div
                key={item.id}
                className="flex"
                style={
                  treatmentsReduced
                    ? undefined
                    : {
                        opacity: treatmentsVisible ? 1 : 0,
                        transform: treatmentsVisible
                          ? 'translate3d(0, 0, 0) scale(1)'
                          : 'translate3d(0, 28px, 0) scale(0.95)',
                        transitionProperty: 'opacity, transform',
                        transitionDuration: treatmentsVisible ? '600ms' : '150ms',
                        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: treatmentsVisible ? `${idx * 130}ms` : '0ms',
                      }
                }
              >
                <Link
                  to={`/treatments/${item.id}`}
                  className="group card-botanical overflow-hidden flex flex-col justify-between w-full hover:-translate-y-1.5 hover:border-[#557A29]/60 hover:shadow-lg transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#E6F2D8]">
                      <img
                        src={item.mainImage}
                        alt={item.mainImageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172619]/35 via-transparent to-transparent" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-heading text-xl font-bold text-[#172619] group-hover:text-[#314C19] transition-colors">
                        {item.navLabel}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#59634F] leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3 border-t border-[#F2FAE9] flex items-center justify-between text-xs font-semibold text-[#314C19]">
                    <span>Explore Treatment</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <Reveal direction="up" delayMs={180} className="mt-10 text-center">
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#314C19] hover:bg-[#253B12] active:scale-[0.98] text-[#FBFCF5] text-sm font-semibold shadow-sm hover:shadow-md transition-all"
            >
              <span>View More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. About Dr. Mubasshara Shaikh (Dark Green Background) */}
      <section className="relative overflow-hidden py-16 lg:py-20 bg-gradient-to-br from-[#253B12] via-[#314C19] to-[#233811] text-[#FBFCF5] border-y border-[#557A29]/40">
        <LeafCorner position="bottom-left" light className="opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Image Left */}
            <Reveal direction="left" className="lg:col-span-6 lg:order-1">
              <div className="rounded-3xl overflow-hidden border-2 border-[#D9EBC8]/40 shadow-2xl bg-[#FBFCF5]/95 p-2.5 aspect-square max-w-xs mx-auto">
                <img
                  src="/images/dr-mubasshara-shaikh.jpg"
                  alt="Dr. Mubasshara Shaikh (B.O.Th, D.Cup.T)"
                  className="w-full h-full object-cover object-top rounded-2xl"
                />
              </div>
            </Reveal>

            {/* Text Right */}
            <Reveal direction="right" delayMs={100} className="lg:col-span-6 lg:order-2 space-y-5">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#D9EBC8]">
                Meet Your Therapist
              </span>
              <AnimatedHeading
                text={`About ${CLINIC_INFO.therapistName}`}
                className="font-heading text-3xl sm:text-4xl font-bold text-[#FBFCF5]"
              />
              <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FBFCF5]/15 border border-[#D9EBC8]/30 text-[#E6F2D8] text-xs font-semibold tracking-wide">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D9EBC8]" />
                <span>{CLINIC_INFO.qualifications}</span>
              </p>
              <p className="text-base text-[#E6F2D8]/90 leading-relaxed">
                A dedicated therapist committed to providing holistic and personalised care for
                your better health. Combining clinical rehabilitation principles with traditional
                therapeutic modalities, every session focuses on safe, patient-centred recovery.
              </p>
              <p className="text-base text-[#E6F2D8]/90 leading-relaxed">
                From Orthopaedic and Neurological Rehabilitation to Cupping Therapy (Hijamah),
                IASTM, and Kinesiology Taping, she provides thoughtful assessments and personalised
                recovery plans.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FBFCF5] hover:bg-[#E6F2D8] active:scale-[0.98] text-[#314C19] text-sm font-semibold transition-all shadow-sm"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us (Doctor Intro Video + Detailed Description + 4 Dark Green Stat Cards) */}
      <WhyChooseUsSection />

      {/* 6. How Your Appointment Works (Winding Perspective Roadmap matching reference) */}
      <section className="relative overflow-hidden py-16 lg:py-20 bg-[#F2FAE9]/55 border-y border-[#D9EBC8]/70">
        <LeafCorner position="top-right" className="opacity-20" />
        <LeafCorner position="bottom-left" className="opacity-20" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
              Your Care Roadmap
            </span>
            <AnimatedHeading
              text="How Your Appointment Works"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#172619] mt-1"
            />
            <Reveal direction="up" delayMs={120}>
              <p className="mt-2.5 text-base text-[#59634F]">
                A guided three-step journey from booking your visit to personalised holistic care
              </p>
            </Reveal>
          </div>

          <div ref={timelineRef} className="relative">
            {/* Desktop Winding Perspective Road (Step 01 top-left -> Step 02 mid-right -> Step 03 bottom-left) */}
            <div className="hidden md:block relative w-full h-[540px] max-w-5xl mx-auto">
              <svg
                aria-hidden="true"
                viewBox="0 0 900 540"
                fill="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {/* Soft road drop shadow */}
                <path
                  d="M 530 22 C 490 55, 380 78, 365 115 C 345 165, 495 175, 560 220 C 625 265, 575 300, 390 350 C 240 390, 215 445, 270 535"
                  stroke="#DCEAD0"
                  strokeWidth="52"
                  strokeLinecap="round"
                  transform="translate(-14, 10)"
                  opacity="0.7"
                />
                {/* Main winding road body (draws top-to-bottom from Step 01 to Step 03) */}
                <path
                  d="M 530 22 C 490 55, 380 78, 365 115 C 345 165, 495 175, 560 220 C 625 265, 575 300, 390 350 C 240 390, 215 445, 270 535"
                  stroke="#314C19"
                  strokeWidth="38"
                  strokeLinecap="round"
                  strokeDasharray="1100"
                  style={{
                    strokeDashoffset: timelineReduced || timelineEntered ? 0 : 1100,
                    transition: timelineReduced
                      ? 'none'
                      : 'stroke-dashoffset 1400ms cubic-bezier(0.22, 1, 0.36, 1) 80ms',
                  }}
                />
                {/* Subtle cream center dash along road */}
                <path
                  d="M 530 22 C 490 55, 380 78, 365 115 C 345 165, 495 175, 560 220 C 625 265, 575 300, 390 350 C 240 390, 215 445, 270 535"
                  stroke="#D9EBC8"
                  strokeWidth="2.5"
                  strokeDasharray="10 12"
                  strokeLinecap="round"
                  opacity="0.75"
                />
              </svg>

              {/* Step 01 — Top-Left Pin + Callout */}
              <div
                className="absolute left-12 top-2 w-[360px] flex items-center gap-4"
                style={
                  timelineReduced
                    ? undefined
                    : {
                        opacity: timelineEntered ? 1 : 0,
                        transform: timelineEntered
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(-24px, 18px, 0)',
                        transitionProperty: 'opacity, transform',
                        transitionDuration: timelineEntered ? '600ms' : '150ms',
                        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: timelineEntered ? '120ms' : '0ms',
                      }
                }
              >
                <div className="bg-[#FBFCF5] rounded-2xl border border-[#CFE0BC] p-5 shadow-md flex-1">
                  <span className="inline-block px-3 py-0.5 rounded-md bg-[#557A29] text-[#FBFCF5] text-[11px] font-bold uppercase tracking-wider mb-2">
                    Step 01
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#172619]">
                    {STEPS[0].title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#59634F] leading-relaxed">
                    {STEPS[0].description}
                  </p>
                  <Link
                    to="/book-appointment"
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#314C19] hover:underline"
                  >
                    <span>Book Your Slot</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#557A29] text-[#FBFCF5] border-4 border-[#FBFCF5] shadow-lg flex items-center justify-center shrink-0">
                  <CalendarCheck className="w-5 h-5" />
                </div>
              </div>

              {/* Step 02 — Middle-Right Pin + Callout */}
              <div
                className="absolute right-0 top-[210px] w-[355px] flex items-center gap-4"
                style={
                  timelineReduced
                    ? undefined
                    : {
                        opacity: timelineEntered ? 1 : 0,
                        transform: timelineEntered
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(24px, 18px, 0)',
                        transitionProperty: 'opacity, transform',
                        transitionDuration: timelineEntered ? '600ms' : '150ms',
                        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: timelineEntered ? '480ms' : '0ms',
                      }
                }
              >
                <div className="w-12 h-12 rounded-full bg-[#314C19] text-[#FBFCF5] border-4 border-[#FBFCF5] shadow-lg flex items-center justify-center shrink-0">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div className="bg-[#FBFCF5] rounded-2xl border border-[#CFE0BC] p-5 shadow-md flex-1">
                  <span className="inline-block px-3 py-0.5 rounded-md bg-[#314C19] text-[#FBFCF5] text-[11px] font-bold uppercase tracking-wider mb-2">
                    Step 02
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#172619]">
                    {STEPS[1].title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#59634F] leading-relaxed">
                    {STEPS[1].description}
                  </p>
                </div>
              </div>

              {/* Step 03 — Bottom-Left Pin + Callout */}
              <div
                className="absolute left-0 bottom-8 w-[340px] flex items-center gap-4"
                style={
                  timelineReduced
                    ? undefined
                    : {
                        opacity: timelineEntered ? 1 : 0,
                        transform: timelineEntered
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(-24px, 18px, 0)',
                        transitionProperty: 'opacity, transform',
                        transitionDuration: timelineEntered ? '600ms' : '150ms',
                        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: timelineEntered ? '820ms' : '0ms',
                      }
                }
              >
                <div className="bg-[#FBFCF5] rounded-2xl border border-[#CFE0BC] p-5 shadow-md flex-1">
                  <span className="inline-block px-3 py-0.5 rounded-md bg-[#557A29] text-[#FBFCF5] text-[11px] font-bold uppercase tracking-wider mb-2">
                    Step 03
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#172619]">
                    {STEPS[2].title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#59634F] leading-relaxed">
                    {STEPS[2].description}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#557A29] text-[#FBFCF5] border-4 border-[#FBFCF5] shadow-lg flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Mobile Vertical Roadmap Fallback */}
            <div className="md:hidden space-y-5 relative pl-6 border-l-2 border-[#557A29]/40">
              {STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="relative bg-[#FBFCF5] rounded-2xl border border-[#CFE0BC] p-5 shadow-sm"
                  >
                    <span className="absolute -left-[35px] top-5 w-8 h-8 rounded-full bg-[#314C19] text-[#FBFCF5] flex items-center justify-center shadow-sm">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="inline-block px-2.5 py-0.5 rounded bg-[#E6F2D8] text-[#314C19] text-[11px] font-bold uppercase tracking-wider mb-1.5">
                      Step 0{idx + 1}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-[#172619]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#59634F] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Gallery Preview (Stronger bottom inner shadow for crisp text legibility) */}
      <section className="py-16 lg:py-20 bg-[#FBFCF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <AnimatedHeading
              text="Our Gallery"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#172619]"
            />
            <Reveal direction="up" delayMs={120}>
              <p className="mt-2 text-base text-[#59634F]">
                A glimpse of our healing approach and treatment modalities
              </p>
            </Reveal>
          </div>

          <AutoScrollGallery
            items={previewGallery}
            keyExtractor={(item) => item.id}
            renderCard={(item) => (
              <Link
                to="/gallery"
                className="group relative block rounded-2xl overflow-hidden border border-[#D9EBC8] bg-white shadow-sm aspect-[4/3]"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Enhanced inner shadow & bottom scrim for high-contrast caption legibility */}
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_-82px_44px_-18px_rgba(12,24,14,0.92)]" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D180F]/95 via-[#172619]/70 to-transparent pt-10 p-4">
                  <p className="text-xs font-semibold text-[#D9EBC8] drop-shadow-sm">
                    {item.category}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white drop-shadow-sm">
                    {item.title}
                  </p>
                </div>
              </Link>
            )}
          />

          <Reveal direction="up" delayMs={160} className="mt-8 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FBFCF5] hover:bg-[#E6F2D8] text-[#314C19] border border-[#D9EBC8] text-sm font-semibold transition-colors"
            >
              <span>View Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 8. Testimonials (Row 1: 4 Pure Video Cards | 3-4 Line Gap | Row 2: Separate Text Testimonials) */}
      <section className="py-16 lg:py-20 bg-[#F2FAE9]/55 border-y border-[#D9EBC8]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <AnimatedHeading
              text="What Our Clients Say"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#172619]"
            />
            <Reveal direction="up" delayMs={120}>
              <p className="mt-2 text-base text-[#59634F]">
                Patient video and written testimonial placeholders ready for verified feedback
              </p>
            </Reveal>
          </div>

          {/* Line 1: Four Reel-Ratio (9:16) Video Cards (No text attached below videos) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 max-w-5xl mx-auto">
            {VIDEO_TESTIMONIALS.map((vid, idx) => {
              const isPlaying = activeVideoId === vid.id;
              return (
                <Reveal
                  key={vid.id}
                  direction="up"
                  delayMs={idx * 100}
                  className="flex"
                >
                  <div className="w-full rounded-2xl overflow-hidden border border-[#D9EBC8] shadow-md bg-[#172619] aspect-[9/16] relative">
                    {!isPlaying ? (
                      <button
                        type="button"
                        onClick={() => setActiveVideoId(vid.id)}
                        aria-label={`Preview ${vid.title}`}
                        className="group relative w-full h-full flex items-center justify-center cursor-pointer"
                      >
                        <img
                          src={vid.poster}
                          alt={vid.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-[#172619]/30" />
                        <span className="relative z-10 w-14 h-14 rounded-full bg-[#FBFCF5] text-[#314C19] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 ml-0.5" />
                        </span>
                        <span className="absolute bottom-3 right-3 z-10 px-2.5 py-0.5 rounded bg-[#172619]/80 text-[#FBFCF5] text-xs font-semibold">
                          {vid.duration}
                        </span>
                      </button>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 bg-[#223712] text-[#FBFCF5]">
                        <Video className="w-7 h-7 text-[#A6C885] mb-2" />
                        <p className="text-sm font-semibold">Dummy Video Placeholder</p>
                        <button
                          type="button"
                          onClick={() => setActiveVideoId(null)}
                          className="mt-2.5 px-3.5 py-1 rounded-full bg-[#FBFCF5]/15 hover:bg-[#FBFCF5]/25 text-xs cursor-pointer"
                        >
                          Close Preview
                        </button>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Line 2 (3-4 line vertical gap): Larger Separate Text Testimonials */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
            {TEXT_TESTIMONIALS.map((item, idx) => (
              <Reveal
                key={item.id}
                direction={idx % 2 === 0 ? 'up' : 'scale'}
                delayMs={idx * 120}
                className="flex"
              >
                <div className="card-botanical p-7 sm:p-8 flex flex-col justify-between w-full min-h-[230px]">
                  <div>
                    <Quote className="w-9 h-9 text-[#557A29] mb-4 opacity-75" />
                    <p className="text-base sm:text-lg text-[#59634F] italic leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#F2FAE9]">
                    <span className="text-xs sm:text-sm font-semibold text-[#314C19]">
                      {item.label}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#314C19] hover:text-[#557A29] transition-colors group"
            >
              <span>View All Testimonials</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Blog Section (4 Featured Blogs + Stepped Auto-Scroll + View All) */}
      <section className="py-16 lg:py-20 bg-[#FBFCF5] border-b border-[#D9EBC8]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
              Health Insights
            </span>
            <AnimatedHeading
              text="From Our Blog"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#172619] mt-1"
            />
            <Reveal direction="up" delayMs={120}>
              <p className="mt-2 text-base text-[#59634F]">
                Practical guides on cupping therapy, rehabilitation, and holistic recovery
              </p>
            </Reveal>
          </div>

          <BlogAutoShowcase posts={BLOG_POSTS.slice(0, 4)} />

          <Reveal direction="up" delayMs={140} className="mt-8 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#314C19] hover:bg-[#253B12] active:scale-[0.98] text-[#FBFCF5] text-sm font-semibold shadow-sm transition-all"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 10. Contact Section */}
      <div className="border-b border-[#D9EBC8]/70">
        <ContactSection id="home-contact" />
      </div>

      {/* 11. Final CTA Banner */}
      <ReadyToTakeNextStepBanner />
    </div>
  );
};
