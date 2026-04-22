import Calculator from '../components/Calculator';
import TargetFinder from '../components/TargetFinder';
import Dashboard from '../components/Dashboard';

export default function Home() {
  return (
    <div className="container mx-auto">
      <header className="text-center mb-12 animate-fade-in pt-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200 mb-4 drop-shadow-sm">
          Divine Numerology
        </h1>
        <p className="text-xl text-emerald-200/80 max-w-2xl mx-auto">
          Explore the profound connections between Abjad values and the Asma-ul-Husna.
        </p>
      </header>

      <div className="space-y-12 pb-16">
        <Calculator />
        <TargetFinder />
        <Dashboard />
      </div>

      <footer className="text-center text-slate-500 mt-12 pb-8 border-t border-slate-800 pt-8">
        <p>&copy; {new Date().getFullYear()} Abjad & Asma-ul-Husna Numerology. Intended for reflection and remembrance.</p>
      </footer>
    </div>
  );
}
