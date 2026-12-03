import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="overview"
      className="relative bg-navy-950 text-white min-h-[85vh] flex flex-col justify-between border-b border-slate-200"
    >
      {/* Background Image with Editorial Cobalt-Navy Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85"
          alt="Financial Center Architecture"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/70 to-cobalt-700/30" />
      </div>

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-6 sm:pt-10 pb-16 sm:pb-24 relative z-10 w-full flex-1 flex flex-col justify-between">
        {/* Top Brand Identifier with Improx Logo */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 sm:pb-8 mb-10 sm:mb-16 border-b border-white/15">
          <div className="flex flex-col gap-1.5">
            <img
              src="/improx-logo.png"
              alt="Improx Technologies"
              className="h-8 sm:h-10 w-auto object-contain object-left"
            />
            <div className="text-[8px] sm:text-[9px] font-title uppercase tracking-[0.18em] sm:tracking-[0.25em] text-cobalt-300 font-medium">
              Auto Loan Operations &bull; Recovery &bull; Remarketing
            </div>
          </div>
          <div className="w-full sm:w-auto">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 border border-cobalt-400 hover:bg-cobalt-500 hover:border-cobalt-500 hover:text-white text-cobalt-300 text-xs font-title uppercase tracking-[0.18em] sm:tracking-[0.2em] font-semibold transition-all backdrop-blur-sm bg-navy-950/50"
            >
              <span>Inquire Directly</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Hero Center Narrative */}
        <div className="max-w-3xl my-auto">
          <div className="flex items-center gap-3 mb-5 sm:mb-6">
            <span className="w-8 sm:w-12 h-[2px] shrink-0 bg-cobalt-500" />
            <span className="text-[11px] sm:text-xs font-title uppercase tracking-[0.2em] sm:tracking-[0.3em] text-cobalt-300 font-semibold">
              Credit Union &amp; Auto Lending Infrastructure
            </span>
          </div>

          <h1 className="font-title text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-[1.15] sm:leading-[1.12] mb-6 sm:mb-8">
            Precision Loan Operations, <br className="hidden sm:inline" />
            <span className="font-normal text-cobalt-400">Collateral Recovery</span> &amp; Remarketing.
          </h1>

          <p className="text-sm sm:text-xl text-ice-100 font-light leading-relaxed mb-8 sm:mb-10 max-w-2xl drop-shadow-sm">
            Improx Technologies unifies back-office loan administration, compliance-first repossession management, and multi-channel wholesale auto auctions &mdash; providing credit unions with a single, dependable operational partner.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-cobalt-500 hover:bg-cobalt-600 text-white font-title text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] font-bold shadow-lg transition-all"
            >
              <span>REQUEST CONSULTATION</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#capabilities"
              className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 border border-white/30 hover:border-cobalt-400 text-white font-title text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] font-semibold transition-all backdrop-blur-sm bg-navy-950/30"
            >
              <span>EXPLORE SERVICES</span>
            </a>
          </div>
        </div>

        {/* Subtle Bottom Anchor Indicator */}
        <div className="pt-10 sm:pt-12 text-[10px] sm:text-xs font-title uppercase tracking-[0.16em] sm:tracking-[0.25em] text-ice-300/80 flex flex-wrap items-center gap-2">
          <span>ESTABLISHED OPERATIONAL STANDARD</span>
          <span className="text-cobalt-400">&bull;</span>
          <span>NCUA &amp; CFPB COMPLIANT</span>
        </div>
      </div>
    </section>
  );
}
