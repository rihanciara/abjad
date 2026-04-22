import { abjadMap, englishToArabicMap } from './constants';

export function stripDiacritics(text) {
  // Regex to match Arabic diacritics (Tashkeel)
  return text.replace(/[\u064B-\u065F\u0670]/g, '');
}

export function calculateAbjad(arabicText) {
  const cleanText = stripDiacritics(arabicText).replace(/\s+/g, '');
  let sum = 0;
  let breakdown = [];
  
  for (let char of cleanText) {
    const val = abjadMap[char] || 0;
    sum += val;
    breakdown.push({ char, value: val });
  }
  
  return { sum, breakdown };
}

export function convertEnglishToArabic(englishText) {
  const lowerText = englishText.toLowerCase().replace(/\s+/g, '');
  let arabicStr = '';
  for (let char of lowerText) {
    if (englishToArabicMap[char]) {
      arabicStr += englishToArabicMap[char];
    }
  }
  return arabicStr;
}

export function calculateEnglishAbjad(englishText) {
  const arabicEquivalent = convertEnglishToArabic(englishText);
  const result = calculateAbjad(arabicEquivalent);
  return {
    arabicSpelling: arabicEquivalent,
    sum: result.sum,
    breakdown: result.breakdown
  };
}
