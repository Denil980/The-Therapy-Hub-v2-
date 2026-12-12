import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import type { BlogPost } from '../data/blogData';
import { useInViewOnce, usePrefersReducedMotion } from '../hooks/useInViewOnce';

interface BlogAutoShowcaseProps {
  posts: BlogPost[];
}

/**
 * Stepped spotlight auto-scroll showcase for the 4 featured blogs on Homepage:
 * - Distinct from the continuous marquee used in Gallery.
 * - Advances spotlight every 3.2s when visible, smoothly scrolling the active card
 *   into focus on smaller viewports and elevating it with a sage highlight ring.
 * - Pauses automatically on hover, focus, or touch interaction.
 */
export const BlogAutoShowcase: React.FC<BlogAutoShowcaseProps> = ({ posts }) => {
  const { ref: containerRef, hasEntered } = useInViewOnce<HTMLDivElement>({
    threshold: 0.15,
  });
  const reducedMotion = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || !hasEntered || paused || posts.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % posts.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [hasEntered, paused, posts.length, reducedMotion]);

  // On horizontal-scroll viewports (< lg), smoothly center the active card
  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.innerWidth >= 1024) return;
    const card = track.children[activeIndex] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft - 16,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [activeIndex, reducedMotion]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      {/* 4 Featured Blog Cards */}
      <div
        ref={trackRef}
        className="flex lg:grid lg:grid-cols-4 gap-5 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory pb-2"
      >
        {posts.map((post, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className={`snap-start shrink-0 w-[285px] sm:w-[310px] lg:w-auto group card-botanical overflow-hidden flex flex-col justify-between transition-all duration-500 ${
                isActive
                  ? 'border-[#557A29] shadow-lg lg:-translate-y-1.5 ring-2 ring-[#557A29]/25'
                  : 'border-[#D9EBC8] opacity-90 hover:opacity-100 hover:-translate-y-1'
              }`}
              style={
                reducedMotion
                  ? undefined
                  : {
                      opacity: hasEntered ? undefined : 0,
                      transform: hasEntered ? undefined : 'translate3d(0, 22px, 0)',
                      transitionDelay: hasEntered ? `${idx * 90}ms` : '0ms',
                    }
              }
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F2FAE9]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FBFCF5]/95 backdrop-blur-sm border border-[#D9EBC8] text-[10px] font-semibold text-[#314C19]">
                    {post.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#59634F] mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#557A29]" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#172619] group-hover:text-[#314C19] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#59634F] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-semibold text-[#314C19] border-t border-[#F2FAE9]">
                <span>Read More</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Stepped Progress Dots & Controls */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() =>
            setActiveIndex((prev) => (prev - 1 + posts.length) % posts.length)
          }
          aria-label="Previous featured blog"
          className="w-8 h-8 rounded-full bg-[#F2FAE9] hover:bg-[#E6F2D8] border border-[#D9EBC8] text-[#314C19] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          {posts.map((post, idx) => (
            <button
              key={post.slug}
              type="button"
              aria-label={`Highlight blog ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? 'w-7 bg-[#314C19]' : 'w-2 bg-[#D9EBC8]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev + 1) % posts.length)}
          aria-label="Next featured blog"
          className="w-8 h-8 rounded-full bg-[#F2FAE9] hover:bg-[#E6F2D8] border border-[#D9EBC8] text-[#314C19] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
