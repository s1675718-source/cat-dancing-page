import CatSvg from '../assets/images/CatSvg';

const DANCE_LABELS = {
  bounce: 'Bounce',
  sway: 'Sway',
  spin: 'Spin',
  disco: 'Disco',
};

function MusicNotes({ isDancing }) {
  if (!isDancing) return null;

  const notes = ['♪', '♫', '♬', '♩'];
  return (
    <div className="music-notes" aria-hidden="true">
      {notes.map((note, i) => (
        <span
          key={i}
          className="music-note"
          style={{
            left: `${15 + i * 22}%`,
            animationDelay: `${i * 0.4}s`,
            fontSize: `${1.2 + Math.random() * 0.8}rem`,
          }}
        >
          {note}
        </span>
      ))}
    </div>
  );
}

function DancingCat({ isDancing, danceMode, speed }) {
  const animationClass = isDancing ? `dance-${danceMode}` : 'dance-paused';

  return (
    <div className="dancing-cat-container">
      <MusicNotes isDancing={isDancing} />
      <div
        className={`cat-wrapper ${animationClass}`}
        style={{ animationDuration: `${1 / speed}s` }}
        onClick={() => {}}
        aria-label={`Cat is ${isDancing ? `dancing ${DANCE_LABELS[danceMode]}` : 'paused'}`}
      >
        <CatSvg isDancing={isDancing} />
      </div>
      {isDancing && (
        <div className="shadow" style={{ animationDuration: `${1 / speed}s` }} />
      )}
    </div>
  );
}

export default DancingCat;
