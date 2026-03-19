export default function Mascot({ size = 120, mood = 'happy' }) {
  // mood: 'happy' | 'thinking' | 'excited' | 'sad'
  const eyeY = mood === 'thinking' ? 38 : 36;
  const mouthPath = mood === 'sad'
    ? 'M 38 52 Q 50 46 62 52'
    : mood === 'excited'
    ? 'M 35 48 Q 50 62 65 48'
    : 'M 38 50 Q 50 60 62 50';

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa"/>
          <stop offset="100%" stopColor="#3b82f6"/>
        </linearGradient>
        <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#eff6ff"/>
          <stop offset="100%" stopColor="#bfdbfe"/>
        </linearGradient>
        <filter id="shadow">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.2"/>
        </filter>
      </defs>

      {/* 影 */}
      <ellipse cx="50" cy="96" rx="28" ry="6" fill="rgba(0,0,0,0.12)"/>

      {/* 体（計算機） */}
      <rect x="8" y="8" width="84" height="80" rx="18" fill="url(#bodyGrad)" filter="url(#shadow)"/>
      <rect x="10" y="10" width="80" height="76" rx="16" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>

      {/* スクリーン */}
      <rect x="16" y="14" width="68" height="30" rx="8" fill="url(#screenGrad)"/>

      {/* 目 */}
      <g>
        {/* 左目 */}
        <circle cx="34" cy={eyeY} r="7" fill="white"/>
        <circle cx="34" cy={eyeY} r="4.5" fill="#1e40af"/>
        <circle cx="35.5" cy={eyeY - 1.5} r="1.5" fill="white"/>
        {/* まぶた（アニメーション） */}
        <rect x="27" y={eyeY - 7} width="14" height="14" rx="7" fill="url(#screenGrad)"
          style={{ transformOrigin: '34px 36px' }}>
          <animate attributeName="height" values="0;0;0;14;0;0;0;14;0" dur="4s" repeatCount="indefinite"/>
          <animate attributeName="y" values={`${eyeY};${eyeY};${eyeY};${eyeY-7};${eyeY};${eyeY};${eyeY};${eyeY-7};${eyeY}`} dur="4s" repeatCount="indefinite"/>
        </rect>

        {/* 右目 */}
        <circle cx="66" cy={eyeY} r="7" fill="white"/>
        <circle cx="66" cy={eyeY} r="4.5" fill="#1e40af"/>
        <circle cx="67.5" cy={eyeY - 1.5} r="1.5" fill="white"/>
        <rect x="59" y={eyeY - 7} width="14" height="14" rx="7" fill="url(#screenGrad)"
          style={{ transformOrigin: '66px 36px' }}>
          <animate attributeName="height" values="0;0;0;14;0;0;0;14;0" dur="4s" repeatCount="indefinite"/>
          <animate attributeName="y" values={`${eyeY};${eyeY};${eyeY};${eyeY-7};${eyeY};${eyeY};${eyeY};${eyeY-7};${eyeY}`} dur="4s" repeatCount="indefinite"/>
        </rect>
      </g>

      {/* 口 */}
      <path d={mouthPath} stroke="#1e40af" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

      {/* ほっぺ */}
      <ellipse cx="24" cy="46" rx="6" ry="4" fill="rgba(252,165,165,0.6)"/>
      <ellipse cx="76" cy="46" rx="6" ry="4" fill="rgba(252,165,165,0.6)"/>

      {/* ボタン（+, -, ×, =） */}
      {[['#fbbf24','20','54','+'],['#34d399','40','54','-'],['#f87171','60','54','×'],['#818cf8','80','54','=']].map(([color, x, y, label]) => (
        <g key={label}>
          <rect x={+x - 8} y={+y - 7} width="16" height="14" rx="4" fill={color}/>
          <text x={x} y={+y + 2} textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">{label}</text>
        </g>
      ))}

      {/* 腕 */}
      <ellipse cx="2" cy="55" rx="5" ry="8" fill="#60a5fa" transform="rotate(-15 2 55)"/>
      <ellipse cx="98" cy="55" rx="5" ry="8" fill="#60a5fa" transform="rotate(15 98 55)"/>

      {/* 足 */}
      <rect x="24" y="84" width="14" height="10" rx="5" fill="#60a5fa"/>
      <rect x="62" y="84" width="14" height="10" rx="5" fill="#60a5fa"/>

      {/* キラキラ */}
      {mood === 'excited' && (
        <>
          <text x="0" y="20" fontSize="12">✨</text>
          <text x="82" y="15" fontSize="10">⭐</text>
        </>
      )}
    </svg>
  );
}
