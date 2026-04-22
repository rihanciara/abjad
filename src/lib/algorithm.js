import { asmaUlHusnaData } from './asmaUlHusnaData';

const AUSPICIOUS_NUMBERS = [66, 92, 786, 158, 1100];

export function findNearestCombinations(targetValue, maxResults = 5) {
  let bestCombinations = [];
  
  // To avoid freezing the UI, we use a randomized heuristic approach
  // We'll generate a large number of random valid combinations and keep the best
  const iterations = 50000;
  
  for (let i = 0; i < iterations; i++) {
    // Random length between 4 and 6
    const length = Math.floor(Math.random() * 3) + 4;
    
    let currentCombo = [];
    let currentSum = 0;
    
    // 20% chance to intentionally end with an auspicious name if it fits
    let forceAuspicious = Math.random() < 0.2;
    let endName = null;
    
    if (forceAuspicious) {
      // Pick an auspicious name available in the dataset (66 or 92)
      const auspiciousNames = asmaUlHusnaData.filter(n => AUSPICIOUS_NUMBERS.includes(n.abjadValue));
      if (auspiciousNames.length > 0) {
        endName = auspiciousNames[Math.floor(Math.random() * auspiciousNames.length)];
      }
    }

    let namesPool = [...asmaUlHusnaData];
    
    // Pick the first (length - 1) names randomly
    let slotsToFill = endName ? length - 1 : length;
    
    for (let j = 0; j < slotsToFill; j++) {
      const rIdx = Math.floor(Math.random() * namesPool.length);
      const chosen = namesPool[rIdx];
      currentCombo.push(chosen);
      currentSum += chosen.abjadValue;
      namesPool.splice(rIdx, 1); // Remove to avoid duplicates
    }
    
    if (endName) {
      // Only add if not already in combo
      if (!currentCombo.find(n => n.arabicName === endName.arabicName)) {
        currentCombo.push(endName);
        currentSum += endName.abjadValue;
      }
    }
    
    const diff = Math.abs(targetValue - currentSum);
    
    bestCombinations.push({
      names: currentCombo,
      sum: currentSum,
      diff: diff,
      hasAuspiciousEnd: endName !== null
    });
  }
  
  // Sort combinations: primary by diff, secondary by auspicious ending
  bestCombinations.sort((a, b) => {
    if (a.diff !== b.diff) return a.diff - b.diff;
    if (a.hasAuspiciousEnd && !b.hasAuspiciousEnd) return -1;
    if (!a.hasAuspiciousEnd && b.hasAuspiciousEnd) return 1;
    return 0;
  });
  
  // Deduplicate results based on the names included (order independent deduplication)
  let uniqueResults = [];
  let seenSignatures = new Set();
  
  for (let combo of bestCombinations) {
    if (uniqueResults.length >= maxResults) break;
    
    // Create a signature to ensure we don't return the same set of names
    let sortedNames = combo.names.map(n => n.arabicName).sort().join('-');
    if (!seenSignatures.has(sortedNames)) {
      seenSignatures.add(sortedNames);
      uniqueResults.push(combo);
    }
  }
  
  return uniqueResults;
}
