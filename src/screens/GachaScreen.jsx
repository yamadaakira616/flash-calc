import { useState } from 'react';
import { rollGacha, RARITIES } from '../data/items';
import { GACHA_COST } from '../utils/gameLogic';
import ItemCard from '../components/ItemCard';

const Phase = { READY: 'ready', SPINNING: 'spinning', RESULT: 'result' };

function GachaMachine({ spinning }) {
  return (
    <svg width="160" height="180" viewBox="0 0 160 180">
      <defs>
        <linearGradient id="machineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a78bfa"/>
          <stop offset="100%" stopColor="#6366f1"/>
        </linearGradient>
        <radialGradient id="sphereGrad" cx="35%" cy="30%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.6)"/>
          <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>

      {/* 台座 */}
      <rect x="30" y="145" width="100" height="28" rx="10" fill="#4f46e5"/>
      <rect x="20" y="160" width="120" height="16" rx="8" fill="#4338ca"/>
      <text x="80" y="172" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">GACHA!</text>

      {/* 本体 */}
      <rect x="25" y="80" width="110" height="70" rx="12" fill="url(#machineGrad)"/>
      <rect x="28" y="83" width="104" height="64" rx="10" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>

      {/* 球体タンク */}
      <circle cx="80" cy="55" r="48" fill="#e0e7ff" opacity="0.9"/>
      <circle cx="80" cy="55" r="48" fill="none" stroke="#818cf8" strokeWidth="3"/>
      <circle cx="80" cy="55" r="48" fill="url(#sphereGrad)"/>

      {/* タンク内ボール */}
      {spinning ? (
        <>
          {[[45,40,'#f87171'],[95,35,'#fbbf24'],[65,65,'#34d399'],[100,60,'#a78bfa'],[55,50,'#60a5fa']].map(([x,y,c],i)=>(
            <circle key={i} cx={x} cy={y} r="10" fill={c} opacity="0.85">
              <animateTransform attributeName="transform" type="rotate" from={`0 80 55`} to={`360 80 55`} dur={`${0.3+i*0.1}s`} repeatCount="indefinite"/>
            </circle>
          ))}
        </>
      ) : (
        [[45,40,'#f87171'],[95,35,'#fbbf24'],[65,65,'#34d399'],[100,60,'#a78bfa'],[55,50,'#60a5fa']].map(([x,y,c],i)=>(
          <circle key={i} cx={x} cy={y} r="10" fill={c} opacity="0.85"/>
        ))
      )}

      {/* 出口 */}
      <rect x="55" y="128" width="50" height="20" rx="10" fill="#4338ca"/>
      <rect x="62" y="132" width="36" height="12" rx="6" fill="#312e81"/>

      {/* ハンドル */}
      <circle cx="130" cy="115" r="12" fill="#f59e0b"/>
      <circle cx="130" cy="115" r="8" fill="#fbbf24"/>
      <line x1="118" y1="115" x2="108" y2="115" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round"/>

      {/* デコ */}
      <text x="80" y="110" textAnchor="middle" fontSize="11" fill="white" fontWeight="bold" opacity="0.9">✨ ガチャ ✨</text>
    </svg>
  );
}

