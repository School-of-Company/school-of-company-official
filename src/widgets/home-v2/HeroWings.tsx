import type { ReactNode } from "react";

// 띠 하나를 svg 한 장으로 그린다. 한 svg 안에서 도형을 움직이면 큰 blur가 매 프레임 다시 계산되지만,
// 장을 나눠 svg 자체를 옮기면 한 번 그린 그림을 GPU가 밀기만 하면 된다.
// overflow-visible: 옮겨질 때 잘린 가장자리가 드러나지 않게 한다.
function Layer({ blur, className = "", children }: { blur?: [id: string, std: number]; className?: string; children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 h-full w-full overflow-visible ${className}`}
    >
      {blur && (
        <filter id={blur[0]} filterUnits="userSpaceOnUse" x="-400" y="-400" width="2400" height="1700">
          <feGaussianBlur stdDeviation={blur[1]} />
        </filter>
      )}
      {children}
    </svg>
  );
}

// 히어로 배경: 대각선으로 흐르는 부드러운 빛 띠(비단 느낌)와 모서리를 감싸는 포인트색 면.
// 색은 globals.css의 --hw-* 변수로 라이트/다크를 나눠 관리한다. 뒤에 적은 장이 위에 쌓인다.
export default function HeroWings() {
  return (
    <>
      {/* 넓고 옅은 대각선 띠 */}
      <Layer blur={["hw-blur-band", 60]} className="hw-drift-a">
        <path
          d="M-200 860 C 300 640, 820 470, 1750 90"
          strokeWidth="300"
          strokeLinecap="round"
          fill="none"
          className="hw-band"
          filter="url(#hw-blur-band)"
        />
      </Layer>

      {/* 오른쪽 위 모서리를 감싸는 진한 포인트색 */}
      <Layer blur={["hw-blur-deep", 30]}>
        <path
          d="M1180 -120 C 1290 170, 1440 360, 1760 420 L 1760 -120 Z"
          className="hw-deep"
          filter="url(#hw-blur-deep)"
        />
      </Layer>

      {/* 오른쪽 아래에서 올라오는 코랄 띠 */}
      <Layer blur={["hw-blur-coral", 45]} className="hw-drift-b">
        <path
          d="M780 980 C 980 700, 1320 590, 1760 600 L 1760 1000 Z"
          className="hw-coral"
          filter="url(#hw-blur-coral)"
        />
      </Layer>

      {/* 왼쪽 아래 모서리의 진한 면 */}
      <Layer blur={["hw-blur-corner", 45]}>
        <ellipse cx="40" cy="900" rx="300" ry="170" className="hw-deep2" filter="url(#hw-blur-corner)" />
      </Layer>

      {/* 띠 위를 가로지르는 하이라이트 */}
      <Layer blur={["hw-blur-light", 30]} className="hw-drift-c">
        <path
          d="M-150 880 C 330 700, 860 560, 1500 250"
          strokeWidth="90"
          strokeLinecap="round"
          fill="none"
          className="hw-light"
          filter="url(#hw-blur-light)"
        />
      </Layer>
    </>
  );
}
