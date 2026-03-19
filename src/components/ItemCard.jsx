import { RARITIES } from '../data/items';

const RARITY_BG = {
  common:    { grad: ['#f3f4f6','#e5e7eb'], border: '#9ca3af', glow: 'rgba(156,163,175,0.3)' },
  rare:      { grad: ['#dbeafe','#bfdbfe'], border: '#3b82f6', glow: 'rgba(59,130,246,0.4)' },
  superRare: { grad: ['#ede9fe','#ddd6fe'], border: '#a855f7', glow: 'rgba(168,85,247,0.4)' },
  ultra:     { grad: ['#fef3c7','#fde68a'], border: '#f59e0b', glow: 'rgba(245,158,11,0.5)' },
};

export default function ItemCard({ item, size = 120, owned = true, showName = true }) {
  const rarity = RARITIES[item.rarity];
  const rb = RARITY_BG[item.rarity];
  const stars = rarity.stars;
  const id = `card-${item.id}`;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
      opacity: owned ? 1 : 0.4, filter: owned ? 'none' : 'grayscale(1)',
    }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id={`${id}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={rb.grad[0]}/>
            <stop offset="100%" stopColor={rb.grad[1]}/>
          </linearGradient>
          {item.rarity === 'ultra' && (
            <filter id={`${id}-glow`}>
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feComposite in="SourceGraphic" in2="blur" operator="over"/>
            </filter>
          )}
        </defs>

        {/* カード背景 */}
        <rect x="2" y="2" width="96" height="96" rx="16"
          fill={rb.grad[1]} opacity="0.5" transform="translate(2,3)"/>
        <rect x="2" y="2" width="96" height="96" rx="16"
          fill={`url(#${id}-bg)`} stroke={rb.border} strokeWidth="2.5"/>

        {/* レアリティ輝き */}
        {item.rarity === 'ultra' && (
          <>
            <rect x="2" y="2" width="96" height="96" rx="16" fill="none"
              stroke="#fbbf24" strokeWidth="4" opacity="0.5"/>
            <rect x="2" y="2" width="96" height="96" rx="16" fill="none"
              stroke="white" strokeWidth="1.5" opacity="0.8"/>
          </>
        )}
        {item.rarity === 'superRare' && (
          <rect x="2" y="2" width="96" height="96" rx="16" fill="none"
            stroke="#c4b5fd" strokeWidth="3" opacity="0.6"/>
        )}

        {/* タイプバッジ */}
        <rect x="6" y="6" width="28" height="14" rx="7"
          fill={rb.border} opacity="0.8"/>
        <text x="20" y="16" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">
          {item.type === 'character' ? 'キャラ' : item.type === 'avatar' ? 'アバター' : item.type === 'badge' ? 'バッジ' : 'はいけい'}
        </text>

        {/* 絵文字メイン */}
        <text x="50" y="65" textAnchor="middle" fontSize={owned ? '36' : '30'}>
          {owned ? item.emoji : '❓'}
        </text>

        {/* スター */}
        <text x="50" y="88" textAnchor="middle" fontSize="10">
          {owned ? '⭐'.repeat(stars) + '☆'.repeat(4-stars) : ''}
        </text>

        {/* ウルトラのキラキラ */}
        {item.rarity === 'ultra' && owned && (
          <>
            <text x="10" y="25" fontSize="8">✨</text>
            <text x="82" y="22" fontSize="7">⭐</text>
            <text x="78" y="88" fontSize="8">✨</text>
          </>
        )}
      </svg>

      {showName && (
        <div style={{
          fontSize: 11, fontWeight: 'bold', textAlign: 'center',
          color: owned ? '#374151' : '#9ca3af',
          maxWidth: size, lineHeight: 1.2,
        }}>
          {owned ? item.name : '???'}
        </div>
      )}
    </div>
  );
}
