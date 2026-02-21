function CatSvg({ isDancing }) {
  return (
    <svg
      viewBox="0 0 200 220"
      xmlns="http://www.w3.org/2000/svg"
      width="200"
      height="220"
      role="img"
      aria-label="Dancing cat"
    >
      {/* Tail */}
      <path
        d="M 50 160 Q 20 130, 25 100 Q 28 80, 40 85"
        fill="none"
        stroke="#ff9f43"
        strokeWidth="6"
        strokeLinecap="round"
        style={{
          transformOrigin: '50px 160px',
          animation: isDancing ? 'tailWag 0.4s ease-in-out infinite' : 'none',
        }}
      />

      {/* Body */}
      <ellipse cx="100" cy="155" rx="45" ry="35" fill="#ff9f43" />
      <ellipse cx="100" cy="155" rx="38" ry="28" fill="#ffbd69" />

      {/* Left leg */}
      <rect x="72" y="178" width="14" height="25" rx="7" fill="#ff9f43" />
      {/* Right leg */}
      <rect x="114" y="178" width="14" height="25" rx="7" fill="#ff9f43" />

      {/* Left arm */}
      <g
        style={{
          transformOrigin: '68px 140px',
          animation: isDancing ? 'pawWaveLeft 0.5s ease-in-out infinite' : 'none',
        }}
      >
        <rect x="55" y="135" width="13" height="28" rx="6" fill="#ff9f43" />
        <ellipse cx="61" cy="163" rx="7" ry="5" fill="#ffbd69" />
      </g>

      {/* Right arm */}
      <g
        style={{
          transformOrigin: '132px 140px',
          animation: isDancing ? 'pawWaveRight 0.5s ease-in-out infinite' : 'none',
        }}
      >
        <rect x="132" y="135" width="13" height="28" rx="6" fill="#ff9f43" />
        <ellipse cx="139" cy="163" rx="7" ry="5" fill="#ffbd69" />
      </g>

      {/* Head */}
      <circle cx="100" cy="100" r="40" fill="#ff9f43" />
      <circle cx="100" cy="105" r="33" fill="#ffbd69" />

      {/* Left ear */}
      <polygon points="68,70 60,35 88,60" fill="#ff9f43" />
      <polygon points="71,67 65,42 85,62" fill="#ffbd69" />

      {/* Right ear */}
      <polygon points="132,70 140,35 112,60" fill="#ff9f43" />
      <polygon points="129,67 135,42 115,62" fill="#ffbd69" />

      {/* Inner ears */}
      <polygon points="72,65 67,45 84,60" fill="#ff6b9d" />
      <polygon points="128,65 133,45 116,60" fill="#ff6b9d" />

      {/* Eyes */}
      <g
        style={{
          transformOrigin: '85px 95px',
          animation: isDancing ? 'eyeBlink 3s ease-in-out infinite' : 'none',
        }}
      >
        <ellipse cx="85" cy="95" rx="7" ry="8" fill="#2d3436" />
        <ellipse cx="83" cy="93" rx="2.5" ry="3" fill="white" />
      </g>
      <g
        style={{
          transformOrigin: '115px 95px',
          animation: isDancing ? 'eyeBlink 3s ease-in-out infinite 0.1s' : 'none',
        }}
      >
        <ellipse cx="115" cy="95" rx="7" ry="8" fill="#2d3436" />
        <ellipse cx="113" cy="93" rx="2.5" ry="3" fill="white" />
      </g>

      {/* Nose */}
      <polygon points="100,104 96,108 104,108" fill="#ff6b9d" />

      {/* Mouth */}
      <path
        d="M 92 112 Q 96 117, 100 112 Q 104 117, 108 112"
        fill="none"
        stroke="#2d3436"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Whiskers */}
      <line x1="60" y1="102" x2="80" y2="106" stroke="#2d3436" strokeWidth="1" />
      <line x1="58" y1="108" x2="78" y2="108" stroke="#2d3436" strokeWidth="1" />
      <line x1="60" y1="114" x2="80" y2="110" stroke="#2d3436" strokeWidth="1" />
      <line x1="140" y1="102" x2="120" y2="106" stroke="#2d3436" strokeWidth="1" />
      <line x1="142" y1="108" x2="122" y2="108" stroke="#2d3436" strokeWidth="1" />
      <line x1="140" y1="114" x2="120" y2="110" stroke="#2d3436" strokeWidth="1" />

      {/* Cheek blush */}
      <circle cx="75" cy="108" r="6" fill="#ff6b9d" opacity="0.3" />
      <circle cx="125" cy="108" r="6" fill="#ff6b9d" opacity="0.3" />
    </svg>
  );
}

export default CatSvg;
