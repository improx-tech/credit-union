import { FOOTER_LINKS } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-ice-300 py-12 sm:py-14 text-xs font-sans border-t border-navy-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 sm:pb-10 border-b border-navy-850">
          <div>
            <img
              src="/improx-logo.png"
              alt="Improx Technologies"
              className="h-7 sm:h-8 w-auto object-contain object-left mb-2"
            />
            <p className="text-slate-400 text-xs mt-1">
              Specialized Auto Loan Servicing, Recovery &amp; Wholesale Auction Liquidation.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-8 text-xs font-title uppercase tracking-wider text-ice-200">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-cobalt-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4 text-slate-500 text-[11px]">
          <p>&copy; 2026 Improx Technologies. All rights reserved. Operating under NCUA Third-Party Vendor Standards.</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <a href="#" className="hover:text-ice-300">CFPB Compliance</a>
            <span>&bull;</span>
            <a href="#" className="hover:text-ice-300">GLBA Privacy</a>
            <span>&bull;</span>
            <a href="#" className="hover:text-ice-300">Terms of Engagement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
