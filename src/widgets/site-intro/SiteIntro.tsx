"use client";

import { useEffect, useState } from "react";
import { useAnimate } from "framer-motion";

/*
  사이트 인트로
  1) 선 긋기   화면 중앙에 S 윤곽선이 크게 그려진다. 가운데 조각부터.
  2) 색칠      붉은색이 넓은 그라데이션으로 사선을 따라 서서히 차오른다.
  3) 퇴장      배경이 위로 걷히며(커튼) 히어로가 드러나고, 로고도 함께 사라진다.
*/

// 중앙 로고 너비.
const MARK_SIZE = "min(27vw, 246px)";
const VIEWBOX = "0 41 126 106.22";

// S 리본 세 조각(LogoMark와 같은 경로).
const PIECES = [
  "M122.582 72.774C130.099 80.0168 125.65 94.1099 117.672 94.1099H84.9939C96.0401 86.8648 92.6646 78.2997 89.5962 74.9227C86.5309 71.5493 54.7005 41.0796 54.6174 41H89.5962C89.5962 41 115.064 65.5313 122.582 72.774Z",
  "M50.3459 41C39.2997 48.245 42.6752 56.8102 45.7436 60.1871C48.8092 63.5609 80.643 94.0338 80.7224 94.1099H80.6987C80.7877 94.1956 106.179 118.654 113.683 125.884C121.201 133.127 116.751 147.22 108.774 147.22H76.0955C87.1414 139.975 83.7671 131.41 80.6987 128.033C77.6328 124.658 45.7704 94.1591 45.7189 94.1099H45.7436C45.7436 94.1099 20.2758 69.5786 12.7583 62.3358C5.24084 55.093 9.68993 41 17.6677 41H50.3459Z",
  "M41.4474 94.1099C30.4014 101.355 33.7767 109.92 36.8451 113.297C39.9138 116.674 71.8249 147.22 71.8249 147.22H36.8451C36.8451 147.22 11.3773 122.688 3.85981 115.446C-3.65742 108.203 0.791565 94.11 8.7692 94.1099H41.4474Z",
];
// 가운데 조각이 먼저, 바깥 두 조각이 뒤따른다(히어로 글자가 가운데부터 퍼지는 것과 같은 리듬).
const PIECE_ORDER = [1, 0, 1];

// 이징. 기본 ease/linear는 쓰지 않는다.
const EASE_DRAW = [0.65, 0, 0.35, 1] as const; // 선 긋기: 천천히 시작해 천천히 멈춤
const EASE_OUT = [0.22, 1, 0.36, 1] as const; // 등장: 빠르게 들어와 길게 감속
const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const; // 커튼: 묵직하게 출발해 빠르게 걷힘
const EASE_FILL = [0.37, 0, 0.63, 1] as const; // 색칠: 처음부터 끝까지 고르게 서서히
const EASE_SOFT = [0.33, 0, 0.2, 1] as const; // 색 전환: 살며시 출발해 길게 감속

// 사선 색칠. 경계선이 보이지 않도록 로고 전체에 걸친 넓은(90%) 그라데이션이 서서히 지나간다.
// --wipe가 0%면 전부 투명, 190%면 전부 불투명.
const WIPE_FROM = "0%";
const WIPE_TO = "190%";
const WIPE_MASK = "linear-gradient(115deg, #000 calc(var(--wipe) - 90%), transparent var(--wipe))";

// 사이트 안에서 다른 페이지 갔다가 홈으로 돌아올 때는 다시 재생하지 않도록.
let played = false;

