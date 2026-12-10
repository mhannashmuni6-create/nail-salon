import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Send,
  CheckCircle,
  ExternalLink,
  Navigation,
  Info,
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { trackEvent } from '../utils/analytics';

const CONTACT_SUBJECT_OPTIONS = [
  'Appointment Question / Consultation',
  'Bespoke Nail Art & Reference Check',
  'Bridal or Group Booking',
  'General Salon Feedback',
] as const;

export const ContactView: React.FC = () => {
  // Contact form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<string>(CONTACT_SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your name';
    if (!email.trim() || !email.includes('@')) errs.email = 'Please enter a valid email address';
    if (!message.trim()) errs.message = 'Please enter your message';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const safeSubject = CONTACT_SUBJECT_OPTIONS.includes(
      subject as (typeof CONTACT_SUBJECT_OPTIONS)[number]
    )
      ? subject
      : CONTACT_SUBJECT_OPTIONS[0];

    setIsSubmitted(true);
    trackEvent('contact_form_submit', {
      subject: safeSubject,
      messageLength: message.length,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Page Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C9959B] font-bold">
          Get in Touch
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#59443F] font-normal">
          Contact Nail Muse Studio
        </h1>
        <p className="text-sm sm:text-base text-[#59443F]/85 leading-relaxed">
          Have an inquiry regarding custom nail art, bridal bookings, or appointments? We would
          love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Col: Contact Info & Opening Hours */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white rounded-3xl p-8 border border-[#E8DCD0] space-y-6 shadow-sm">
            <h2 className="font-serif text-2xl text-[#59443F] font-medium">Studio Details</h2>

            <div className="space-y-4 text-sm text-[#59443F]/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C9959B] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#59443F]">Salon Location</strong>
                  <span>{SALON_INFO.location}</span>
                  <p className="text-xs text-[#59443F]/60 mt-0.5">
                    Doncaster, Melbourne (Proposed studio location details provided for this academic project)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#C9959B] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#59443F]">Phone</strong>
                  <span className="font-mono">{SALON_INFO.phoneDisplay}</span>
                  <p className="text-xs text-[#59443F]/60 mt-0.5">
                    Fictional studio phone number for academic demonstration
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#C9959B] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#59443F]">Email</strong>
                  <span>{SALON_INFO.email}</span>
                  <p className="text-xs text-[#59443F]/60 mt-0.5">
                    Fictional studio email address for academic demonstration
                  </p>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="pt-4 border-t border-[#E8DCD0]/70 space-y-2">
              <span className="text-xs uppercase tracking-wider text-[#59443F]/70 font-semibold block">
                Connect on Socials
              </span>
              <div className="flex items-center gap-4 text-sm">
                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#59443F] hover:text-[#C9959B] transition-colors font-medium"
                >
                  <Instagram className="w-4 h-4 text-[#C9959B]" />
                  <span>Instagram: {SALON_INFO.instagram}</span>
                </a>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <a
                  href={SALON_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#59443F] hover:text-[#C9959B] transition-colors font-medium"
                >
                  <svg className="w-4 h-4 fill-current text-[#C9959B]" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.41a6.34 6.34 0 0 0-.85-.06 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.16 8.16 0 0 0 4.77 1.52V6.82a4.85 4.85 0 0 1-1.05-.13z" />
                  </svg>
                  <span>TikTok: {SALON_INFO.tiktok}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours Card */}
          <div className="bg-[#FAF7F2] rounded-3xl p-8 border border-[#E8DCD0] space-y-4">
            <h2 className="font-serif text-xl text-[#59443F] font-medium flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C9959B]" />
              Opening Hours
            </h2>
            <div className="space-y-2 text-xs sm:text-sm text-[#59443F]/80">
              {SALON_INFO.hours.map((item, idx) => (
                <div key={idx} className="flex justify-between py-1 border-b border-[#E8DCD0]/60">
                  <span className="font-medium">{item.days}</span>
                  <span className="font-mono text-xs text-[#59443F]">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Interactive Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E8DCD0] shadow-sm space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-[#C9959B] font-bold">
                Online Message
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#59443F] font-medium">
                Send Us a Note
              </h2>
            </div>

            {/* Subtle demo notice */}
            <p className="text-xs text-[#59443F]/85 flex items-start gap-2 bg-[#F5E6E8]/60 border border-[#E8DCD0] rounded-xl px-4 py-3">
              <Info className="w-4 h-4 text-[#C9959B] shrink-0 mt-0.5" />
              <span>
                Demo contact form &mdash; please use fictional personal details (such as a sample name and email) rather than real information. Messages are not sent, emailed, or stored.
              </span>
            </p>

            {isSubmitted ? (
              <div className="bg-[#FAF7F2] rounded-2xl p-8 text-center space-y-4 border border-[#E8DCD0] animate-in fade-in">
                <div className="w-12 h-12 rounded-full bg-[#F5E6E8] flex items-center justify-center mx-auto text-[#C9959B]">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-[#59443F]">Demo Form Completed Successfully</h3>
                <p className="text-sm text-[#59443F]/85 max-w-md mx-auto leading-relaxed">
                  Thank you,{' '}
                  <span data-uxtr="disable" className="font-semibold">
                    {fullName}
                  </span>
                  . Please note that this is an <strong>interactive demonstration only</strong> for a university assessment. <strong>No message has been sent</strong>, no data has been stored, and <strong>no response email will be received</strong>.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setMessage('');
                    }}
                    className="text-xs uppercase tracking-wider font-semibold text-[#59443F] hover:text-[#C9959B]"
                  >
                    Reset Demo Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} data-uxtr="disable" className="space-y-5">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="contactName" className="block text-xs uppercase tracking-wider text-[#59443F] font-semibold">
                    Full Name *
                  </label>
                  <input
                    id="contactName"
                    data-uxtr="disable"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Mia Jenkins"
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-sm text-[#59443F] focus:outline-none focus:border-[#C9959B] ${
                      errors.fullName ? 'border-red-400' : 'border-[#E8DCD0]'
                    }`}
                  />
                  {errors.fullName && <p className="text-xs text-red-500">{errors.fullName}</p>}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label htmlFor="contactEmail" className="block text-xs uppercase tracking-wider text-[#59443F] font-semibold">
                    Email Address *
                  </label>
                  <input
                    id="contactEmail"
                    data-uxtr="disable"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. mia@example.com.au"
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-sm text-[#59443F] focus:outline-none focus:border-[#C9959B] ${
                      errors.email ? 'border-red-400' : 'border-[#E8DCD0]'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label htmlFor="contactSubject" className="block text-xs uppercase tracking-wider text-[#59443F] font-semibold">
                    Subject
                  </label>
                  <select
                    id="contactSubject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E8DCD0] bg-white text-sm text-[#59443F] focus:outline-none focus:border-[#C9959B]"
                  >
                    {CONTACT_SUBJECT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="contactMessage" className="block text-xs uppercase tracking-wider text-[#59443F] font-semibold">
                    Message *
                  </label>
                  <textarea
                    id="contactMessage"
                    data-uxtr="disable"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you need help with or describe your dream nail set..."
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-sm text-[#59443F] focus:outline-none focus:border-[#C9959B] ${
                      errors.message ? 'border-red-400' : 'border-[#E8DCD0]'
                    }`}
                  />
                  {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#59443F] text-white hover:bg-[#C9959B] shadow-sm hover:shadow-md transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Submit Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Google Maps Integration Placeholder for Melbourne */}
      <div className="bg-white rounded-3xl border border-[#E8DCD0] overflow-hidden shadow-sm">
        <div className="p-6 sm:p-8 border-b border-[#E8DCD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-[#C9959B] font-bold">
              Doncaster Location Map
            </span>
            <h2 className="font-serif text-2xl text-[#59443F] font-medium">
              Finding Nail Muse Studio
            </h2>
            <p className="text-xs sm:text-sm text-[#59443F]/75">
              Conveniently located in Doncaster with nearby bus transit connections and parking precincts.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#59443F]/80 bg-[#FAF7F2] px-4 py-2 rounded-full border border-[#E8DCD0] shrink-0 self-start sm:self-auto">
            <Navigation className="w-3.5 h-3.5 text-[#C9959B]" />
            <span>Doncaster, Victoria</span>
          </div>
        </div>

        {/* Stylized Map View Placeholder */}
        <div className="relative h-72 sm:h-80 w-full bg-[#E8DCD0]/60 flex items-center justify-center overflow-hidden">
          {/* Subtle geometric map grid illustration */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#59443F" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Interactive Pin Card */}
          <div className="relative z-10 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-[#E8DCD0] text-center max-w-sm mx-4 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5E6E8] flex items-center justify-center mx-auto text-[#C9959B]">
              <MapPin className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-medium text-[#59443F]">
                Nail Muse Studio Doncaster
              </h3>
              <p className="text-xs text-[#59443F]/80 mt-1">
                Doncaster, Melbourne, Victoria, Australia
              </p>
              <p className="text-[11px] text-[#C9959B] mt-0.5 font-medium">
                Google Maps Embed Placeholder
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Doncaster+Victoria+Australia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#59443F] hover:text-[#C9959B] underline pt-1"
            >
              Open in Google Maps <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
