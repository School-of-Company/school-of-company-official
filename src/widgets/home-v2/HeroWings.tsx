// 히어로 배경: 대각선으로 흐르는 부드러운 빛 띠(비단 느낌)와 모서리를 감싸는 포인트색 면.
// 색은 globals.css의 --hw-* 변수로 라이트/다크를 나눠 관리한다.
export default function HeroWings() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        {(
          [
            ["hw-b30", 30],
            ["hw-b45", 45],
            ["hw-b60", 60],
          ] as const
        ).map(([id, std]) => (
          <filter
            key={id}
            id={id}
            filterUnits="userSpaceOnUse"
            x="-400"
            y="-400"
            width="2400"
            height="1700"
          >
            <feGaussianBlur stdDeviation={std} />
          </filter>
        ))}
      </defs>

      <rect width="1600" height="900" className="hw-base" />

      {/* 넓고 옅은 대각선 띠 */}
      <g className="hw-drift-a">
        <path
          d="M-200 860 C 300 640, 820 470, 1750 90"
          strokeWidth="300"
          strokeLinecap="round"
          fill="none"
          className="hw-band"
          filter="url(#hw-b60)"
        />
      </g>

      {/* 오른쪽 위 모서리를 감싸는 진한 포인트색 */}
      <path
        d="M1180 -120 C 1290 170, 1440 360, 1760 420 L 1760 -120 Z"
        className="hw-deep"
        filter="url(#hw-b30)"
      />

      {/* 오른쪽 아래에서 올라오는 코랄 띠 */}
      <g className="hw-drift-b">
        <path
          d="M780 980 C 980 700, 1320 590, 1760 600 L 1760 1000 Z"
          className="hw-coral"
          filter="url(#hw-b45)"
        />
      </g>

      {/* 왼쪽 아래 모서리의 진한 면 */}
      <ellipse cx="40" cy="900" rx="300" ry="170" className="hw-deep2" filter="url(#hw-b45)" />

      {/* 띠 위를 가로지르는 하이라이트 */}
      <g className="hw-drift-c">
        <path
          d="M-150 880 C 330 700, 860 560, 1500 250"
          strokeWidth="90"
          strokeLinecap="round"
          fill="none"
          className="hw-light"
          filter="url(#hw-b30)"
        />
      </g>
    </svg>
  );
}
