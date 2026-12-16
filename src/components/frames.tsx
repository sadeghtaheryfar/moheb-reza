const HEADER_WIDE =
  "M-6000 74H-168C-132 74 -110 80 -90 92C-70 104 -60 122 -34 126.5C-6 130 36 124 58 112C72 104 78 90 90 89C104 88 100 79.5 120 79.5H6000";
const HEADER_COMPACT =
  "M-6000 74H-118C-92 74 -86 84 -70 98C-54 113 -32 121 0 121C32 121 54 113 70 98C86 84 92 74 118 74H6000";

const FOOTER_START =
  "M-4 552C0 570 10 575 26 579C52 584 80 592 97 611C120 610 144 610 161 624.5H6000";
const FOOTER_END =
  "M4 552C0 570 -10 575 -28 578C-52 583 -80 592 -95 611C-118 608 -140 610 -155 624.5H-6000";

function Gold({ id }: { id: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="-640" x2="640" y1="0" y2="0">
      <stop offset="0" stopColor="#d9b25a" />
      <stop offset=".3" stopColor="#f4dc95" />
      <stop offset=".6" stopColor="#e0b95f" />
      <stop offset="1" stopColor="#f1d68a" />
    </linearGradient>
  );
}

export function HeaderFrame() {
  return (
    <svg className="header-frame" viewBox="0 0 1 1" aria-hidden="true">
      <defs>
        <Gold id="gold-header" />
        <linearGradient id="header-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#02341f" />
          <stop offset="1" stopColor="#013b21" />
        </linearGradient>
      </defs>
      {[HEADER_WIDE, HEADER_COMPACT].map((d, i) => (
        <g key={d} className={i ? "only-compact" : "only-wide"}>
          <path d={`${d}V-10H-6000Z`} fill="url(#header-fill)" />
          <path d={d} fill="none" stroke="url(#gold-header)" strokeWidth="1.6" />
        </g>
      ))}
    </svg>
  );
}

export function FooterFrame() {
  return (
    <div className="footer-frame" aria-hidden="true">
      {[FOOTER_START, FOOTER_END].map((d, i) => (
        <div key={d} className={i ? "footer-half footer-half-end" : "footer-half"}>
          <svg viewBox="0 550 1 1">
            <defs>
              <Gold id={`gold-footer-${i}`} />
            </defs>
            <path d={`${d}V2000H${i ? 4 : -4}Z`} fill="#013720" />
            <path d={d} fill="none" stroke={`url(#gold-footer-${i})`} strokeWidth="2.4" />
          </svg>
        </div>
      ))}
    </div>
  );
}

function plaquePath(w: number, h: number) {
  const m = h / 2;
  const r = w - 1;
  return [
    `M55 2H${r - 55}`,
    `C${r - 41} 2 ${r - 33} 10 ${r - 32} 23`,
    `C${r - 13} 27 ${r - 12} ${m - 11} ${r} ${m}`,
    `C${r - 12} ${m + 11} ${r - 13} ${h - 27} ${r - 32} ${h - 23}`,
    `C${r - 33} ${h - 10} ${r - 41} ${h - 2} ${r - 55} ${h - 2}`,
    `H55C41 ${h - 2} 33 ${h - 10} 32 ${h - 23}`,
    `C13 ${h - 27} 12 ${m + 11} 1 ${m}`,
    `C12 ${m - 11} 13 27 32 23`,
    `C33 10 41 2 55 2Z`,
  ].join("");
}

const plaques = [
  { w: 549, h: 112, className: "only-wide" },
  { w: 360, h: 112, className: "only-compact" },
];

export function PlaqueFrame() {
  return plaques.map(({ w, h, className }) => {
    const d = plaquePath(w, h);
    return (
      <svg
        key={w}
        className={`plaque-frame ${className}`}
        viewBox={`0 0 ${w} ${h}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`plaque-gold-${w}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3d98d" />
            <stop offset=".35" stopColor="#d9b15a" />
            <stop offset=".65" stopColor="#f6e2a3" />
            <stop offset="1" stopColor="#cfa44d" />
          </linearGradient>
          <clipPath id={`plaque-clip-${w}`}>
            <path d={d} />
          </clipPath>
        </defs>
        <path d={d} fill="#013720" />
        <path
          d={d}
          fill="none"
          stroke="#0a7a45"
          strokeWidth="7.5"
          clipPath={`url(#plaque-clip-${w})`}
        />
        <path d={d} fill="none" stroke={`url(#plaque-gold-${w})`} strokeWidth="2" />
      </svg>
    );
  });
}

const LONG_PETAL = "M0 0C3.6 -3 3.4 -7 0 -9.8C-3.4 -7 -3.6 -3 0 0Z";
const SHORT_PETAL = "M0 0C3 -2.5 2.8 -6 0 -8C-2.8 -6 -3 -2.5 0 0Z";

export function Rosette() {
  return (
    <svg className="rosette" viewBox="-21 -10 42 20" aria-hidden="true">
      <g fill="#f0d083" stroke="#8a6420" strokeWidth=".5">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle})`}
            d={angle % 90 ? SHORT_PETAL : LONG_PETAL}
          />
        ))}
        <circle r="2" fill="#fff0bd" />
      </g>
      <path
        d="M-20 0 -16.5 -2.2 -12.5 0 -16.5 2.2ZM20 0 16.5 -2.2 12.5 0 16.5 2.2Z"
        fill="#f0d083"
      />
    </svg>
  );
}

export function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 112 26" aria-hidden="true">
      <defs>
        <linearGradient id="flourish-line" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#e9c76f" />
          <stop offset="1" stopColor="#e9c76f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke="#e9c76f"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1 13h6" />
        <path d="M7 13c5 0 7-5 12-5 3 0 5 2 5 5s-2 5-5 5c-5 0-7-5-12-5Z" />
        <path d="M43 13c-5 0-7-5-12-5-3 0-5 2-5 5s2 5 5 5c5 0 7-5 12-5Z" />
        <path d="M25 10c-5-2-6-8 0-8.5 6 .5 5 6.5 0 8.5Z" />
        <path d="M25 16c-5 2-6 8 0 8.5 6-.5 5-6.5 0-8.5Z" />
      </g>
      <circle cx="25" cy="13" r="1.5" fill="#f6e2a3" />
      <path d="M7 13 10 11l3 2-3 2ZM37 13l3-2 3 2-3 2Z" fill="#e9c76f" />
      <rect x="43" y="12.3" width="69" height="1.4" fill="url(#flourish-line)" />
    </svg>
  );
}
