import Image from "next/image";

const WAVES = [
  "M0 0C18 -10 34 8 54 0S82 -8 96 -2V42C82 36 74 50 54 46S18 38 0 48Z",
  "M0 0C18 9 34 -9 54 2S82 9 96 3V47C82 53 74 39 54 48S18 56 0 48Z",
];

export function Skyline() {
  return (
    <div className="skyline" aria-hidden="true">
      <Image src="/images/footer-skyline.png" alt="" width={1310} height={420} unoptimized />
      <span className="dome-shine" />
      <svg viewBox="0 0 1310 420">
        <path d="M618 122V66" stroke="#ecca78" strokeWidth="4" strokeLinecap="round" />
        <g transform="translate(619 67) scale(0.48)" fill="#f3d88c">
          <path className="flag-wave" d={WAVES[0]}>
            <animate
              attributeName="d"
              dur="1.8s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.5;1"
              keySplines=".45 0 .55 1;.45 0 .55 1"
              values={`${WAVES[0]};${WAVES[1]};${WAVES[0]}`}
            />
          </path>
          <path className="flag-still" d={WAVES[0]} />
        </g>
        <g transform="translate(588 186)">
          <path
            className="dome-spark"
            d="M0 -46C3 -10 10 -3 46 0C10 3 3 10 0 46C-3 10 -10 3 -46 0C-10 -3 -3 -10 0 -46Z"
            fill="#fffbe6"
          />
        </g>
      </svg>
    </div>
  );
}
