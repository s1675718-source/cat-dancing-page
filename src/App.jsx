import { useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './App.css';

function App() {
  const {
    isDancing,
    danceMode,
    speed,
    danceModes,
    toggleDancing,
    changeDanceMode,
    nextDanceMode,
    changeSpeed,
  } = useAnimation();

  const handleKeyDown = useCallback(
    (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        toggleDancing();
      } else if (e.key === 'd' || e.key === 'D') {
        nextDanceMode();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        changeSpeed(speed + 0.25);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        changeSpeed(speed - 0.25);
      }
    },
    [toggleDancing, nextDanceMode, changeSpeed, speed]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <Layout>
      <DancingCat isDancing={isDancing} danceMode={danceMode} speed={speed} />
      <AnimationControls
        isDancing={isDancing}
        danceMode={danceMode}
        speed={speed}
        danceModes={danceModes}
        onToggle={toggleDancing}
        onModeChange={changeDanceMode}
        onSpeedChange={changeSpeed}
      />
    </Layout>
  );
}

export default App;
