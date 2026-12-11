import React, { useState } from 'react';
import { Calendar, Clock, Info } from 'lucide-react';
import { SERVICES } from '../data/salonData';
import { ServiceCategory } from '../types';
import { trackEvent } from '../utils/analytics';

interface ServicesViewProps {
  onSelectServiceAndBook: (serviceId: string) => void;
}

const SERVICE_SECTIONS: {
  id: ServiceCategory;
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'manicures',
    title: 'Manicures',
    subtitle: 'Natural nail care, strengthening BIAB overlays, and classic or gel finishes.',
  },
  {
    id: 'extensions',
    title: 'Nail Extensions',
    subtitle: 'Custom-sculpted acrylics, lightweight soft gel sets, and gentle removal.',
  },
  {
    id: 'pedicures',
    title: 'Pedicures',
    subtitle: 'Restorative foot care with classic or high-shine gel polish.',
  },
  {
    id: 'nail-art',
    title: 'Nail Art & Extras',
    subtitle: 'Hand-painted art, chrome finishes, nail repairs, and safe soak-off.',
  },
];

const CONCISE_DESCRIPTIONS: Record<string, string> = {
  'classic-manicure': 'Nail shaping, cuticle tidy, hand massage, and regular polish.',
  'gel-manicure': 'Cuticle prep, nourishing care, and LED-cured chip-free gel polish.',
  'biab-manicure': 'Strengthening builder gel overlay protecting natural nails for 3–4 weeks.',
  'french-addon': 'Hand-painted crisp white, glazed chrome, or micro-French tips.',
  'acrylic-full-set': 'Custom-sculpted acrylic extensions built to your chosen length and shape.',
  'acrylic-refill': 'Regrowth infill, structural rebalance, cuticle care, and fresh gel polish.',
  'gel-extensions': 'Lightweight, flexible full-cover soft gel extensions with lasting durability.',
  'extension-removal': 'Gentle soak-off extension removal finished with keratin oil.',
  'classic-pedicure': 'Aromatic soak, heel buffing, nail trim, cuticle care, and classic polish.',
  'spa-pedicure': 'Botanical soak, pink salt scrub, calf massage, and warm towel wrap.',
  'gel-pedicure': 'Classic pedicure ritual finished with high-shine, instant-dry gel polish.',
  'simple-nail-art': 'Minimalist aura airbrushing, dots, glaze, or line art on 2–4 nails.',
  'detailed-nail-art': 'Custom hand-painted designs, swirls, 3D charms, or gold leaf (10 nails).',
  'chrome-finish': 'Glazed pearl or rose gold chrome powder buffed over your set.',
  'nail-repair': 'Targeted repair for a chipped extension, broken tip, or split nail.',
  'product-removal': 'Safe gel or BIAB soak-off with cuticle serum and nail conditioning.',
};

