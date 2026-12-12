import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import { AnimatedHeading, Reveal } from './MotionPrimitives';

export const ReadyToTakeNextStepBanner: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#F2FAE9] border-t border-[#D9EBC8] text-[#172619] py-12 lg:py-14">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <Reveal direction="left" className="flex items-center gap-4 text-center md:text-left">
          <div className="hidden sm:flex w-12 h-12 rounded-full bg-[#E6F2D8] border border-[#D9EBC8] items-center justify-center shrink-0">
            <Leaf className="w-6 h-6 text-[#314C19]" />
          </div>
          <div>
            <AnimatedHeading
              text="Ready to Take the Next Step?"
              className="font-heading text-2xl sm:text-3xl font-bold text-[#172619]"
            />
            <p className="mt-1 text-sm sm:text-base text-[#59634F]">
              Book your appointment today for a healthier, pain-free life.
            </p>
          </div>
        </Reveal>

        <Reveal direction="right" delayMs={120}>
          <Link
            to="/book-appointment"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#314C19] hover:bg-[#253B12] active:scale-[0.98] text-[#FBFCF5] text-sm font-semibold shadow-md transition-all shrink-0"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
