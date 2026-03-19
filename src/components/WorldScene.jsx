export function World1Scene({ width = 300, height = 120 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 300 120" style={{ borderRadius: 16 }}>
      {/* 空 */}
      <defs>
        <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef9c3"/>
          <stop offset="100%" stopColor="#fde68a"/>
        </linearGradient>
      </defs>
      <rect width="300" height="120" fill="url(#sky1)"/>
      {/* 太陽 */}
      <circle cx="250" cy="30" r="22" fill="#fbbf24"/>
      <circle cx="250" cy="30" r="18" fill="#fde68a"/>
      {[0,45,90,135,180,225,270,315].map(a => (
        <line key={a} x1={250+26*Math.cos(a*Math.PI/180)} y1={30+26*Math.sin(a*Math.PI/180)}
              x2={250+34*Math.cos(a*Math.PI/180)} y2={30+34*Math.sin(a*Math.PI/180)}
              stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"/>
      ))}
      {/* 雲 */}
      {[[60,25],[150,18],[200,35]].map(([cx,cy],i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx="25" ry="14" fill="white" opacity="0.9"/>
          <ellipse cx={cx-12} cy={cy+4} rx="16" ry="11" fill="white" opacity="0.9"/>
          <ellipse cx={cx+12} cy={cy+4} rx="18" ry="11" fill="white" opacity="0.9"/>
        </g>
      ))}
      {/* 地面 */}
      <ellipse cx="150" cy="130" rx="180" ry="40" fill="#86efac"/>
      <ellipse cx="150" cy="125" rx="170" ry="30" fill="#4ade80"/>
      {/* 花 */}
      {[[40,95],[90,88],[160,92],[220,87],[270,93]].map(([x,y],i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x} y2={y+18} stroke="#16a34a" strokeWidth="2"/>
          <circle cx={x} cy={y} r="7" fill={['#f87171','#fbbf24','#f472b6','#a78bfa','#34d399'][i]}/>
          <circle cx={x} cy={y} r="3" fill="white"/>
        </g>
      ))}
      {/* 数式 */}
      {[['1+1', 20, 70], ['2+3', 120, 75], ['4+2', 220, 72]].map(([t,x,y]) => (
        <text key={t} x={x} y={y} fontSize="13" fontWeight="bold" fill="#16a34a" opacity="0.7">{t}</text>
      ))}
    </svg>
  );
}

export function World2Scene({ width = 300, height = 120 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 300 120" style={{ borderRadius: 16 }}>
      <defs>
        <linearGradient id="ocean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd"/>
          <stop offset="60%" stopColor="#0ea5e9"/>
          <stop offset="100%" stopColor="#0369a1"/>
        </linearGradient>
      </defs>
      <rect width="300" height="120" fill="url(#ocean)"/>
      {/* 波 */}
      <path d="M0 50 Q30 40 60 50 Q90 60 120 50 Q150 40 180 50 Q210 60 240 50 Q270 40 300 50 L300 120 L0 120Z" fill="rgba(255,255,255,0.2)"/>
      <path d="M0 65 Q40 55 80 65 Q120 75 160 65 Q200 55 240 65 Q270 72 300 65 L300 120 L0 120Z" fill="rgba(255,255,255,0.15)"/>
      {/* 魚 */}
      {[[50,35,'#fbbf24'],[130,60,'#f87171'],[210,40,'#34d399'],[270,70,'#a78bfa']].map(([x,y,c],i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="14" ry="8" fill={c}/>
          <polygon points={`${x+14},${y} ${x+22},${y-7} ${x+22},${y+7}`} fill={c}/>
          <circle cx={x-5} cy={y-2} r="2" fill="rgba(0,0,0,0.4)"/>
        </g>
      ))}
      {/* 泡 */}
      {[[30,80],[100,90],[200,85],[260,75]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="none" stroke="white" strokeWidth="1.5" opacity="0.6"/>
      ))}
      {/* 数式 */}
      {[['12+34', 20, 30], ['56+27', 160, 25], ['43+51', 30, 100]].map(([t,x,y]) => (
        <text key={t} x={x} y={y} fontSize="11" fontWeight="bold" fill="white" opacity="0.8">{t}</text>
      ))}
    </svg>
  );
}

export function World3Scene({ width = 300, height = 120 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 300 120" style={{ borderRadius: 16 }}>
      <defs>
        <radialGradient id="space" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#312e81"/>
          <stop offset="100%" stopColor="#0f0c29"/>
        </radialGradient>
      </defs>
      <rect width="300" height="120" fill="url(#space)"/>
      {/* 星 */}
      {Array.from({length: 40}, (_,i) => {
        const x = (i * 73 + 11) % 300;
        const y = (i * 47 + 7) % 120;
        const r = [0.8,1.2,1.5,0.6][i%4];
        return <circle key={i} cx={x} cy={y} r={r} fill="white" opacity={0.4+r*0.3}/>;
      })}
      {/* 惑星 */}
      <circle cx="60" cy="55" r="28" fill="#a78bfa"/>
      <ellipse cx="60" cy="55" rx="40" ry="8" fill="none" stroke="#c4b5fd" strokeWidth="3" opacity="0.7"/>
      <circle cx="60" cy="55" r="22" fill="#7c3aed"/>
      <circle cx="55" cy="48" r="5" fill="rgba(255,255,255,0.2)"/>

      <circle cx="210" cy="40" r="18" fill="#fb923c"/>
      <circle cx="210" cy="40" r="14" fill="#ea580c"/>
      <circle cx="206" cy="36" r="4" fill="rgba(255,255,255,0.2)"/>

      <circle cx="260" cy="85" r="12" fill="#34d399"/>
      <circle cx="260" cy="85" r="9" fill="#059669"/>

      {/* ロケット */}
      <g transform="translate(150,30) rotate(-30)">
        <ellipse cx="0" cy="0" rx="7" ry="18" fill="#e2e8f0"/>
        <polygon points="-7,8 7,8 0,20" fill="#f87171"/>
        <polygon points="-7,8 -14,18 -7,14" fill="#fbbf24"/>
        <polygon points="7,8 14,18 7,14" fill="#fbbf24"/>
        <circle cx="0" cy="-5" r="5" fill="#bae6fd"/>
        <ellipse cx="0" cy="20" rx="4" ry="8" fill="rgba(251,146,60,0.6)"/>
      </g>

      {/* 数式 */}
      {[['123+456', 5, 110], ['789+234', 180, 115]].map(([t,x,y]) => (
        <text key={t} x={x} y={y} fontSize="10" fontWeight="bold" fill="rgba(255,255,255,0.6)">{t}</text>
      ))}
    </svg>
  );
}
