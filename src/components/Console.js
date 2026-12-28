// A generic handheld, drawn here, with a real nuubOS screenshot on its screen.
export default function Console({src, alt}) {
  const btn = (x, y, l) => (
    <g key={l}>
      <circle cx={x} cy={y + 4} r="21" fill="#0005" />
      <circle cx={x} cy={y} r="21" fill="#1a1c21" />
      <path d={`M${x - 17} ${y - 8}a19 19 0 0 1 34 0`} stroke="#fff3" strokeWidth="2" fill="none" />
      <text x={x} y={y + 7} textAnchor="middle" fontSize="19" fontWeight="700" fill="#d5d8de">{l}</text>
    </g>
  );
  const stick = (x, y) => (
    <g>
      <circle cx={x} cy={y} r="44" fill="#0004" />
      <circle cx={x} cy={y + 5} r="34" fill="#0c0d10" />
      <circle cx={x} cy={y} r="33" fill="#2a2d34" />
      <circle cx={x} cy={y} r="23" fill="#1d1f24" />
      <path d={`M${x - 26} ${y - 14}a30 30 0 0 1 52 0`} stroke="#fff3" strokeWidth="2" fill="none" />
    </g>
  );
  return (
    <svg className="console" viewBox="0 0 1000 470" role="img" aria-label={alt}>
      <defs>
        <linearGradient id="light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".25" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
        <clipPath id="screen"><rect x="236" y="38" width="528" height="396" rx="6" /></clipPath>
      </defs>
      <rect x="62" y="0" width="150" height="50" rx="20" fill="#1a1c21" />
      <rect x="788" y="0" width="150" height="50" rx="20" fill="#1a1c21" />
      <rect x="8" y="12" width="984" height="450" rx="96" fill="#eceef2" />
      <rect x="8" y="12" width="984" height="450" rx="96" fill="url(#light)" />
      <rect x="10" y="14" width="980" height="446" rx="94" fill="none" stroke="#fff4" strokeWidth="2" />
      <rect x="214" y="22" width="572" height="428" rx="20" fill="#08090b" />
      <image href={src} x="236" y="38" width="528" height="396" clipPath="url(#screen)" preserveAspectRatio="xMidYMid slice" />
      <path d="M92 116h38v38h38v38h-38v38h-38v-38h-38v-38h38z" transform="translate(3 -14)" fill="#0004" />
      <path d="M92 112h38v38h38v38h-38v38h-38v-38h-38v-38h38z" transform="translate(3 -14)" fill="#1a1c21" stroke="#1a1c21" strokeWidth="6" strokeLinejoin="round" />
      <circle cx="114" cy="155" r="10" fill="#0c0d10" />
      {stick(126, 318)}
      {btn(886, 105, 'X')}{btn(936, 155, 'A')}{btn(886, 205, 'B')}{btn(836, 155, 'Y')}
      {stick(874, 318)}
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={838 + i * 16} cy="408" r="4" fill="#0006" />)}
    </svg>
  );
}
