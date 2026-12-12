import React, { useState } from 'react';
import {
  Award,
  ClipboardCheck,
  HeartHandshake,
  Play,
  Users,
  Video,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { LeafCorner } from './BotanicalDecor';
import { AnimatedCounter, AnimatedHeading, Reveal } from './MotionPrimitives';

const WHY_CHOOSE_STATS = [
  { icon: Award, target: 20, suffix: '+', label: 'Years of Clinical Experience' },
  { icon: Users, target: 500, suffix: '+', label: 'Patients Treated' },
  { icon: HeartHandshake, target: 98, suffix: '%', label: 'Satisfied Patients' },
  { icon: ClipboardCheck, target: 100, suffix: '+', label: 'Personalised Care Plans' },
];

interface WhyChooseUsSectionProps {
  className?: string;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({
  className = 'bg-[#FBFCF5]',
}) => {
  const [introVideoPlaying, setIntroVideoPlaying] = useState(false);

  return (
    <section className={`relative overflow-hidden py-16 lg:py-20 ${className}`}>
      <LeafCorner position="top-right" className="opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A29]">
            Our Commitment
          </span>
          <AnimatedHeading
            text="Why Choose The Therapy Hub"
            className="font-heading text-3xl sm:text-4xl font-bold text-[#172619] mt-1"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Doctor Intro Video Placeholder */}
          <Reveal direction="left" className="lg:col-span-6 space-y-3">
            <div className="relative rounded-3xl overflow-hidden border border-[#D9EBC8] shadow-lg bg-[#1C2F0E] aspect-video">
              {!introVideoPlaying ? (
                <button
                  type="button"
                  onClick={() => setIntroVideoPlaying(true)}
                  className="group relative w-full h-full flex flex-col items-center justify-center text-center p-6 cursor-pointer"
                >
                  <img
                    src="/images/clinic-environment.png"
                    alt="The Therapy Hub clinic environment"
                    className="absolute inset-0 w-full h-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="w-16 h-16 rounded-full bg-[#FBFCF5] text-[#314C19] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 ml-0.5" />
                    </span>
                    <p className="mt-4 font-heading text-xl sm:text-2xl font-bold text-white">
                      Doctor Intro Video — About Our Clinic
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#D9EBC8]">
                      Click to preview video placeholder
                    </p>
                  </div>
                </button>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-[#233912] to-[#132009] text-[#FBFCF5]">
                  <Video className="w-10 h-10 text-[#A6C885] mb-3" />
                  <p className="font-heading text-xl font-bold">
                    Dr. Mubasshara Shaikh — Clinic Introduction
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#D9EBC8] max-w-md">
                    Video placeholder ready for the clinic introduction video.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIntroVideoPlaying(false)}
                    className="mt-4 px-4 py-1.5 rounded-full bg-[#FBFCF5]/15 hover:bg-[#FBFCF5]/25 text-xs font-semibold cursor-pointer"
                  >
                    Reset Preview
                  </button>
                </div>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#59634F] px-1">
              <strong>Intro Video:</strong> {CLINIC_INFO.therapistName} introduces The Therapy
              Hub&apos;s holistic philosophy, hygiene standards, and personalised care process.
            </p>
          </Reveal>

          {/* Right: Detailed Clinic Description + 4 Dark Green Stat Cards */}
          <Reveal direction="right" delayMs={100} className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#172619]">
                Thoughtful, Patient-First Healthcare
              </h3>
              <p className="text-sm sm:text-base text-[#59634F] leading-relaxed">
                At The Therapy Hub, we never rush recovery. Every individual begins with a
                detailed one-on-one consultation so we understand not just where it hurts, but how
                your daily routine, posture, and health history connect.
              </p>
              <p className="text-sm sm:text-base text-[#59634F] leading-relaxed">
                By uniting occupational rehabilitation, IASTM, myofascial release, kinesiology
                taping, and sterile Sunnah Hijamah &amp; cupping therapy under one roof—with
                home-visit options subject to confirmation—we deliver care that feels calm,
                transparent, and genuinely supportive.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {WHY_CHOOSE_STATS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-[#314C19] border border-[#557A29]/60 shadow-md p-4 flex items-center gap-3.5 transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#FBFCF5]/15 border border-[#D9EBC8]/30 text-[#D9EBC8] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-heading text-2xl font-bold text-[#FBFCF5] leading-none">
                        <AnimatedCounter
                          target={item.target}
                          suffix={item.suffix}
                          delayMs={idx * 120}
                        />
                      </p>
                      <p className="text-xs text-[#D9EBC8] mt-1 leading-tight">
                        {item.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
