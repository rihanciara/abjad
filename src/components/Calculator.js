"use client";

import { useState } from 'react';
import { calculateAbjad, calculateEnglishAbjad } from '../lib/calculator';

export default function Calculator() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    if (!input.trim()) {
      setResult(null);
      return;
    }

    // Determine if Arabic or English
    const isArabic = /[\u0600-\u06FF]/.test(input);

    if (isArabic) {
      const arabicResult = calculateAbjad(input);
      setResult({
        type: 'Arabic',
        original: input,
        assumedSpelling: input,
        sum: arabicResult.sum,
        breakdown: arabicResult.breakdown
      });
    } else {
      const englishResult = calculateEnglishAbjad(input);
      setResult({
        type: 'English',
        original: input,
        assumedSpelling: englishResult.arabicSpelling,
        sum: englishResult.sum,
        breakdown: englishResult.breakdown
      });
    }
  };

  return (
    <div className="glass-panel p-6 rounded-2xl w-full max-w-2xl mx-auto mb-8">
      <h2 className="text-2xl font-bold mb-4 text-emerald-400">Abjad Calculator</h2>
      <p className="text-slate-300 mb-6">Enter an Arabic or English word/name to calculate its Abjad numerical value.</p>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. محمد or Muhammad"
          className="glass-input flex-grow px-4 py-3 rounded-lg text-lg"
          dir="auto"
          onKeyDown={(e) => e.key === 'Enter' && handleCalculate()}
        />
        <button 
          onClick={handleCalculate}
          className="glass-button px-6 py-3 rounded-lg font-semibold text-lg"
        >
          Calculate
        </button>
      </div>

      {result && (
        <div className="bg-slate-900/60 p-6 rounded-xl border border-emerald-500/20 text-center animate-fade-in">
          <div className="text-sm text-slate-400 uppercase tracking-wider mb-2">
            Result for &quot;{result.original}&quot;
          </div>
          <div className="text-5xl font-bold text-emerald-400 mb-4 drop-shadow-md">
            {result.sum}
          </div>

          {result.breakdown && result.breakdown.length > 0 && (
            <div className="flex flex-wrap justify-center gap-3 mb-6" dir="rtl">
              {result.breakdown.map((item, idx) => (
                <div key={idx} className="bg-slate-800/80 px-3 py-2 rounded-lg border border-emerald-500/30 flex flex-col items-center min-w-[3rem]">
                  <span className="text-2xl font-bold text-emerald-300">{item.char}</span>
                  <span className="text-xs text-slate-400 font-sans mt-1">{item.value}</span>
                </div>
              ))}
            </div>
          )}

          {result.type === 'English' && (
            <div className="text-sm text-slate-300 bg-emerald-900/30 inline-block px-4 py-2 rounded-full border border-emerald-500/30">
              Phonetic Arabic Mapping: <span className="text-emerald-300 font-bold text-xl ml-2">{result.assumedSpelling}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
