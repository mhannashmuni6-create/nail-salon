import React, { useState } from 'react';
import { Instagram, MapPin, Phone, Mail, Clock, ShieldCheck, Heart } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { trackEvent } from '../utils/analytics';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const handleLinkClick = (tab: string) => {
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-[#FAF7F2] border-t border-[#E8DCD0] text-[#59443F] pt-16 pb-24 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-14 border-b border-[#E8DCD0]/80">
            {/* Col 1: Brand & Tagline */}
            <div className="space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-2xl tracking-wider text-[#59443F] font-semibold">
                  NAIL MUSE
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#C9959B] font-bold">
                  STUDIO
                </span>
              </div>
              <p className="font-serif italic text-lg text-[#C9959B]">
                &ldquo;{SALON_INFO.tagline}&rdquo;
              </p>
              <p className="text-sm text-[#59443F]/80 leading-relaxed max-w-sm">
                Melbourne&apos;s boutique beauty sanctuary specialising in BIAB natural nail care, bespoke hand-painted artistry, and luxury self-care rituals.
              </p>

              {/* Social links */}
              <div className="pt-2 flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('gallery_interaction', { type: 'instagram_click' })}
                  className="w-9 h-9 rounded-full bg-[#F5E6E8] flex items-center justify-center text-[#59443F] hover:bg-[#C9959B] hover:text-white transition-colors"
                  aria-label="Instagram @nailmusestudio"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('gallery_interaction', { type: 'tiktok_click' })}
                  className="w-9 h-9 rounded-full bg-[#F5E6E8] flex items-center justify-center text-[#59443F] hover:bg-[#C9959B] hover:text-white transition-colors"
                  aria-label="TikTok @nailmusestudio"
                >
                  {/* Custom clean TikTok SVG */}
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.41a6.34 6.34 0 0 0-.85-.06 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.16 8.16 0 0 0 4.77 1.52V6.82a4.85 4.85 0 0 1-1.05-.13z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Col 2: Navigation Links */}
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-semibold tracking-wide text-[#59443F]">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    onClick={() => handleLinkClick('home')}
                    className="text-[#59443F]/80 hover:text-[#C9959B] transition-colors"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleLinkClick('services')}
                    className="text-[#59443F]/80 hover:text-[#C9959B] transition-colors"
                  >
                    Services & Pricing Menu
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleLinkClick('gallery')}
                    className="text-[#59443F]/80 hover:text-[#C9959B] transition-colors"
                  >
                    Nail Inspo Gallery
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleLinkClick('blog')}
                    className="text-[#59443F]/80 hover:text-[#C9959B] transition-colors"
                  >
                    Nail Care Blog
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleLinkClick('about')}
                    className="text-[#59443F]/80 hover:text-[#C9959B] transition-colors"
                  >
                    About The Studio
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleLinkClick('contact')}
                    className="text-[#59443F]/80 hover:text-[#C9959B] transition-colors"
                  >
                    Location & Contact
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleLinkClick('book')}
                    className="text-[#C9959B] font-semibold hover:underline"
                  >
                    Book An Appointment →
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Hours of Operation */}
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-semibold tracking-wide text-[#59443F] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C9959B]" />
                Opening Hours
              </h3>
              <div className="space-y-2 text-xs sm:text-sm text-[#59443F]/80">
                {SALON_INFO.hours.map((item, idx) => (
                  <div key={idx} className="flex justify-between py-1 border-b border-[#E8DCD0]/50">
                    <span className="font-medium">{item.days}</span>
                    <span className="text-[#59443F]/90 font-mono text-xs">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Col 4: Studio Location & Contact */}
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-semibold tracking-wide text-[#59443F] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C9959B]" />
                Studio Location
              </h3>
              <div className="space-y-2.5 text-sm text-[#59443F]/80">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C9959B] shrink-0 mt-0.5" />
                  <span>Doncaster, Melbourne, Victoria, Australia</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C9959B] shrink-0" />
                  <span className="font-mono">{SALON_INFO.phoneDisplay}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C9959B] shrink-0" />
                  <span>{SALON_INFO.email}</span>
                </p>
                <p className="text-xs text-[#59443F]/65 italic">
                  Fictional contact details provided for academic demonstration only.
                </p>
              </div>

              <div className="p-3 bg-[#F5E6E8]/70 rounded-xl border border-[#E8DCD0] text-xs text-[#59443F]/90">
                <div className="flex items-center gap-1.5 font-medium mb-1 text-[#59443F]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C9959B]" />
                  Hygiene Standard
                </div>
                Standardized tool sanitization and hygienic workstation practices for every appointment.
              </div>
            </div>
          </div>

          {/* Academic Prototype Disclaimer */}
          <div className="pt-8 pb-6 border-b border-[#E8DCD0]/80">
            <p
              role="note"
              className="text-xs leading-relaxed text-[#59443F]/90 text-center sm:text-left bg-[#F5E6E8]/60 border border-[#E8DCD0] rounded-xl px-4 py-3"
            >
              This website is a student-created prototype developed for an academic assessment at Flinders University. The business, products and services presented are fictional and are not available for purchase or commercial engagement. This website is intended for educational purposes only.
            </p>
          </div>

          {/* Bottom Bar: Copyright and Legal */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#59443F]/70">
            <div>
              © {new Date().getFullYear()} Nail Muse Studio. All rights reserved. Crafted with care in Melbourne, Australia.
            </div>

            <div className="flex items-center gap-5">
              <button
                onClick={() => setActiveModal('privacy')}
                className="hover:text-[#59443F] underline underline-offset-4 transition-colors"
              >
                Privacy Policy
              </button>
              <span>·</span>
              <button
                onClick={() => setActiveModal('terms')}
                className="hover:text-[#59443F] underline underline-offset-4 transition-colors"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy & Terms Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#FAF7F2] max-w-lg w-full p-6 sm:p-8 rounded-2xl shadow-xl border border-[#E8DCD0] space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8DCD0]">
              <h3 className="font-serif text-xl font-semibold text-[#59443F]">
                {activeModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                className="text-[#59443F]/60 hover:text-[#59443F] text-sm font-semibold px-2 py-1"
              >
                Close ✕
              </button>
            </div>

            <div className="text-sm text-[#59443F]/80 space-y-3 leading-relaxed">
              {activeModal === 'privacy' ? (
                <>
                  <p>
                    <strong>Academic Prototype Notice:</strong> Nail Muse Studio is a fictional, student-created website prototype developed for an academic assessment at Flinders University. It does not represent a real business, and no commercial bookings, products, or services are offered.
                  </p>
                  <p>
                    <strong>Demonstration Forms &amp; Data Handling:</strong> Information entered into the demonstration booking and contact forms stays temporarily in your browser during your active session only. It is never transmitted to a business or server, is not permanently stored, and is never used to contact visitors. Visitors and study participants are reminded not to enter real personal or sensitive information.
                  </p>
                  <p>
                    <strong>Website Analytics (Google Analytics 4):</strong> This prototype uses Google Analytics (GA4) solely for academic website performance and optimisation analysis (such as page views and non-personal interaction events). Names, email addresses, phone numbers, and form messages are not transmitted to Google Analytics.
                  </p>
                  <p>
                    <strong>Usability Testing &amp; UXtweak:</strong> This website also includes UXtweak for academic website usability testing and optimisation. Usability study recordings are intended only for consenting study participants rather than ordinary website visitors. When you voluntarily choose to participate in a UXtweak usability study, UXtweak may collect your website interactions, navigation behaviour, screen recordings, and feedback strictly for academic assessment purposes. Participation is completely voluntary, and you may leave or withdraw from the study at any time. Please do not enter real personal or sensitive information during testing.
                  </p>
                  <p>
                    <strong>Chatbot Assistant (Muse Assistant via Zapier):</strong> Muse Assistant uses Zapier, a third-party chatbot service. Messages you choose to enter into Muse Assistant are processed by Zapier and may be stored or logged on Zapier&apos;s platform in accordance with Zapier&apos;s policies. Please do not enter real personal, financial, or sensitive health information when using the chatbot.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>Appointment Deposits & Cancellations:</strong> We require 24 hours notice to reschedule or cancel appointments. Late cancellations may incur a rescheduling fee.
                  </p>
                  <p>
                    <strong>Arrival Time:</strong> Please arrive 5 minutes prior to your allocated booking so we may enjoy a leisurely color and design consultation.
                  </p>
                  <p>
                    <strong>Nail Health:</strong> If you have active nail infections or open wounds, we reserve the right to recommend medical treatment prior to service application.
                  </p>
                </>
              )}
            </div>

            <div className="pt-3 text-right">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 bg-[#59443F] text-white text-xs font-semibold rounded-full hover:bg-[#C9959B] transition-colors"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
