import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Quote, Video } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AnimatedHeading, Reveal } from '../components/MotionPrimitives';
import { useInViewReplay } from '../hooks/useInViewOnce';
import { VIDEO_TESTIMONIALS } from './HomePage';

const WRITTEN_REVIEWS = [
  {
    id: 'review-1',
    category: 'Cupping Therapy (Hijamah)',
    quote:
      'Sample placeholder — Approved patient review highlighting calm, hygienic Sunnah Hijamah care and noticeable relief from back and shoulder stiffness.',
    author: 'Verified Patient Placeholder',
  },
  {
    id: 'review-2',
    category: 'Orthopaedic Rehabilitation',
    quote:
      'Sample placeholder — Approved patient review on post-fracture mobility recovery, guided strengthening, and steady return to daily activities.',
    author: 'Verified Patient Placeholder',
  },
  {
    id: 'review-3',
    category: 'Neurological Rehabilitation',
    quote:
      'Sample placeholder — Approved patient review on patient-centred stroke and balance rehabilitation with encouraging one-on-one support.',
    author: 'Verified Patient Placeholder',
  },
  {
    id: 'review-4',
    category: 'IASTM & Myofascial Release',
    quote:
      'Sample placeholder — Approved patient review describing gentle soft-tissue release and improved neck and upper-back movement.',
    author: 'Verified Patient Placeholder',
  },
  {
    id: 'review-5',
    category: 'Kinesiology Taping',
    quote:
      'Sample placeholder — Approved patient review on therapeutic taping support for knee comfort during walking and routine tasks.',
    author: 'Verified Patient Placeholder',
  },
  {
    id: 'review-6',
    category: 'Face & Body Cupping',
    quote:
      'Sample placeholder — Approved patient review on relaxing facial and upper-body cupping sessions in a peaceful clinic setting.',
    author: 'Verified Patient Placeholder',
  },
  {
    id: 'review-7',
    category: 'Post-Operative Care',
    quote:
      'Sample placeholder — Approved patient review on structured post-surgical orthopaedic rehabilitation paced safely around personal comfort.',
    author: 'Verified Patient Placeholder',
  },
  {
    id: 'review-8',
    category: 'Holistic Consultation',
    quote:
      'Sample placeholder — Approved patient review appreciating Dr. Mubasshara Shaikh’s thorough assessment and clear recovery guidance.',
    author: 'Verified Patient Placeholder',
  },
];

export const TestimonialsPage: React.FC = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const {
    ref: cardsGridRef,
    inView: cardsInView,
    reducedMotion: cardsReduced,
  } = useInViewReplay<HTMLDivElement>({ threshold: 0.1 });

  const visible = cardsReduced || cardsInView;

  return (
    <div>
      <PageHeader
        title="Patient Testimonials"
        subtitle="Four reel-format video testimonials and eight written patient reviews ready for verified stories."
        breadcrumb="Testimonials"
      />

      {/* Video Testimonials Section (4 Reel-Ratio Videos) */}
      <section className="py-14 lg:py-20 bg-[#FBFCF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <div className="max-w-3xl mx-auto mb-10 p-4 sm:p-5 rounded-2xl bg-[#F2FAE9] border border-[#D9EBC8] flex items-start gap-3.5">
              <Video className="w-5 h-5 text-[#314C19] shrink-0 mt-0.5" />
              <p className="text-sm text-[#59634F] leading-relaxed">
                We only publish genuine patient testimonials that have been approved for sharing.
                The four reel-format video slots and eight written review cards below are sample
                placeholders ready for verified patient feedback.
              </p>
            </div>
          </Reveal>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
              Video Stories
            </span>
            <AnimatedHeading
              text="Patient Video Reels"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#172619] mt-1"
            />
          </div>

          {/* 4-Card Reel-Ratio (9:16) Video Testimonials Grid */}
          <div
            ref={cardsGridRef}
            className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 max-w-5xl mx-auto"
          >
            {VIDEO_TESTIMONIALS.map((vid, idx) => {
              const isPlaying = playingId === vid.id;
              return (
                <div
                  key={vid.id}
                  className="flex"
                  style={
                    cardsReduced
                      ? undefined
                      : {
                          opacity: visible ? 1 : 0,
                          transform: visible
                            ? 'translate3d(0, 0, 0) scale(1)'
                            : 'translate3d(0, 26px, 0) scale(0.96)',
                          transitionProperty: 'opacity, transform',
                          transitionDuration: visible ? '580ms' : '150ms',
                          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                          transitionDelay: visible ? `${idx * 140}ms` : '0ms',
                        }
                  }
                >
                  <div className="card-botanical overflow-hidden flex flex-col w-full hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                    <div className="relative aspect-[9/16] overflow-hidden bg-[#172619] w-full">
                      {!isPlaying ? (
                        <button
                          type="button"
                          onClick={() => setPlayingId(vid.id)}
                          aria-label={`Play ${vid.title}`}
                          className="group relative w-full h-full flex items-center justify-center cursor-pointer"
                        >
                          <img
                            src={vid.poster}
                            alt={vid.title}
                            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-[#172619]/35" />
                          <span className="relative z-10 w-12 h-12 rounded-full bg-[#FBFCF5] text-[#314C19] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 ml-0.5" />
                          </span>
                          <span className="absolute bottom-2.5 right-2.5 z-10 px-2 py-0.5 rounded bg-[#172619]/80 text-[#FBFCF5] text-[10px] font-semibold">
                            {vid.duration}
                          </span>
                        </button>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 bg-[#223712] text-[#FBFCF5]">
                          <Video className="w-7 h-7 text-[#A6C885] mb-2" />
                          <p className="text-xs font-semibold">
                            Dummy Video Testimonial Placeholder
                          </p>
                          <button
                            type="button"
                            onClick={() => setPlayingId(null)}
                            className="mt-2.5 px-3.5 py-1 rounded-full bg-[#FBFCF5]/15 hover:bg-[#FBFCF5]/25 text-xs cursor-pointer"
                          >
                            Close Preview
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Written Reviews Section (8 Written Reviews) */}
      <section className="py-14 lg:py-20 bg-[#F2FAE9]/65 border-t border-[#D9EBC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
              Patient Words
            </span>
            <AnimatedHeading
              text="Written Patient Reviews"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#172619] mt-1"
            />
            <Reveal direction="up" delayMs={100}>
              <p className="mt-2 text-base text-[#59634F]">
                Eight written review placeholders across our cupping and rehabilitation services
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WRITTEN_REVIEWS.map((review, idx) => (
              <Reveal
                key={review.id}
                direction="up"
                delayMs={(idx % 4) * 90}
                className="flex"
              >
                <div className="card-botanical p-6 flex flex-col justify-between w-full hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <Quote className="w-7 h-7 text-[#557A29] opacity-75 shrink-0" />
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F2FAE9] border border-[#D9EBC8] text-[10px] font-bold uppercase tracking-wider text-[#314C19]">
                        {review.category}
                      </span>
                    </div>
                    <p className="text-sm text-[#59634F] italic leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-[#F2FAE9]">
                    <span className="text-xs font-semibold text-[#314C19]">
                      {review.author}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal direction="up" delayMs={180} className="mt-12 text-center">
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#314C19] hover:bg-[#253B12] active:scale-[0.98] text-[#FBFCF5] text-sm font-semibold transition-all shadow-sm"
            >
              <span>Book Your Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
