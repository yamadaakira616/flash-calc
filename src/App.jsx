import { useState } from 'react';
import { useGameState } from './hooks/useGameState';
import HomeScreen from './screens/HomeScreen';
import GameScreen from './screens/GameScreen';
import GachaScreen from './screens/GachaScreen';
import CollectionScreen from './screens/CollectionScreen';
import LevelSelectScreen from './screens/LevelSelectScreen';
import './index.css';

const Screen = { HOME:'home', GAME:'game', GACHA:'gacha', COLLECTION:'collection', LEVEL_SELECT:'level_select' };
const BG_GRADIENTS = {
  space:   'linear-gradient(135deg,#0f0c29,#302b63,#24243e)',
  rainbow: 'linear-gradient(135deg,#f9a8d4,#fde68a,#a7f3d0)',
  ocean:   'linear-gradient(135deg,#1e3a5f,#0ea5e9)',
  forest:  'linear-gradient(135deg,#16a34a,#84cc16)',
  snow:    'linear-gradient(135deg,#bae6fd,#e0f2fe)',
  gold:    'linear-gradient(135deg,#78350f,#d97706,#fef3c7)',
};
const DEFAULT_BG = 'linear-gradient(135deg,#fef9c3,#fce7f3,#dbeafe)';

export default function App() {
  const [screen, setScreen] = useState(Screen.HOME);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const { state, addCoins, spendCoins, levelUp, saveStars, updateBestCombo, incTotalPlayed, addToCollection } = useGameState();

  function handleLevelSelect(lv) {
    // 選択したレベルでゲーム開始（stateのlevelを一時的に上書き）
    setSelectedLevel(lv);
    setScreen(Screen.GAME);
  }

  const bg = state.equippedBg && BG_GRADIENTS[state.equippedBg] ? BG_GRADIENTS[state.equippedBg] : DEFAULT_BG;
  const gameState = selectedLevel ? { ...state, level: selectedLevel } : state;

  return (
    <div className="max-w-sm mx-auto relative overflow-hidden" style={{ minHeight:'100svh', background:bg }}>
      {screen === Screen.HOME && (
        <HomeScreen state={state} onPlay={() => { setSelectedLevel(null); setScreen(Screen.GAME); }}
          onGacha={() => setScreen(Screen.GACHA)}
          onCollection={() => setScreen(Screen.COLLECTION)}
          onLevelSelect={() => setScreen(Screen.LEVEL_SELECT)} />
      )}
      {screen === Screen.GAME && (
        <GameScreen state={gameState}
          onBack={() => { setSelectedLevel(null); setScreen(Screen.HOME); }}
          onEarnCoins={addCoins}
          onLevelUp={levelUp}
          onSaveStars={(lv, stars) => saveStars(selectedLevel || lv, stars)}
          onBestCombo={updateBestCombo}
          onIncPlayed={incTotalPlayed} />
      )}
      {screen === Screen.GACHA && (
        <GachaScreen state={state} onBack={() => setScreen(Screen.HOME)}
          onSpend={spendCoins} onAddToCollection={addToCollection} />
      )}
      {screen === Screen.COLLECTION && (
        <CollectionScreen state={state} onBack={() => setScreen(Screen.HOME)} />
      )}
      {screen === Screen.LEVEL_SELECT && (
        <LevelSelectScreen state={state} onBack={() => setScreen(Screen.HOME)} onSelect={handleLevelSelect} />
      )}
    </div>
  );
}
