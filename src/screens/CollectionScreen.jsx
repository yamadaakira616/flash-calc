import { ITEMS, RARITIES } from '../data/items';
import ItemCard from '../components/ItemCard';

const TYPE_LABELS = {
  character: '🐾 キャラクター',
  avatar:    '👗 アバター',
  badge:     '🏅 バッジ',
  bg:        '🖼️ はいけい',
};

export default function CollectionScreen({ state, onBack }) {
  const { collection } = state;
  const collectedIds = new Set(collection.map(c => c.id));
  const types = ['character', 'avatar', 'badge', 'bg'];

  return (
    <div style={{ minHeight:'100svh', padding:16, paddingBottom:32 }}>
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16, paddingTop:8 }}>
        <button onClick={onBack} style={{ fontSize:24, background:'none', border:'none', cursor:'pointer', padding:8 }}>←</button>
        <h2 style={{ margin:0, fontSize:22, fontWeight:900 }}>📖 コレクション</h2>
        <span style={{ marginLeft:'auto', color:'#6b7280', fontWeight:'bold' }}>{collectedIds.size}/{ITEMS.length}</span>
      </div>

      {/* 進捗バー */}
      <div style={{ height:8, background:'#e5e7eb', borderRadius:9999, marginBottom:20, overflow:'hidden' }}>
        <div style={{
          height:'100%', borderRadius:9999, transition:'width 0.5s',
          width:`${(collectedIds.size/ITEMS.length)*100}%`,
          background:'linear-gradient(90deg,#a855f7,#6366f1)',
        }}/>
      </div>

      {types.map(type => {
        const items = ITEMS.filter(i => i.type === type);
        const ownedCount = items.filter(i => collectedIds.has(i.id)).length;
        return (
          <div key={type} style={{ marginBottom:28 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
              <h3 style={{ margin:0, fontSize:16, fontWeight:900, color:'#374151' }}>{TYPE_LABELS[type]}</h3>
              <span style={{ fontSize:12, color:'#6b7280', fontWeight:'bold' }}>{ownedCount}/{items.length}</span>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
              {items.map(item => (
                <ItemCard key={item.id} item={item} size={72} owned={collectedIds.has(item.id)} showName={true}/>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
