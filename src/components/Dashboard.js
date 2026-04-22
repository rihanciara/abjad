export default function Dashboard() {
  return (
    <div className="glass-panel p-6 md:p-8 rounded-2xl w-full max-w-4xl mx-auto mb-8 animate-fade-in">
      <h2 className="text-3xl font-bold mb-6 text-emerald-400 border-b border-emerald-500/20 pb-4">
        Recommendations & Meanings
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section>
          <h3 className="text-xl font-semibold text-emerald-300 mb-3 flex items-center">
            <span className="bg-emerald-500/20 p-2 rounded-lg mr-3 text-2xl">🕋</span>
            The Purpose
          </h3>
          <p className="text-slate-300 leading-relaxed bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
            Finding a number is fundamentally about intention (Niyyah). The numbers themselves are not magical; rather, they represent a concentrated focus on divine attributes. 
            For instance, invoking names related to wealth (like Al-Mughni) versus mercy (like Ar-Rahman) shifts your spiritual focus. The Abjad system is a classical tool to aid in this reflection and remembrance.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-emerald-300 mb-3 flex items-center">
            <span className="bg-emerald-500/20 p-2 rounded-lg mr-3 text-2xl">✨</span>
            Auspicious Numbers
          </h3>
          <ul className="space-y-3 bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
            <li className="flex items-start">
              <span className="text-emerald-400 font-bold min-w-[50px]">66</span>
              <span className="text-slate-300"><strong>Allah (الله)</strong> - The Greatest Name.</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-400 font-bold min-w-[50px]">92</span>
              <span className="text-slate-300"><strong>Muhammad (مُحَمَّد)</strong> - The Praised One.</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-400 font-bold min-w-[50px]">158</span>
              <span className="text-slate-300"><strong>Allah + Muhammad</strong> - Combined blessings.</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-400 font-bold min-w-[50px]">786</span>
              <span className="text-slate-300"><strong>Bismillah (بسم الله)</strong> - The foundation of every good action.</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-400 font-bold min-w-[50px]">1100</span>
              <span className="text-slate-300"><strong>Al-Mughni (مُغني)</strong> - The Enricher, associated with abundance.</span>
            </li>
          </ul>
        </section>

        <section className="md:col-span-2">
          <h3 className="text-xl font-semibold text-emerald-300 mb-3 flex items-center">
            <span className="bg-emerald-500/20 p-2 rounded-lg mr-3 text-2xl">⚠️</span>
            Understanding &quot;Bad&quot; Numbers
          </h3>
          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
            <p className="text-slate-300 leading-relaxed mb-4">
              In strict Islamic theology, no number is inherently &quot;bad&quot; or evil. However, in cultural numerology, certain combinations are historically avoided.
            </p>
            <p className="text-slate-300 leading-relaxed">
              For example, names representing severe divine wrath, such as <strong className="text-emerald-400">Al-Muntaqim</strong> (The Avenger, 630), are generally avoided for personal identifiers or businesses unless one is specifically seeking protection against enemies. The focus should always be on balance and positive manifestation.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
