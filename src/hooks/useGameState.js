import { useState, useEffect } from 'react';
const DEFAULT_STATE = {
  level: 1,
  coins: 50,
  collection: [],
  equippedBg: null,
  levelStars: {},   // { "1": 3, "2": 2, ... }
  totalStars: 0,
  bestCombo: 0,
  totalPlayed: 0,
};
const KEY = 'flash-calc-v2';
export function useGameState() {
  const [state, setState] = useState(() => {
    try {
      const s = localStorage.getItem(KEY);
      return s ? { ...DEFAULT_STATE, ...JSON.parse(s) } : DEFAULT_STATE;
    } catch { return DEFAULT_STATE; }
  });
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)); }, [state]);

  function addCoins(n) { setState(s => ({ ...s, coins: s.coins + n })); }
  function spendCoins(n) { setState(s => ({ ...s, coins: Math.max(0, s.coins - n) })); }
  function levelUp() { setState(s => ({ ...s, level: Math.min(s.level + 1, 50) })); }
  function saveStars(lvl, stars) {
    setState(s => {
      const prev = s.levelStars[String(lvl)] || 0;
      if (stars <= prev) return s;
      const newStars = { ...s.levelStars, [String(lvl)]: stars };
      const total = Object.values(newStars).reduce((a,b) => a+b, 0);
      return { ...s, levelStars: newStars, totalStars: total };
    });
  }
  function updateBestCombo(combo) {
    setState(s => ({ ...s, bestCombo: Math.max(s.bestCombo, combo) }));
  }
  function incTotalPlayed() {
    setState(s => ({ ...s, totalPlayed: s.totalPlayed + 1 }));
  }
  function addToCollection(item) {
    setState(s => ({
      ...s,
      collection: s.collection.find(c => c.id === item.id) ? s.collection : [...s.collection, { ...item, obtainedAt: Date.now() }],
    }));
  }
  function equipBg(v) { setState(s => ({ ...s, equippedBg: v })); }
  return { state, addCoins, spendCoins, levelUp, saveStars, updateBestCombo, incTotalPlayed, addToCollection, equipBg };
}
