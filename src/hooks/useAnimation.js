import { useState, useCallback } from 'react';

const DANCE_MODES = ['bounce', 'sway', 'spin', 'disco'];

export function useAnimation() {
  const [isDancing, setIsDancing] = useState(true);
  const [danceMode, setDanceMode] = useState('bounce');
  const [speed, setSpeed] = useState(1);

  const toggleDancing = useCallback(() => {
    setIsDancing((prev) => !prev);
  }, []);

  const changeDanceMode = useCallback((mode) => {
    if (DANCE_MODES.includes(mode)) {
      setDanceMode(mode);
    }
  }, []);

  const nextDanceMode = useCallback(() => {
    setDanceMode((prev) => {
      const idx = DANCE_MODES.indexOf(prev);
      return DANCE_MODES[(idx + 1) % DANCE_MODES.length];
    });
  }, []);

  const changeSpeed = useCallback((newSpeed) => {
    setSpeed(Math.max(0.25, Math.min(3, newSpeed)));
  }, []);

  return {
    isDancing,
    danceMode,
    speed,
    danceModes: DANCE_MODES,
    toggleDancing,
    changeDanceMode,
    nextDanceMode,
    changeSpeed,
  };
}
