const art = {
  privacy: (
    <g transform="translate(470 200)">
      {[1, 1.55, 2.1, 2.65, 3.2].map((scale) => (
        <path
          key={scale}
          d="M0-70 60-46V4C60 40 34 64 0 78-34 64-60 40-60 4v-50Z"
          transform={`scale(${scale})`}
          strokeOpacity={0.9 - scale * 0.24}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path d="m-24 2 17 18 32-36" strokeWidth="7" />
    </g>
  ),

  cookies: (
    <g transform="translate(455 200)">
      <path d="M110 0A110 110 0 1 1 20-108a34 34 0 0 0 40 42 34 34 0 0 0 36 40 20 20 0 0 0 14 26Z" />
      <circle r="150" strokeDasharray="2 12" strokeOpacity=".5" />
      <g fill="currentColor" stroke="none">
        <circle cx="-48" cy="-36" r="14" />
        <circle cx="22" cy="14" r="11" />
        <circle cx="-34" cy="48" r="16" />
        <circle cx="44" cy="62" r="9" />
        <circle cx="-4" cy="-62" r="8" />
        <circle cx="120" cy="-78" r="7" />
        <circle cx="142" cy="-48" r="4" />
      </g>
    </g>
  ),

  contact: (
    <g transform="translate(0 228) scale(1 0.5)">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M-20 ${300 + i * 18}C100 ${230 + i * 22} 200 ${390 + i * 8} 320 ${310 + i * 14}S520 ${220 + i * 24} 620 ${290 + i * 16}`}
          strokeOpacity={0.8 - i * 0.12}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </g>
  ),
};

const anchor = { privacy: 'xMaxYMid', cookies: 'xMaxYMid', contact: 'xMidYMax' };

export default function HeroBackdrop({ variant = 'privacy' }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-radial-[at_85%_20%] from-primary/45 to-transparent to-60%" />
      <div className="absolute inset-0 bg-radial-[at_0%_100%] from-primary/25 to-transparent to-50%" />
      <svg
        viewBox="0 0 600 400"
        preserveAspectRatio={`${anchor[variant]} slice`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`absolute inset-0 size-full text-primary ${
          variant === 'contact' ? '' : 'opacity-35 md:opacity-100'
        }`}
      >
        {art[variant]}
      </svg>
    </div>
  );
}
