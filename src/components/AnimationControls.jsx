const DANCE_LABELS = {
  bounce: 'Bounce',
  sway: 'Sway',
  spin: 'Spin',
  disco: 'Disco',
};

const DANCE_EMOJIS = {
  bounce: '\u{1F3C0}',
  sway: '\u{1F3B6}',
  spin: '\u{1F300}',
  disco: '\u{1F483}',
};

function AnimationControls({
  isDancing,
  danceMode,
  speed,
  danceModes,
  onToggle,
  onModeChange,
  onSpeedChange,
}) {
  return (
    <div className="controls" role="toolbar" aria-label="Animation controls">
      <button
        className={`control-btn toggle-btn ${isDancing ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isDancing ? 'Pause animation' : 'Play animation'}
      >
        {isDancing ? '⏸ Pause' : '▶ Play'}
      </button>

      <div className="mode-selector">
        <span className="label">Dance:</span>
        <div className="mode-buttons" role="radiogroup" aria-label="Dance mode">
          {danceModes.map((mode) => (
            <button
              key={mode}
              className={`mode-btn ${danceMode === mode ? 'active' : ''}`}
              onClick={() => onModeChange(mode)}
              role="radio"
              aria-checked={danceMode === mode}
              aria-label={`${DANCE_LABELS[mode]} dance`}
            >
              {DANCE_EMOJIS[mode]} {DANCE_LABELS[mode]}
            </button>
          ))}
        </div>
      </div>

      <div className="speed-control">
        <span className="label">Speed: {speed.toFixed(2)}x</span>
        <input
          type="range"
          min="0.25"
          max="3"
          step="0.25"
          value={speed}
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          aria-label="Animation speed"
          className="speed-slider"
        />
      </div>
    </div>
  );
}

export default AnimationControls;
