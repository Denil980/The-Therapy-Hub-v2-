import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { LeafCorner } from './BotanicalDecor';

export const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-[#314C19] text-[#D9EBC8]">
      <LeafCorner position="bottom-left" light className="opacity-20" />
      <LeafCorner position="bottom-right" light className="opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img
                src="/images/tth-logo-light.png"
                alt="The Therapy Hub logo"
                className="h-14 w-auto object-contain"
              />
              <div>
                <span className="block font-heading text-xl font-bold tracking-wide text-[#FBFCF5] uppercase">
                  {CLINIC_INFO.name}
                </span>
                <span className="block text-[10px] tracking-[0.18em] text-[#D9EBC8]/85 uppercase">
                  {CLINIC_INFO.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#D9EBC8]/80 max-w-xs leading-relaxed">
              Personalised holistic care, Cupping Therapy (Hijamah), and Orthopaedic &amp;
              Neurological Rehabilitation led by {CLINIC_INFO.therapistName} (
              {CLINIC_INFO.qualifications}).
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:pt-1">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#FBFCF5] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="group inline-flex items-center gap-2 hover:text-[#FBFCF5] hover:translate-x-0.5 transition-all">
                  <ChevronRight className="w-3.5 h-3.5 text-[#A6C885] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="group inline-flex items-center gap-2 hover:text-[#FBFCF5] hover:translate-x-0.5 transition-all">
                  <ChevronRight className="w-3.5 h-3.5 text-[#A6C885] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  <span>About</span>
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="group inline-flex items-center gap-2 hover:text-[#FBFCF5] hover:translate-x-0.5 transition-all">
                  <ChevronRight className="w-3.5 h-3.5 text-[#A6C885] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  <span>Treatments</span>
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="group inline-flex items-center gap-2 hover:text-[#FBFCF5] hover:translate-x-0.5 transition-all">
                  <ChevronRight className="w-3.5 h-3.5 text-[#A6C885] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  <span>Gallery</span>
                </Link>
              </li>
              <li>
                <Link to="/blog" className="group inline-flex items-center gap-2 hover:text-[#FBFCF5] hover:translate-x-0.5 transition-all">
                  <ChevronRight className="w-3.5 h-3.5 text-[#A6C885] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  <span>Blog</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2 lg:pt-1">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#FBFCF5] mb-4">
              Support
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/testimonials" className="group inline-flex items-center gap-2 hover:text-[#FBFCF5] hover:translate-x-0.5 transition-all">
                  <ChevronRight className="w-3.5 h-3.5 text-[#A6C885] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  <span>Testimonials</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="group inline-flex items-center gap-2 hover:text-[#FBFCF5] hover:translate-x-0.5 transition-all">
                  <ChevronRight className="w-3.5 h-3.5 text-[#A6C885] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  <span>Contact</span>
                </Link>
              </li>
              <li>
                <Link to="/book-appointment" className="group inline-flex items-center gap-2 hover:text-[#FBFCF5] hover:translate-x-0.5 transition-all">
                  <ChevronRight className="w-3.5 h-3.5 text-[#A6C885] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  <span>Book Appointment</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-4 lg:pt-1">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#FBFCF5] mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#FBFCF5] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#A6C885]" />
                  <span>{CLINIC_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#FBFCF5] transition-colors break-words"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#A6C885]" />
                  <span>{CLINIC_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#D9EBC8]/80">
                <MapPin className="w-4 h-4 shrink-0 text-[#A6C885]" />
                <span>{CLINIC_INFO.locationNote}</span>
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9EBC8]/75 mb-2.5">
                Follow Us
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-[#FBFCF5]/10 hover:bg-[#557A29] flex items-center justify-center text-[#FBFCF5] transition-colors"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#D9EBC8]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D9EBC8]/75">
          <p>&copy; {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#FBFCF5] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#FBFCF5] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
