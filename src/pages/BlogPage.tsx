import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../data/blogData';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/MotionPrimitives';
import { useInViewReplay } from '../hooks/useInViewOnce';

const BLOG_CATEGORIES: Array<'All' | BlogPost['category']> = [
  'All',
  'Cupping & Hijamah',
  'Orthopaedic Rehab',
  'Neurological Rehab',
  'Manual Therapy & Taping',
  'Holistic Wellness',
];

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogPost['category']>('All');
  const {
    ref: gridRef,
    inView: gridInView,
    reducedMotion: gridReduced,
  } = useInViewReplay<HTMLDivElement>({ threshold: 0.05 });

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  const visible = gridReduced || gridInView;

  return (
    <div>
      <PageHeader
        title="Health & Recovery Blog"
        subtitle="Educational articles on Cupping Therapy (Hijamah), Orthopaedic & Neurological Rehabilitation, and holistic wellbeing."
        breadcrumb="Blog"
      />

      <section className="py-12 lg:py-16 bg-[#FBFCF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Tabs */}
          <Reveal direction="up">
            <div
              role="tablist"
              aria-label="Blog categories"
              className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
            >
              {BLOG_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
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

          {/* 12 Blogs Grid with Staggered Entrance */}
          <div
            ref={gridRef}
            key={selectedCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            {filteredPosts.map((post, idx) => (
              <div
                key={post.slug}
                className="tth-card-stagger flex"
                style={
                  gridReduced
                    ? undefined
                    : {
                        animationDelay: `${Math.min(idx, 8) * 90}ms`,
                        opacity: visible ? 1 : 0,
                        transform: visible
                          ? 'translate3d(0, 0, 0) scale(1)'
                          : 'translate3d(0, 22px, 0) scale(0.96)',
                        transitionProperty: 'opacity, transform',
                        transitionDuration: visible ? '540ms' : '150ms',
                        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: visible ? `${Math.min(idx, 8) * 90}ms` : '0ms',
                      }
                }
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="group card-botanical overflow-hidden flex flex-col justify-between w-full hover:border-[#557A29]/60 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#F2FAE9]">
                      <img
                        src={post.image}
                        alt={post.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FBFCF5]/95 backdrop-blur-sm border border-[#D9EBC8] text-[11px] font-semibold text-[#314C19]">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-xs text-[#59634F] mb-2">
                        <Clock className="w-3.5 h-3.5 text-[#557A29]" />
                        <span>{post.readTime}</span>
                        <span aria-hidden="true">&bull;</span>
                        <span>{post.date}</span>
                      </div>

                      <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#172619] group-hover:text-[#314C19] transition-colors leading-snug">
                        {post.title}
                      </h2>

                      <p className="mt-2.5 text-sm text-[#59634F] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-2 flex items-center justify-between text-xs font-semibold text-[#314C19] border-t border-[#F2FAE9]">
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
