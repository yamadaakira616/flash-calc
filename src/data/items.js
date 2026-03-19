export const RARITIES = {
  common:   { label: 'ノーマル',   color: '#9ca3af', stars: 1, weight: 60 },
  rare:     { label: 'レア',       color: '#3b82f6', stars: 2, weight: 25 },
  superRare:{ label: 'スーパーレア', color: '#a855f7', stars: 3, weight: 12 },
  ultra:    { label: 'ウルトラ',   color: '#f59e0b', stars: 4, weight: 3 },
};

export const ITEMS = [
  // キャラクター・モンスター
  { id: 'c01', type: 'character', name: 'ぷよもん',   emoji: '🟢', rarity: 'common',    bg: '#d1fae5' },
  { id: 'c02', type: 'character', name: 'ほのお竜',   emoji: '🐉', rarity: 'superRare', bg: '#fee2e2' },
  { id: 'c03', type: 'character', name: 'でんきねこ', emoji: '⚡🐱', rarity: 'rare',     bg: '#fef9c3' },
  { id: 'c04', type: 'character', name: 'みずクジラ', emoji: '🐳', rarity: 'rare',     bg: '#dbeafe' },
  { id: 'c05', type: 'character', name: 'しんぴのユニコーン', emoji: '🦄', rarity: 'ultra', bg: '#fce7f3' },
  { id: 'c06', type: 'character', name: 'もりのくま', emoji: '🐻', rarity: 'common',   bg: '#d6d3d1' },
  { id: 'c07', type: 'character', name: 'てんくうとり', emoji: '🦅', rarity: 'superRare', bg: '#e0f2fe' },
  { id: 'c08', type: 'character', name: 'ちびドラゴン', emoji: '🐲', rarity: 'rare',   bg: '#dcfce7' },
  { id: 'c09', type: 'character', name: 'ほしクラゲ', emoji: '🪼', rarity: 'common',   bg: '#ede9fe' },
  { id: 'c10', type: 'character', name: 'こおりのリス', emoji: '🐿️', rarity: 'common', bg: '#cffafe' },

  // アバター・コスチューム
  { id: 'a01', type: 'avatar', name: '王かんむり',   emoji: '👑', rarity: 'rare',     bg: '#fef3c7' },
  { id: 'a02', type: 'avatar', name: 'スターローブ', emoji: '🌟', rarity: 'superRare', bg: '#fef9c3' },
  { id: 'a03', type: 'avatar', name: 'にんじゃ装束', emoji: '🥷', rarity: 'rare',     bg: '#1c1917', labelColor: '#fff' },
  { id: 'a04', type: 'avatar', name: 'まほうし',     emoji: '🧙', rarity: 'common',   bg: '#ede9fe' },
  { id: 'a05', type: 'avatar', name: 'スーパーケープ', emoji: '🦸', rarity: 'ultra',  bg: '#dbeafe' },
  { id: 'a06', type: 'avatar', name: 'サンタふく',   emoji: '🎅', rarity: 'common',   bg: '#fee2e2' },
  { id: 'a07', type: 'avatar', name: 'うちゅうふく', emoji: '👨‍🚀', rarity: 'superRare', bg: '#1e3a5f', labelColor: '#fff' },
  { id: 'a08', type: 'avatar', name: 'かいぞくふく', emoji: '🏴‍☠️', rarity: 'rare',  bg: '#1c1917', labelColor: '#fff' },

  // 称号・バッジ
  { id: 'b01', type: 'badge', name: 'けいさんマスター', emoji: '🧮', rarity: 'rare',     bg: '#fef3c7' },
  { id: 'b02', type: 'badge', name: 'スピードキング',   emoji: '⚡', rarity: 'superRare', bg: '#fef9c3' },
  { id: 'b03', type: 'badge', name: 'まちがいなし！',   emoji: '💯', rarity: 'common',   bg: '#d1fae5' },
  { id: 'b04', type: 'badge', name: 'さんすうはかせ',   emoji: '🔬', rarity: 'ultra',    bg: '#ede9fe' },
  { id: 'b05', type: 'badge', name: 'れんぞくせいかい', emoji: '🔥', rarity: 'rare',     bg: '#fee2e2' },
  { id: 'b06', type: 'badge', name: 'はじめの一歩',     emoji: '👣', rarity: 'common',   bg: '#dbeafe' },

  // 背景・テーマ
  { id: 'g01', type: 'bg', name: 'うちゅうのそら', emoji: '🌌', rarity: 'superRare', bg: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', value: 'space',  labelColor: '#fff' },
  { id: 'g02', type: 'bg', name: 'にじのくに',     emoji: '🌈', rarity: 'rare',     bg: 'linear-gradient(135deg,#f9a8d4,#fde68a,#a7f3d0)', value: 'rainbow' },
  { id: 'g03', type: 'bg', name: 'うみのそこ',     emoji: '🌊', rarity: 'rare',     bg: 'linear-gradient(135deg,#1e3a5f,#0ea5e9)', value: 'ocean', labelColor: '#fff' },
  { id: 'g04', type: 'bg', name: 'もりのなか',     emoji: '🌲', rarity: 'common',   bg: 'linear-gradient(135deg,#16a34a,#84cc16)', value: 'forest', labelColor: '#fff' },
  { id: 'g05', type: 'bg', name: 'ゆきのくに',     emoji: '❄️', rarity: 'common',   bg: 'linear-gradient(135deg,#bae6fd,#e0f2fe)', value: 'snow' },
  { id: 'g06', type: 'bg', name: 'ゴールデンワールド', emoji: '✨', rarity: 'ultra', bg: 'linear-gradient(135deg,#78350f,#d97706,#fef3c7)', value: 'gold', labelColor: '#fff' },
];

export function rollGacha() {
  const rand = Math.random() * 100;
  let rarity;
  if (rand < 3) rarity = 'ultra';
  else if (rand < 15) rarity = 'superRare';
  else if (rand < 40) rarity = 'rare';
  else rarity = 'common';
  const pool = ITEMS.filter(i => i.rarity === rarity);
  return pool[Math.floor(Math.random() * pool.length)];
}
