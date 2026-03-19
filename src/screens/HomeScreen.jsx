import { GACHA_COST, TOTAL_LEVELS, WORLD_COLORS, getLevelConfig } from '../utils/gameLogic';
import { ITEMS } from '../data/items';
import Mascot from '../components/Mascot';

function FloatingDeco() {
  const items = ['⭐','🔢','➕','✨','🎯','💫','🔥','🎪'];
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none' }}>
      {items.map((emoji, i) => (
        <div key={i} style={{
          position:'absolute',
          left: `${(i * 13 + 5) % 90}%`,
          top: `${(i * 17 + 10) % 80}%`,
          fontSize: 16 + (i % 3) * 6,
          opacity: 0.12 + (i%3)*0.05,
          animation: `float ${3 + i*0.5}s ease-in-out infinite`,
          animationDelay: `${i*0.4}s`,
        }}>{emoji}</div>
      ))}
    </div>
  );
}

export default function HomeScreen({ state, onPlay, onGacha, onCollection, onLevelSelect }) {
  const { level, coins, collection, totalStars, bestCombo, levelStars } = state;
  const wc = WORLD_COLORS[getLevelConfig(level).world] || WORLD_COLORS[1];
  const clearedLevels = Object.keys(levelStars).length;

  return (
    <div style={{ position:'relative', minHeight:'100svh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:16, padding:20 }}>
      <FloatingDeco />

      {/* マスコット */}
      <div className="animate-float" style={{ position:'relative' }}>
        <Mascot size={130} mood={coins > 200 ? 'excited' : 'happy'} />
        {/* 吹き出し */}
        <div style={{
          position:'absolute', top:-18, right:-30,
          background:'white', borderRadius:12, padding:'4px 10px',
          border:'2px solid #93c5fd', fontSize:12, fontWeight:'bold',
          whiteSpace:'nowrap', boxShadow:'2px 2px 8px rgba(0,0,0,0.1)',
        }}>
          がんばろう！🎉
          <div style={{ position:'absolute', bottom:-8, left:16, width:0, height:0,
            borderLeft:'8px solid transparent', borderRight:'8px solid transparent', borderTop:'8px solid white' }}/>
        </div>
      </div>

      <h1 style={{ fontSize:36, fontWeight:900, textAlign:'center', margin:0, lineHeight:1.2,
        textShadow:'3px 3px 0 #f97316,5px 5px 0 #eab308' }}>
        フラッシュ<br/>あんざん
      </h1>

      {/* ステータスカード */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8, width:'100%', maxWidth:300 }}>
        {[
          { icon:'⭐', label:'レベル', val:level, bg:'#fef9c3', bc:'#fbbf24' },
          { icon:'🪙', label:'コイン', val:coins, bg:'#fef3c7', bc:'#f59e0b' },
          { icon:'🔥', label:'コンボ', val:bestCombo+'れん', bg:'#fee2e2', bc:'#ef4444' },
        ].map(({ icon, label, val, bg, bc }) => (
          <div key={label} style={{ background:bg, border:`2px solid ${bc}`, borderRadius:16, padding:'10px 4px', textAlign:'center' }}>
            <div style={{ fontSize:20 }}>{icon}</div>
            <div style={{ fontSize:11, color:'#6b7280', fontWeight:'bold' }}>{label}</div>
            <div style={{ fontSize:16, fontWeight:900 }}>{val}</div>
          </div>
        ))}
      </div>

      {/* 進捗 */}
      <div style={{ width:'100%', maxWidth:300 }}>
        <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, fontWeight:'bold', color:'#6b7280', marginBottom:4 }}>
          <span>クリア {clearedLevels}/{TOTAL_LEVELS}レベル</span>
          <span>⭐ {totalStars || 0}こ</span>
        </div>
        <div style={{ height:10, background:'#e5e7eb', borderRadius:9999, overflow:'hidden' }}>
          <div style={{ height:'100%', borderRadius:9999, transition:'width 0.5s',
            width:`${(clearedLevels/TOTAL_LEVELS)*100}%`,
            background:`linear-gradient(90deg,${wc.accent},#eab308)` }}/>
        </div>
      </div>

      {/* 現在レベルバッジ */}
      <div style={{ background:wc.bg, border:`2px solid ${wc.accent}`, color:wc.accent,
        borderRadius:16, padding:'8px 16px', fontWeight:'bold', fontSize:13, textAlign:'center' }}>
        いま: {getLevelConfig(level).label} · {getLevelConfig(level).ms/1000}秒/こ
      </div>

      {/* ボタン群 */}
      <div style={{ display:'flex', flexDirection:'column', gap:12, width:'100%', maxWidth:300 }}>
        <button onClick={onPlay} style={{
          width:'100%', padding:'18px 0', fontSize:22, fontWeight:900, borderRadius:24, border:'none',
          color:'white', cursor:'pointer', background:'linear-gradient(135deg,#f97316,#ef4444)',
          boxShadow:'0 6px 0 #b91c1c,0 8px 16px rgba(239,68,68,0.3)', transform:'translateY(0)',
          transition:'transform 0.1s',
        }}>🎮 あそぶ！(Lv.{level})</button>

        <button onClick={onLevelSelect} style={{
          width:'100%', padding:'14px 0', fontSize:18, fontWeight:900, borderRadius:24, border:'none',
          color:'white', cursor:'pointer', background:'linear-gradient(135deg,#10b981,#06b6d4)',
          boxShadow:'0 6px 0 #0891b2,0 8px 16px rgba(6,182,212,0.3)',
        }}>🗺️ レベルえらび</button>

        <div style={{ display:'flex', gap:10 }}>
          <button onClick={onGacha} disabled={coins < GACHA_COST} style={{
            flex:1, padding:'14px 0', fontSize:15, fontWeight:900, borderRadius:24, border:'none',
            color:'white', cursor:coins < GACHA_COST ? 'not-allowed' : 'pointer',
            opacity: coins < GACHA_COST ? 0.45 : 1,
            background:'linear-gradient(135deg,#a855f7,#6366f1)',
            boxShadow:'0 4px 0 #4f46e5',
          }}>✨ ガチャ<br/><span style={{ fontSize:12 }}>🪙{GACHA_COST}</span></button>

          <button onClick={onCollection} style={{
            flex:1, padding:'14px 0', fontSize:15, fontWeight:900, borderRadius:24, border:'none',
            color:'white', cursor:'pointer',
            background:'linear-gradient(135deg,#f59e0b,#ef4444)',
            boxShadow:'0 4px 0 #b91c1c',
          }}>📖 図鑑<br/><span style={{ fontSize:12 }}>{collection.length}/{ITEMS.length}</span></button>
        </div>
      </div>

      {coins < GACHA_COST && (
        <p style={{ color:'#9ca3af', fontSize:12, margin:0 }}>あと🪙{GACHA_COST-coins}でガチャ！</p>
      )}
    </div>
  );
}