export default function GachaScreen({ state, onBack, onSpend, onAddToCollection }) {
  const { coins } = state;
  const [phase, setPhase] = useState(Phase.READY);
  const [result, setResult] = useState(null);

  function pull() {
    if (coins < GACHA_COST) return;
    onSpend(GACHA_COST);
    setPhase(Phase.SPINNING);
    setTimeout(() => {
      const item = rollGacha();
      onAddToCollection(item);
      setResult(item);
      setPhase(Phase.RESULT);
    }, 2000);
  }

  const rarity = result ? RARITIES[result.rarity] : null;

  return (
    <div style={{ minHeight:'100svh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:20, padding:24, textAlign:'center', position:'relative' }}>
      <button onClick={onBack} style={{ position:'absolute', top:16, left:16, fontSize:24, background:'none', border:'none', cursor:'pointer', padding:8 }}>←</button>

      <h2 style={{ margin:0, fontSize:28, fontWeight:900, textShadow:'2px 2px 0 #a855f7' }}>✨ ガチャ</h2>
      <div style={{ fontWeight:'bold', color:'#6b7280' }}>🪙 のこり {coins} まい</div>

      {phase === Phase.READY && (
        <>
          <GachaMachine spinning={false}/>
          <div style={{ fontSize:13, color:'#6b7280' }}>1かい 🪙{GACHA_COST} まい</div>
          <button onClick={pull} disabled={coins < GACHA_COST} style={{
            padding:'16px 40px', fontSize:20, fontWeight:900, borderRadius:24, border:'none',
            color:'white', cursor: coins < GACHA_COST ? 'not-allowed' : 'pointer',
            opacity: coins < GACHA_COST ? 0.4 : 1,
            background:'linear-gradient(135deg,#a855f7,#6366f1)',
            boxShadow:'0 6px 0 #4f46e5,0 8px 20px rgba(99,102,241,0.35)',
          }}>ガチャを引く！</button>

          {coins < GACHA_COST && (
            <p style={{ color:'#f87171', fontSize:13, margin:0 }}>コインが足りないよ！ゲームをしてあつめよう</p>
          )}

          {/* レアリティ表 */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, width:'100%', maxWidth:280 }}>
            {Object.entries(RARITIES).map(([key, r]) => (
              <div key={key} style={{
                display:'flex', alignItems:'center', gap:8, background:'white',
                borderRadius:12, padding:'8px 12px', border:`2px solid ${r.color}`,
              }}>
                <span style={{ color:r.color, fontWeight:900 }}>{'★'.repeat(r.stars)}</span>
                <span style={{ fontWeight:'bold', fontSize:13 }}>{r.label}</span>
                <span style={{ marginLeft:'auto', color:'#9ca3af', fontSize:12 }}>{r.weight}%</span>
              </div>
            ))}
          </div>
        </>
      )}

      {phase === Phase.SPINNING && (
        <>
          <GachaMachine spinning={true}/>
          <div style={{ fontSize:24, fontWeight:900, color:'#a855f7' }}>
            <span style={{ display:'inline-block', animation:'pulse 0.5s ease-in-out infinite' }}>
              ドキドキ…
            </span>
          </div>
        </>
      )}

      {phase === Phase.RESULT && result && (
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:16 }}>
          <div className="animate-gacha-reveal">
            <ItemCard item={result} size={140} owned={true}/>
          </div>
          <div style={{ fontWeight:900, fontSize:22 }}>{result.name}</div>
          <div style={{
            fontWeight:'bold', padding:'6px 16px', borderRadius:9999,
            color:'white', background:rarity.color, fontSize:14,
          }}>{'★'.repeat(rarity.stars)} {rarity.label}</div>

          <div style={{ display:'flex', gap:12 }}>
            <button onClick={pull} disabled={coins < GACHA_COST} style={{
              padding:'12px 24px', fontSize:16, fontWeight:900, borderRadius:20, border:'none',
              color:'white', opacity: coins < GACHA_COST ? 0.4 : 1,
              cursor: coins < GACHA_COST ? 'not-allowed' : 'pointer',
              background:'linear-gradient(135deg,#a855f7,#6366f1)',
              boxShadow:'0 4px 0 #4f46e5',
            }}>もう1回！</button>
            <button onClick={onBack} style={{
              padding:'12px 24px', fontSize:16, fontWeight:900, borderRadius:20, border:'none',
              color:'white', cursor:'pointer',
              background:'linear-gradient(135deg,#6b7280,#9ca3af)',
              boxShadow:'0 4px 0 #4b5563',
            }}>もどる</button>
          </div>
        </div>
      )}
    </div>
  );
}