export const ServicesView: React.FC<ServicesViewProps> = ({ onSelectServiceAndBook }) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'all'>('all');

  const categories: { id: ServiceCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Services' },
    { id: 'manicures', label: 'Manicures' },
    { id: 'extensions', label: 'Nail Extensions' },
    { id: 'pedicures', label: 'Pedicures' },
    { id: 'nail-art', label: 'Nail Art & Extras' },
  ];

  const visibleSections =
    selectedCategory === 'all'
      ? SERVICE_SECTIONS
      : SERVICE_SECTIONS.filter((section) => section.id === selectedCategory);

  const handleBook = (serviceId: string, serviceName: string) => {
    trackEvent('book_now_click', { source: 'services_page', serviceId, serviceName });
    onSelectServiceAndBook(serviceId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 sm:space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C9959B] font-bold">
          Treatment Menu &amp; Rates
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#59443F] font-normal">
          Services &amp; Pricing
        </h1>
        <p className="text-sm sm:text-base text-[#59443F]/85 leading-relaxed">
          Clear, effortless pricing across manicures, extensions, pedicures, and bespoke nail art.
        </p>
      </div>

      {/* Category Filter Tabs + Concise AUD Pricing Notice */}
      <div className="space-y-4">
        <div className="flex items-center justify-center">
          <div
            role="group"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-[#FAF7F2] rounded-2xl sm:rounded-full border border-[#E8DCD0] max-w-full"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={selectedCategory === cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  trackEvent('service_view', { category: cat.id });
                }}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#59443F] text-white shadow-sm'
                    : 'text-[#59443F]/80 hover:text-[#59443F] hover:bg-[#F5E6E8]/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-[#59443F]/75 flex items-center justify-center gap-1.5 px-2">
          <Info className="w-3.5 h-3.5 text-[#C9959B] shrink-0" />
          <span>
            Displayed prices are starting prices in AUD and vary with nail length, condition, or custom art.
          </span>
        </p>
      </div>

      {/* Organised Service Sections */}
      <div className="space-y-12 sm:space-y-14">
        {visibleSections.map((section) => {
          const sectionServices = SERVICES.filter((s) => s.category === section.id);

          return (
            <section
              key={section.id}
              aria-labelledby={`section-${section.id}`}
              className="space-y-6"
            >
              {/* Section Heading */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#E8DCD0]">
                <div className="space-y-1">
                  <h2
                    id={`section-${section.id}`}
                    className="font-serif text-2xl sm:text-3xl text-[#59443F] font-medium"
                  >
                    {section.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#59443F]/75">{section.subtitle}</p>
                </div>
                <span className="text-xs font-mono text-[#59443F]/60 shrink-0">
                  {sectionServices.length} {sectionServices.length === 1 ? 'service' : 'services'}
                </span>
              </div>

              {/* Section Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {sectionServices.map((service) => (
                  <article
                    key={service.id}
                    className="bg-white rounded-2xl border border-[#E8DCD0] p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#C9959B]/60 transition-all duration-200 group"
                  >
                    <div className="space-y-4">
                      {/* Title & Prominent Price */}
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#59443F] group-hover:text-[#C9959B] transition-colors leading-snug">
                          {service.name}
                        </h3>
                        <div className="shrink-0 bg-[#FAF7F2] border border-[#E8DCD0] rounded-xl px-3 py-1.5 text-right">
                          <span className="font-mono text-xl sm:text-2xl font-bold text-[#59443F] leading-none block">
                            ${service.price}
                          </span>
                          <span className="block text-[10px] text-[#59443F]/65 uppercase tracking-wider mt-0.5">
                            AUD
                          </span>
                        </div>
                      </div>

                      {/* Prominent Duration + Optional Popular Tag */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#59443F] font-mono bg-[#FAF7F2] px-2.5 py-1 rounded-lg border border-[#E8DCD0]/80">
                          <Clock className="w-3.5 h-3.5 text-[#C9959B]" />
                          {service.durationMinutes} mins
                        </span>
                        {service.isPopular && (
                          <span className="text-[11px] uppercase font-semibold tracking-wider px-2.5 py-1 rounded-full bg-[#F5E6E8] text-[#59443F] border border-[#E8DCD0]">
                            Most Loved
                          </span>
                        )}
                      </div>

                      {/* Concise Scannable Description */}
                      <p className="text-sm text-[#59443F]/80 leading-relaxed">
                        {CONCISE_DESCRIPTIONS[service.id] || service.description}
                      </p>
                    </div>

                    {/* Action Row */}
                    <div className="pt-5 mt-5 border-t border-[#E8DCD0]/60">
                      <button
                        type="button"
                        aria-label={`Book ${service.name} (${service.price} AUD)`}
                        onClick={() => handleBook(service.id, service.name)}
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#59443F] text-white hover:bg-[#C9959B] transition-all shadow-sm cursor-pointer"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Book Now
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Full Pricing Policy & Consultation Box */}
      <div className="bg-[#FAF7F2] rounded-2xl border border-[#E8DCD0] p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-[#C9959B] shrink-0 mt-0.5" />
          <div className="space-y-2 text-xs sm:text-sm text-[#59443F]/85 leading-relaxed">
            <h2 className="font-serif text-base sm:text-lg font-medium text-[#59443F]">
              Important Service Notes &amp; Pricing Policies
            </h2>
            <p>
              Prices displayed are starting estimates in AUD and may vary depending on natural nail
              length, structural condition, desired extension shape, intricate custom art
              complexity, and removal requirements.
            </p>
            <p>
              Complimentary consultation: If you are uncertain which service suits your nails or
              have questions regarding BIAB transition from acrylics, feel free to submit an inquiry
              or bring your inspiration photo to your appointment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
