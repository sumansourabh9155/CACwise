/**
 * Card illustrations for the "four leaks" section.
 * Hand-built (not exported from Figma) so each one is centred, fills its frame
 * and uses the brand colours. All share one 216 × 120 canvas.
 */
const INK = "#171717";
const ORANGE = "#ff4d00";
const PEACH = "#ffc2a8";

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg
      viewBox="0 0 216 120"
      role="img"
      aria-label={label}
      className="block h-auto w-full overflow-hidden rounded-[14px] font-sans"
    >
      <rect width="216" height="120" fill="#faf6f1" />
      {children}
    </svg>
  );
}

/** 01 — some orders never reach Meta */
export function LeakOne() {
  const ys = [24, 48, 72, 96];
  const lost = new Set([24, 96]);
  return (
    <Frame label="Four orders, two of them never reach Meta">
      {ys.map((y) =>
        lost.has(y) ? (
          <g key={y}>
            <line x1="52" y1={y} x2="88" y2={y + (60 - y) * 0.36} stroke="#cfc8bb" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d={`M92 ${y + (60 - y) * 0.36 - 4} l8 8 m0 -8 l-8 8`} stroke={ORANGE} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        ) : (
          <line key={y} x1="52" y1={y} x2="118" y2="60" stroke={ORANGE} strokeWidth="1.8" />
        ),
      )}
      {ys.map((y) => (
        <ellipse
          key={`c${y}`}
          cx="44"
          cy={y}
          rx="6.5"
          ry="9"
          fill={lost.has(y) ? "#faf6f1" : ORANGE}
          stroke={lost.has(y) ? "#cfc8bb" : ORANGE}
          strokeWidth="1.5"
        />
      ))}
      <rect x="118" y="36" width="66" height="48" rx="13" fill={INK} />
      <text x="151" y="66" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff">
        Meta
      </text>
    </Frame>
  );
}

/** 02 — look-alike ads are treated as one */
export function LeakTwo() {
  return (
    <Frame label="Four look-alike ads that Meta treats as one">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${25 + i * 44} 20)`}>
          <rect width="34" height="42" rx="9" fill={PEACH} />
          <rect x="7" y="16" width="20" height="11" rx="3.5" fill={ORANGE} />
        </g>
      ))}
      <path d="M25 72v6h166v-6" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="108" y="99" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INK}>
        Meta treats these as 1 ad
      </text>
    </Frame>
  );
}

/** 03 — budget split across many tiny ad sets */
export function LeakThree() {
  const bars = [14, 24, 12, 21, 12, 24, 13, 21, 11, 22, 12];
  return (
    <Frame label="Eleven tiny ad sets, none with enough data to learn">
      <text x="108" y="25" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ORANGE}>
        Data needed to learn
      </text>
      <line x1="22" y1="38" x2="194" y2="38" stroke={ORANGE} strokeWidth="1.8" strokeDasharray="4 4" />
      {bars.map((h, i) => (
        <rect key={i} x={23 + i * 16} y={92 - h} width="10" height={h} rx="2" fill="#e7e0d3" />
      ))}
      <text x="108" y="111" textAnchor="middle" fontSize="10.5" fill="#5f5a52">
        11 ad sets, none get there
      </text>
    </Frame>
  );
}

/** 04 — the page is slow and loses the click */
export function LeakFour() {
  return (
    <Frame label="A page still loading after three seconds">
      <rect x="28" y="34" width="150" height="58" rx="9" fill="#fff" stroke="#d9d3c7" strokeWidth="1.6" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={40 + i * 9} cy="45" r="2.4" fill="#d9d3c7" />
      ))}
      <rect x="40" y="62" width="126" height="7" rx="3.5" fill="#efebe3" />
      <rect x="40" y="62" width="44" height="7" rx="3.5" fill={ORANGE} />
      <text x="103" y="84" textAnchor="middle" fontSize="10.5" fill="#5f5a52">
        Loading…
      </text>
      <ellipse cx="172" cy="32" rx="24" ry="13" fill={INK} />
      <text x="172" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#fff">
        3s+
      </text>
    </Frame>
  );
}
