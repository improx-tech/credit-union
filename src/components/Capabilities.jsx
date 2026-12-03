import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PILLARS } from '../data/siteData';

export default function Capabilities() {
  const [openCardId, setOpenCardId] = useState(null);

  const handleCardClick = (id, event) => {
    if (event.target.closest('a')) return;
    setOpenCardId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="capabilities" className="py-16 sm:py-24 md:py-32 bg-ice-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-16 gap-4 sm:gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-title uppercase tracking-[0.25em] text-cobalt-600 font-semibold mb-2">
              <span>01</span>
              <span>&mdash;</span>
              <span>CORE DISCIPLINES</span>
            </div>
            <h2 className="font-title text-2xl sm:text-3xl md:text-4xl text-navy-950 font-semibold">
              Three Pillars of Auto Portfolio Operations
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-sm leading-relaxed">
            Directly addressing the notes: handling daily operations, managing vehicle recovery, and liquidating collateral at wholesale auctions.
          </p>
        </div>

        {/* 3 Image-Background Cards (Hover on Desktop / Tap on Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {PILLARS.map((pillar) => {
            const isOpen = openCardId === pillar.id;
            return (
              <div
                key={pillar.id}
                onClick={(e) => handleCardClick(pillar.id, e)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(pillar.id, e);
                  }
                }}
                tabIndex={0}
                className={`service-card ${isOpen ? 'is-open' : ''} relative bg-navy-950 text-white ${
                  pillar.featured
                    ? 'border-2 border-cobalt-500 shadow-2xl'
                    : 'border border-slate-200 shadow-xl'
                } overflow-hidden flex flex-col justify-end group min-h-[440px] sm:min-h-[520px] cursor-pointer`}
              >
                {/* Background Image with Cool Cobalt-Navy Tone */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={pillar.image}
                    alt={pillar.alt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 saturate-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-900/50 to-cobalt-700/20" />
                </div>

                {/* Default Unhovered State: Title at Bottom */}
                <div className="card-preview p-6 sm:p-8 relative z-10 transition-opacity duration-300 group-hover:opacity-0">
                  <h3 className="font-title text-xl sm:text-2xl md:text-3xl text-white font-semibold mb-2">
                    {pillar.shortTitle}
                  </h3>
                  <p className="text-cobalt-300 text-xs font-title uppercase tracking-widest font-semibold flex items-center gap-2">
                    <span className="lg:hidden">Tap to View Details</span>
                    <span className="hidden lg:inline">Explore Capabilities</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </p>
                </div>

                {/* Hover / Tap State: Full Information Overlay */}
                <div
                  className={`card-overlay absolute inset-0 z-20 bg-navy-950/95 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-500 ease-out border-2 ${
                    pillar.featured ? 'border-cobalt-500' : 'border-cobalt-500/60'
                  } overflow-y-auto`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-[2px] bg-cobalt-500" />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenCardId(null);
                        }}
                        className="card-close lg:hidden text-xs font-title uppercase tracking-wider text-ice-300 hover:text-white border border-white/20 px-2.5 py-1"
                        aria-label="Close details"
                      >
                        Close &times;
                      </button>
                    </div>
                    <h3 className="font-title text-xl sm:text-2xl text-white font-semibold mb-3 sm:mb-4">
                      {pillar.fullTitle}
                    </h3>

                    <p className="text-ice-200 text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6 font-light">
                      {pillar.description}
                    </p>

                    <ul className="space-y-2.5 sm:space-y-3 text-xs text-ice-100 border-t border-white/15 pt-4 sm:pt-5">
                      {pillar.bullets.map((bullet) => (
                        <li key={bullet.label} className="flex items-start gap-2">
                          <span className="text-cobalt-400 font-bold">&bull;</span>
                          <span>
                            <strong>{bullet.label}:</strong> {bullet.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 sm:pt-6 mt-4 border-t border-white/15">
                    <a
                      href="#contact"
                      className="text-xs font-title uppercase tracking-[0.2em] text-cobalt-300 hover:text-white font-bold flex items-center gap-2 transition-colors"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
