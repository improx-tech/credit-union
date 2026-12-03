import { PROCESS_STAGES } from '../data/siteData';

export default function Process() {
  return (
    <section
      id="process"
      className="relative py-16 sm:py-24 md:py-32 bg-navy-950 text-white overflow-hidden border-b border-slate-200"
    >
      {/* Background Image: Blue-Toned Modern Fleet & Transit */}
      <div className="absolute inset-0 z-0 opacity-60">
        <img
          src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=2000&q=80"
          alt="Modern Automotive Fleet Transit"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/85 via-navy-900/75 to-cobalt-700/35" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="max-w-3xl mb-10 sm:mb-16">
          <div className="flex items-center gap-2 text-xs font-title uppercase tracking-[0.25em] text-cobalt-300 font-semibold mb-2">
            <span>02</span>
            <span>&mdash;</span>
            <span>THE PROCESS</span>
          </div>
          <h2 className="font-title text-2xl sm:text-3xl md:text-4xl text-white font-semibold">
            How the Pipeline Operates
          </h2>
          <p className="text-ice-200 text-sm mt-3 leading-relaxed font-light">
            A clear, continuous workflow keeping your credit union leadership informed with complete audit trails.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PROCESS_STAGES.map((item) => (
            <div
              key={item.stage}
              className="p-6 sm:p-8 bg-navy-900/90 backdrop-blur-md border border-white/15 hover:border-cobalt-400/60 transition-colors"
            >
              <div className="text-xs font-title text-cobalt-400 font-bold uppercase tracking-widest mb-3">
                {item.stage}
              </div>
              <h4 className="font-title text-lg font-semibold text-white mb-2">
                {item.title}
              </h4>
              <p className="text-xs text-ice-300 leading-relaxed font-light">
                {item.description}
              </p>
              <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-title text-cobalt-300 uppercase tracking-wider">
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
