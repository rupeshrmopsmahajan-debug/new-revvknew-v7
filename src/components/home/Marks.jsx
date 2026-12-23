export function Highlight({ children, color = '#DC4A79', delay = 0 }) {
  return (
    <mark className="mk bg-transparent text-inherit" style={{ '--delay': `${delay}ms` }}>
      <svg
        className="mk-highlight"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M1 5.4 C 24 4.6, 52 5.5, 99 4.6"
          pathLength="1"
          fill="none"
          stroke={color}
          strokeWidth="8.4"
        />
      </svg>
      {children}
    </mark>
  );
}

export function Underline({ children, color = '#d74a7e', delay = 0 }) {
  return (
    <span className="mk" style={{ '--delay': `${delay}ms` }}>
      {children}
      <svg
        className="mk-underline"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M1 6.5 C 22 3.5, 48 4, 68 4.8 S 90 5.8, 99 3.5"
          pathLength="1"
          fill="none"
          stroke={color}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