// 새로고침(페이지 로드)마다 재생한다. 동작 줄이기 설정이면 생략.
function shouldSkip() {
  return played || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function SiteIntro() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (shouldSkip()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDone(true);
      return;
    }

    // body의 overflow는 Header(모바일 메뉴)가 관리하므로 html 쪽을 잠근다.
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const unlockScroll = () => {
      html.style.overflow = prevOverflow;
    };
    window.scrollTo(0, 0);
    // StrictMode(dev)에서는 effect가 두 번 돈다. 첫 실행은 cleanup에서 취소되고
    // 두 번째 실행이 처음부터 다시 재생하므로, played는 끝까지 재생된 뒤에만 켠다.
    let disposed = false;
    let exiting = false;

    const mark = "[data-intro-mark]";
    const strokes = "[data-intro-strokes]";
    const fill = "[data-intro-fill]";
    const stroke = (i: number) => `[data-intro-stroke="${i}"]`;

    const finish = () => {
      played = true;
      setDone(true);
    };

    // 배경은 커튼처럼 위로 걷히고, 로고도 함께 사라진다.
    const exit = async () => {
      if (exiting) return;
      exiting = true;
      unlockScroll();
      await Promise.all([
        animate(mark, { y: -36, opacity: 0 }, { duration: 0.45, ease: EASE_CURTAIN }),
        animate("[data-intro-bg]", { y: "-100%" }, { duration: 0.8, delay: 0.1, ease: EASE_CURTAIN }),
      ]);
      if (!disposed) finish();
    };

    const run = async () => {
      // 1) 선 긋기. 로고 전체가 흐릿하게 아주 살짝(3%) 다가오고, 선은 옅게 시작해 또렷해진다.
      animate(
        mark,
        { opacity: [0, 1], scale: [0.97, 1], filter: ["blur(4px)", "blur(0px)"] },
        { duration: 1.2, ease: EASE_OUT },
      );
      animate(strokes, { opacity: [0, 1] }, { duration: 0.6, ease: EASE_OUT });
      PIECES.forEach((_, i) =>
        animate(
          stroke(i),
          { pathLength: [0, 1] },
          { duration: 0.8, delay: PIECE_ORDER[i] * 0.1, ease: EASE_DRAW },
        ),
      );
      // 선의 끝부분이 느려지는 구간에 색칠을 겹쳐 시작해, 멈칫하는 느낌 없이 이어지게 한다.
      await wait(650);
      if (disposed || exiting) return;

      // 2) 라인이 거의 다 그어지면, 부드러운 경계의 붉은 면이 사선으로 번지듯 칠해진다.
      //    칠해지는 동안 윤곽선은 면 속으로 스며들듯 사라진다.
      await Promise.all([
        animate(fill, { "--wipe": [WIPE_FROM, WIPE_TO] }, { duration: 1.0, ease: EASE_FILL }),
        animate(strokes, { opacity: 0 }, { duration: 0.6, delay: 0.35, ease: EASE_SOFT }),
      ]);
      if (disposed || exiting) return;

      await wait(200);
      if (disposed || exiting) return;

      // 3) 퇴장.
      await exit();
    };

    run();

    return () => {
      disposed = true;
      unlockScroll();
    };
  }, [animate, scope]);

  if (done) return null;

  return (
    <div
      ref={scope}
      data-site-intro
      aria-hidden
      className="fixed inset-0 z-100"
    >
      <div data-intro-bg className="absolute inset-0 bg-bg will-change-transform" />

      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: MARK_SIZE }}
      >
        <div data-intro-mark className="relative opacity-0 will-change-transform">
          <div className="relative">
            {/* 칠해지는 면. 라인이 다 그어진 뒤 부드러운 사선 마스크로 왼쪽부터 번지듯 칠한다. */}
            <svg
              data-intro-fill
              viewBox={VIEWBOX}
              className="block h-auto w-full"
              style={
                {
                  "--wipe": WIPE_FROM,
                  maskImage: WIPE_MASK,
                  WebkitMaskImage: WIPE_MASK,
                } as React.CSSProperties
              }
            >
              {PIECES.map((d) => (
                <path key={d} d={d} fill="url(#intro-stroke)" />
              ))}
            </svg>

            {/* 윤곽선. framer-motion의 pathLength(0→1)로 긋는다. */}
            <svg
              data-intro-strokes
              viewBox={VIEWBOX}
              className="absolute inset-0 h-full w-full overflow-visible opacity-0"
            >
              <defs>
                {/* 로고 심볼과 같은 붉은 그라디언트를 선에 입힌다. */}
                <linearGradient
                  id="intro-stroke"
                  x1="63.2207"
                  y1="41"
                  x2="63.2207"
                  y2="147.22"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FF3B5C" />
                  <stop offset="1" stopColor="#FF6E86" />
                </linearGradient>
              </defs>
              {PIECES.map((d, i) => (
                <path
                  key={d}
                  d={d}
                  data-intro-stroke={i}
                  fill="none"
                  stroke="url(#intro-stroke)"
                  strokeWidth={0.9}
                  strokeLinejoin="round"
                />
              ))}
            </svg>
          </div>

        </div>
      </div>
    </div>
  );
}
