import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/clinicData';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/MotionPrimitives';
import { useInViewReplay } from '../hooks/useInViewOnce';

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Cupping Therapy',
  'Rehabilitation',
  'Kinesiology Taping',
  'IASTM',
  'Clinic Environment',
];

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const {
    ref: gridRef,
    inView: gridInView,
    reducedMotion: gridReduced,
  } = useInViewReplay<HTMLDivElement>({ threshold: 0.08 });

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;
  const visible = gridReduced || gridInView;

  return (
    <div>
      <PageHeader
        title="Our Gallery"
        subtitle="Representative imagery of our treatment modalities, rehabilitation care, and healing environment."
        breadcrumb="Gallery"
      />

      <section className="py-12 lg:py-16 bg-[#FBFCF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <Reveal direction="up">
            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer active:scale-[0.97] ${
                      active
                        ? 'bg-[#314C19] text-[#FBFCF5] shadow-sm scale-[1.02]'
                        : 'bg-[#F2FAE9] text-[#314C19] border border-[#D9EBC8] hover:bg-[#E6F2D8]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Static Grid with Scroll-Triggered One-by-One Staggered Reveal */}
          <div
            ref={gridRef}
            key={selectedCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                className="tth-card-stagger"
                style={
                  gridReduced
                    ? undefined
                    : {
                        animationDelay: `${idx * 130}ms`,
                        opacity: visible ? 1 : 0,
                        transform: visible
                          ? 'translate3d(0, 0, 0) scale(1)'
                          : 'translate3d(0, 26px, 0) scale(0.96)',
                        transitionProperty: 'opacity, transform',
                        transitionDuration: visible ? '560ms' : '150ms',
                        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: visible ? `${idx * 130}ms` : '0ms',
                      }
                }
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative w-full h-full text-left rounded-2xl overflow-hidden border border-[#D9EBC8] bg-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#314C19]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F2FAE9]">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FBFCF5]/90 text-[#314C19] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                  <div className="p-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#557A29]">
                      {item.category}
                    </span>
                    <h2 className="font-heading text-xl font-bold text-[#172619] mt-0.5">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#59634F] line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-[#59634F]">
            Note: Images shown are royalty-free and representative healthcare visuals illustrating
            each treatment modality.
          </p>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="tth-backdrop-enter fixed inset-0 z-50 bg-[#172619]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="tth-modal-enter relative max-w-4xl w-full bg-[#FBFCF5] rounded-2xl overflow-hidden shadow-2xl border border-[#D9EBC8]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#314C19]/90 hover:bg-[#314C19] text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#172619] aspect-[16/10] flex items-center justify-center">
              <img
                key={activeItem.id}
                src={activeItem.src}
                alt={activeItem.title}
                className="tth-filter-enter w-full h-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FBFCF5]/90 hover:bg-white text-[#314C19] flex items-center justify-center shadow-md cursor-pointer transition-transform active:scale-95"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FBFCF5]/90 hover:bg-white text-[#314C19] flex items-center justify-center shadow-md cursor-pointer transition-transform active:scale-95"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#557A29]">
                {activeItem.category}
              </span>
              <h3 className="font-heading text-2xl font-bold text-[#172619] mt-0.5">
                {activeItem.title}
              </h3>
              <p className="mt-1 text-sm text-[#59634F]">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
