"use client";

import { useState } from 'react';
import { findNearestCombinations } from '../lib/algorithm';

export default function TargetFinder() {
  const [target, setTarget] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    const val = parseInt(target, 10);
    if (isNaN(val) || val <= 0) return;

    setIsSearching(true);
    
    // Use a short timeout to allow UI to render "Searching..." state
    setTimeout(() => {
      const combos = findNearestCombinations(val, 5);
      setResults(combos);
      setIsSearching(false);
    }, 50);
  };

  return (
    <div className="glass-panel p-6 rounded-2xl w-full max-w-4xl mx-auto mb-8">
      <h2 className="text-2xl font-bold mb-4 text-emerald-400">Nearest Good Number Finder</h2>
      <p className="text-slate-300 mb-6">
        Enter a target number (e.g., 5000) to find a combination of 4-6 Asma-ul-Husna that comes closest to your target, prioritizing auspicious endings like 66 (Allah) or 92 (Muhammad).
      </p>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="number"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="Enter target number"
          className="glass-input flex-grow px-4 py-3 rounded-lg text-lg"
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button 
          onClick={handleSearch}
          disabled={isSearching}
          className={`glass-button px-6 py-3 rounded-lg font-semibold text-lg flex items-center justify-center min-w-[140px] ${isSearching ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isSearching ? (
            <span className="animate-pulse">Searching...</span>
          ) : (
            'Find Combinations'
          )}
        </button>
      </div>

      {results.length > 0 && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="text-xl font-semibold text-emerald-300 mb-4 border-b border-emerald-500/20 pb-2">Top Combinations</h3>
          <div className="grid grid-cols-1 gap-4">
            {results.map((combo, idx) => (
              <div key={idx} className="bg-slate-900/40 p-4 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-colors">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lg font-bold text-white">
                    Total: <span className="text-emerald-400">{combo.sum}</span>
                    <span className="text-sm font-normal text-slate-400 ml-2">
                      (Diff: {combo.diff})
                    </span>
                  </span>
                  {combo.hasAuspiciousEnd && (
                    <span className="bg-emerald-900/50 text-emerald-300 text-xs px-2 py-1 rounded border border-emerald-500/30">
                      Auspicious Ending ✨
                    </span>
                  )}
                </div>
                
                <div className="flex flex-wrap gap-2" dir="rtl">
                  {combo.names.map((name, nIdx) => (
                    <div key={nIdx} className="bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-600 flex flex-col items-center">
                      <span className="text-xl font-arabic text-emerald-300">{name.arabicName}</span>
                      <span className="text-xs text-slate-400 font-sans" dir="ltr">{name.transliteration} ({name.abjadValue})</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
