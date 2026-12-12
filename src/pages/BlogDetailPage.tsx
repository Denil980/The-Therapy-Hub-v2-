import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Tag,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { BLOG_POSTS } from '../data/blogData';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/MotionPrimitives';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div>
      <PageHeader
        title={post.title}
        subtitle={post.excerpt}
        breadcrumb={post.title}
        parentBreadcrumb={{ label: 'Blog', to: '/blog' }}
      />

      <article className="py-12 lg:py-16 bg-[#FBFCF5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#314C19] hover:text-[#557A29] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Blogs</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#59634F]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F2D8] text-[#314C19] font-semibold">
                <Tag className="w-3.5 h-3.5" />
                <span>{post.category}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#557A29]" />
                <span>{post.readTime}</span>
              </span>
              <span>&bull;</span>
              <span>{post.date}</span>
            </div>
          </div>

          <Reveal direction="scale">
            <div className="rounded-3xl overflow-hidden border border-[#D9EBC8] shadow-lg bg-white aspect-[16/9]">
              <img
                src={post.image}
                alt={post.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal direction="up" delayMs={80}>
            <div className="card-botanical p-6 sm:p-8 lg:p-10 space-y-5">
              {post.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-[#172619]/90 leading-relaxed"
                >
                  {para}
                </p>
              ))}

              <div className="mt-6 pt-6 border-t border-[#F2FAE9]">
                <h2 className="font-heading text-2xl font-bold text-[#172619] mb-4">
                  Key Takeaways
                </h2>
                <ul className="space-y-3">
                  {post.takeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#59634F]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#557A29] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 p-6 rounded-2xl bg-[#F2FAE9] border border-[#D9EBC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="font-heading text-xl font-bold text-[#172619]">
                    Consult {CLINIC_INFO.therapistName} ({CLINIC_INFO.qualifications})
                  </p>
                  <p className="text-xs sm:text-sm text-[#59634F] mt-1">
                    Book an assessment to discuss how this care approach fits your needs.
                  </p>
                </div>
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#314C19] hover:bg-[#253B12] text-[#FBFCF5] text-sm font-semibold transition-all shrink-0"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-14 bg-[#F2FAE9]/60 border-t border-[#D9EBC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#172619] mb-8 text-center">
            More From Our Blog
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group card-botanical overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#F2FAE9]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#557A29]">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-[#172619] mt-1 group-hover:text-[#314C19] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <div className="px-5 pb-5 flex items-center justify-between text-xs font-semibold text-[#314C19]">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
