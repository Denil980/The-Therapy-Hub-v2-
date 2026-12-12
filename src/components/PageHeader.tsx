import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { LeafCorner } from './BotanicalDecor';
import { AnimatedHeading, Reveal } from './MotionPrimitives';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  parentBreadcrumb?: { label: string; to: string };
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  breadcrumb,
  parentBreadcrumb,
}) => {
  return (
    <section className="relative overflow-hidden botanical-gradient border-b border-[#D9EBC8]">
      <LeafCorner position="top-right" />
      <LeafCorner position="bottom-left" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#59634F] mb-3"
        >
          <Link to="/" className="hover:text-[#314C19] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#557A29]" />
          {parentBreadcrumb && (
            <>
              <Link
                to={parentBreadcrumb.to}
                className="hover:text-[#314C19] transition-colors"
              >
                {parentBreadcrumb.label}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#557A29]" />
            </>
          )}
          <span className="text-[#314C19] font-medium">{breadcrumb}</span>
        </nav>

        <AnimatedHeading
          as="h1"
          text={title}
          wordDelayMs={60}
          className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#172619] leading-tight"
        />
        <Reveal direction="up" delayMs={140}>
          <p className="mt-2 text-base sm:text-lg text-[#59634F] max-w-2xl">
            {subtitle}
          </p>
        </Reveal>
      </div>
    </section>
  );
};
