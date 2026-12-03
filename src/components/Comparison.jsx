import { COMPARISON_ROWS } from '../data/siteData';

export default function Comparison() {
  return (
    <section id="comparison" className="py-16 sm:py-24 md:py-32 bg-ice-100 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center gap-2 text-xs font-title uppercase tracking-[0.25em] text-cobalt-600 font-semibold mb-2">
            <span>03</span>
            <span>&mdash;</span>
            <span>THE ADVANTAGE</span>
          </div>
          <h2 className="font-title text-2xl sm:text-3xl md:text-4xl text-navy-950 font-semibold">
            Specialized Auto Operations vs. Generic BPOs
          </h2>
          <p className="text-slate-600 text-sm mt-2 max-w-2xl">
            Why leading credit unions partner with Improx Technologies rather than general call centers like Customer Service International (CSI).
          </p>
        </div>

        {/* Mobile Stacked Comparison Cards */}
        <div className="md:hidden space-y-4">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.criterion} className="bg-white border border-slate-200 shadow-sm p-5 space-y-4">
              <div className="text-xs font-title uppercase tracking-wider text-navy-950 font-bold border-b border-slate-200 pb-2">
                {row.criterion}
              </div>
              <div className="bg-ice-50 border-l-2 border-cobalt-500 p-3">
                <div className="text-[10px] font-title uppercase tracking-widest text-cobalt-600 font-bold mb-1">
                  Improx Technologies
                </div>
                <p className="text-xs text-navy-950 font-medium leading-relaxed">{row.improx}</p>
              </div>
              <div className="p-3 bg-slate-50 border-l-2 border-slate-300">
                <div className="text-[10px] font-title uppercase tracking-widest text-slate-500 font-semibold mb-1">
                  Generic BPOs (e.g. CSI)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{row.generic}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Comparison Table */}
        <div className="hidden md:block bg-white border border-slate-200 shadow-md overflow-hidden">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-navy-950 text-white font-title text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6 font-semibold">Operational Criterion</th>
                <th className="py-4 px-6 bg-navy-900 text-cobalt-300 font-semibold border-x border-navy-850">
                  Improx Technologies
                </th>
                <th className="py-4 px-6 text-ice-300 font-semibold">Generic BPOs (e.g. CSI)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion}>
                  <td className="py-5 px-6 font-semibold text-navy-950">{row.criterion}</td>
                  <td className="py-5 px-6 bg-ice-50/70 border-x border-slate-200 text-navy-950 font-medium">
                    {row.improx}
                  </td>
                  <td className="py-5 px-6 text-slate-600">{row.generic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
