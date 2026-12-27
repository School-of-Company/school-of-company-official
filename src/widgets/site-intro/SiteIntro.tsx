"use client";

import { useEffect, useRef, useState } from "react";

/*
  사이트 인트로 (약 4.6초)
  1) 선 긋기   화면 중앙에 S 윤곽선이 크게 그려진다. 가운데 조각부터.
  2) 색칠      붉은색이 넓은 그라데이션으로 사선을 따라 서서히 차오른다.
  3) 펼치기    S가 작아지며 왼쪽으로 비켜나고, 그 옆에 "start"가 나타난다(헤더 로고와 같은 배치).
     "up"      "start"만 잠깐 보인 뒤, 길게 늘어난 붉은 글자가 페이지 맨 아래에서 올라와 원래 길이로 줄고
               글자색(다크: 흰색, 라이트: 검정)으로 바뀐다.
  4) 퇴장      배경이 위로 걷히며(커튼) 히어로가 드러나고, 로고는 헤더 왼쪽 위 로고 자리로 올라가 앉는다.
  화면 아무 곳이나 클릭하거나 키를 누르면 바로 4)로 넘어간다.

  성능: 선 긋기(stroke-dashoffset)를 뺀 모든 움직임은 transform과 opacity만 쓴다. 이 둘은 브라우저가
  메인 스레드와 별개로 처리하므로, 느린 기기에서 페이지를 준비하느라 바빠도 끊기지 않는다.
  mask, filter, path의 d, color, stroke-width는 매 프레임 다시 그려야 하므로 애니메이션하지 않는다.
*/

// 가로형 로고 전체의 너비와 좌표계. Logo.tsx의 좌표를 그대로 쓰고 위아래 여백만 잘라냈다.
const LOCKUP_WIDTH = "min(84vw, 760px)";
const LOCKUP_VIEWBOX = "0 19 780 151";
const VIEWBOX = "0 41 126 106.22";
const percent = (value: number, total: number) => `${(value / total) * 100}%`;
// S는 화면 중앙에 두 배 크기로 놓고, 제자리로 갈 때 절반으로 줄인다(작게 그려서 키우면 흐려진다).
const SYMBOL_BOX = {
  left: percent(390 - 126, 780),
  top: percent(41 - 19 - 106.22 / 2, 151),
  width: percent(252, 780),
};
const SYMBOL_CENTER = "translateX(0%) scale(1)";
const SYMBOL_HOME = `translateX(${percent(63 - 390, 252)}) scale(0.5)`;

// S 리본 세 조각(LogoMark와 같은 경로).
const PIECES = [
  "M122.582 72.774C130.099 80.0168 125.65 94.1099 117.672 94.1099H84.9939C96.0401 86.8648 92.6646 78.2997 89.5962 74.9227C86.5309 71.5493 54.7005 41.0796 54.6174 41H89.5962C89.5962 41 115.064 65.5313 122.582 72.774Z",
  "M50.3459 41C39.2997 48.245 42.6752 56.8102 45.7436 60.1871C48.8092 63.5609 80.643 94.0338 80.7224 94.1099H80.6987C80.7877 94.1956 106.179 118.654 113.683 125.884C121.201 133.127 116.751 147.22 108.774 147.22H76.0955C87.1414 139.975 83.7671 131.41 80.6987 128.033C77.6328 124.658 45.7704 94.1591 45.7189 94.1099H45.7436C45.7436 94.1099 20.2758 69.5786 12.7583 62.3358C5.24084 55.093 9.68993 41 17.6677 41H50.3459Z",
  "M41.4474 94.1099C30.4014 101.355 33.7767 109.92 36.8451 113.297C39.9138 116.674 71.8249 147.22 71.8249 147.22H36.8451C36.8451 147.22 11.3773 122.688 3.85981 115.446C-3.65742 108.203 0.791565 94.11 8.7692 94.1099H41.4474Z",
];
// "startup" 워드마크. Logo.tsx의 글자 경로를 나눈 것.
const START_PATH =
  "M222.289 52.58C228.729 52.58 234.563 53.6067 239.789 55.66C245.016 57.62 249.169 60.3733 252.249 63.92C255.423 67.3733 257.103 71.34 257.289 75.82H243.149C242.869 72.46 240.723 69.7067 236.709 67.56C232.696 65.4133 227.749 64.34 221.869 64.34C216.083 64.34 211.276 65.3667 207.449 67.42C203.716 69.4733 201.849 71.9933 201.849 74.98C201.849 78.4333 203.576 81.1867 207.029 83.24C210.576 85.2933 217.063 86.9733 226.489 88.28C238.156 89.8667 246.509 92.5733 251.549 96.4C256.589 100.227 259.109 105.36 259.109 111.8C259.109 116.84 257.476 121.227 254.209 124.96C251.036 128.693 246.696 131.54 241.189 133.5C235.683 135.553 229.569 136.58 222.849 136.58C215.849 136.58 209.689 135.507 204.369 133.36C199.049 131.307 194.849 128.413 191.769 124.68C188.783 121.04 187.103 116.887 186.729 112.22H200.869C201.336 115.673 203.483 118.66 207.309 121.18C211.229 123.607 216.549 124.82 223.269 124.82C229.523 124.82 234.703 123.7 238.809 121.46C242.916 119.127 244.969 116.187 244.969 112.64C244.969 109.28 243.056 106.62 239.229 104.66C235.496 102.607 228.963 100.973 219.629 99.76C208.616 98.2667 200.543 95.6533 195.409 91.92C190.276 88.0933 187.709 82.7267 187.709 75.82C187.709 71.2467 189.203 67.1867 192.189 63.64C195.269 60.0933 199.423 57.3867 204.649 55.52C209.876 53.56 215.756 52.58 222.289 52.58ZM325.512 67.28H307.732V134.62H293.312V67.28H275.532V54.54H293.312V30.18H307.732V54.54H325.512V67.28ZM380.209 136.58C372.743 136.58 365.976 134.76 359.909 131.12C353.936 127.48 349.223 122.44 345.769 116C342.316 109.56 340.589 102.42 340.589 94.58C340.589 86.74 342.316 79.6 345.769 73.16C349.223 66.72 353.936 61.68 359.909 58.04C365.976 54.4 372.743 52.58 380.209 52.58C387.023 52.58 392.903 53.9333 397.849 56.64C402.796 59.3467 406.389 62.6133 408.629 66.44V54.54H423.049V134.62H408.629V122.72C406.389 126.547 402.796 129.813 397.849 132.52C392.903 135.227 387.023 136.58 380.209 136.58ZM381.469 123.84C386.789 123.84 391.503 122.58 395.609 120.06C399.809 117.447 403.076 113.947 405.409 109.56C407.743 105.08 408.909 100.087 408.909 94.58C408.909 89.0733 407.743 84.1267 405.409 79.74C403.076 75.26 399.809 71.76 395.609 69.24C391.503 66.6267 386.789 65.32 381.469 65.32C376.243 65.32 371.576 66.58 367.469 69.1C363.456 71.62 360.329 75.12 358.089 79.6C355.849 84.08 354.729 89.0733 354.729 94.58C354.729 100.087 355.849 105.08 358.089 109.56C360.329 114.04 363.456 117.54 367.469 120.06C371.576 122.58 376.243 123.84 381.469 123.84ZM467.108 54.54V66.86C469.254 63.22 472.801 59.9533 477.748 57.06C482.788 54.0733 488.854 52.58 495.948 52.58C500.521 52.58 504.161 53.0467 506.868 53.98V67.7C503.601 66.2067 499.634 65.46 494.968 65.46C489.648 65.46 484.841 66.7667 480.548 69.38C476.348 71.9 473.034 75.3067 470.608 79.6C468.274 83.8 467.108 88.3267 467.108 93.18V134.62H452.688V54.54H467.108ZM572.508 67.28H554.728V134.62H540.308V67.28H522.528V54.54H540.308V30.18H554.728V54.54H572.508V67.28Z";
const U_PATH =
  "M651.923 134.62V122.44C649.87 126.08 646.463 129.347 641.703 132.24C637.036 135.133 631.39 136.58 624.763 136.58C618.51 136.58 612.91 135.133 607.963 132.24C603.11 129.347 599.33 125.287 596.623 120.06C593.916 114.74 592.563 108.533 592.563 101.44V54.54H606.983V98.92C606.983 106.947 608.803 113.153 612.443 117.54C616.176 121.833 621.31 123.98 627.843 123.98C632.416 123.98 636.523 122.72 640.163 120.2C643.803 117.587 646.65 114.133 648.703 109.84C650.85 105.547 651.923 100.927 651.923 95.98V54.54H666.343V134.62H651.923Z";
const P_PATH =
  "M738.832 136.58C732.019 136.58 726.139 135.227 721.192 132.52C716.246 129.813 712.652 126.547 710.412 122.72V168.64H695.992V54.54H710.412V66.44C712.652 62.6133 716.246 59.3467 721.192 56.64C726.139 53.9333 732.019 52.58 738.832 52.58C746.299 52.58 753.019 54.4 758.992 58.04C765.059 61.68 769.819 66.72 773.272 73.16C776.726 79.6 778.452 86.74 778.452 94.58C778.452 102.42 776.726 109.56 773.272 116C769.819 122.44 765.059 127.48 758.992 131.12C753.019 134.76 746.299 136.58 738.832 136.58ZM737.572 123.84C742.799 123.84 747.419 122.58 751.432 120.06C755.539 117.54 758.712 114.04 760.952 109.56C763.192 105.08 764.312 100.087 764.312 94.58C764.312 89.0733 763.192 84.08 760.952 79.6C758.712 75.12 755.539 71.62 751.432 69.1C747.419 66.58 742.799 65.32 737.572 65.32C732.252 65.32 727.492 66.6267 723.292 69.24C719.186 71.76 715.966 75.26 713.632 79.74C711.299 84.1267 710.132 89.0733 710.132 94.58C710.132 100.087 711.299 105.08 713.632 109.56C715.966 113.947 719.186 117.447 723.292 120.06C727.492 122.58 732.252 123.84 737.572 123.84Z";

// "up"은 아래로만 길어진다. 전체를 늘리면 글자가 찌그러지므로 세로획만 늘리고(scaleY),
// u의 둥근 밑부분은 늘어난 만큼 내린다(translateY).
const U_BOWL_PATH =
  "M651.923 134.62V122.44C649.87 126.08 646.463 129.347 641.703 132.24C637.036 135.133 631.39 136.58 624.763 136.58C618.51 136.58 612.91 135.133 607.963 132.24C603.11 129.347 599.33 125.287 596.623 120.06C593.916 114.74 592.563 108.533 592.563 101.44V95H606.983V98.92C606.983 106.947 608.803 113.153 612.443 117.54C616.176 121.833 621.31 123.98 627.843 123.98C632.416 123.98 636.523 122.72 640.163 120.2C643.803 117.587 646.65 114.133 648.703 109.84C650.85 105.547 651.923 100.927 651.923 95.98V95H666.343V134.62H651.923Z";
// 늘어나는 세로획의 원래 길이와, 획마다의 시작 높이(로고 좌표계, 덧그린 외곽선 포함).
const STEM_LENGTH = 46.96;
const U_STEM_TOP = 53.04;
const P_STEM_TOP = 123.18;
const STEM_WIDTH = 17.42;

const UP_RED = "#FF3B5C";
// "up"의 출발 위치. 화면 아래 바깥.
const UP_FROM = "translateY(70vh)";
// 가운데 조각이 먼저, 바깥 두 조각이 뒤따른다(히어로 글자가 가운데부터 퍼지는 것과 같은 리듬).
const PIECE_ORDER = [1, 0, 1];

// 이징. 기본 ease/linear는 쓰지 않는다.
const EASE_DRAW = "cubic-bezier(0.65, 0, 0.35, 1)"; // 선 긋기: 천천히 시작해 천천히 멈춤
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)"; // 등장: 빠르게 들어와 길게 감속
const EASE_CURTAIN = "cubic-bezier(0.76, 0, 0.24, 1)"; // 커튼: 묵직하게 출발해 빠르게 걷힘
const EASE_FILL = "cubic-bezier(0.37, 0, 0.63, 1)"; // 색칠: 처음부터 끝까지 고르게 서서히
const EASE_SOFT = "cubic-bezier(0.33, 0, 0.2, 1)"; // 색 전환: 살며시 출발해 길게 감속

// 각 단계의 시작 시각(ms). 색칠은 선의 끝부분이 느려지는 구간에 겹쳐, 멈칫하는 느낌 없이 이어지게 한다.
const FILL_AT = 650;
const SPREAD_AT = 1650;

// 완성된 로고를 보여 주는 시간. 그동안 퇴장에 필요한 계산을 끝내 두어, 움직이는 동안에는 할 일이 없게 한다.
const HOLD = 100;
// 멈춰 둘 히어로의 시점. HeroV2의 글자가 모두 나타나 있는 때다.
const HERO_HOLD_TIME = 4700;

// 사선 색칠. 색이 칠해진 S 위를 배경색 덮개가 오른쪽으로 물러난다. 경계선이 보이지 않도록 넓게 푼다.
const COVER = {
  left: "-168.7%",
  width: "500%",
  background: "linear-gradient(115deg, transparent 8%, rgb(var(--bg)) 31.3%)",
};
const COVER_AWAY = "translateX(52.95%)";

// 사이트 안에서 다른 페이지 갔다가 홈으로 돌아올 때는 다시 재생하지 않도록.
let played = false;

// 새로고침(페이지 로드)마다 재생한다. 동작 줄이기 설정이면 생략.
function shouldSkip() {
  return played || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// 인트로에 가려진 히어로가 함께 움직이며 GPU를 쓰지 않도록, 글자와 배경이 다 나타난 모습으로 멈춰 둔다.
// 커튼이 걷힐 때는 멈춘 그림이 드러나기만 하고, 반환한 함수를 부르면 그 모습에서 이어서 재생한다.
function holdHero() {
  const root = document.documentElement;
  const hero = document.getElementById("top");
  let scripted: Animation[] = [];
  // CSS 애니메이션은 pause()로 멈추면 이후 animation-play-state가 듣지 않으므로 속성으로 멈춘다.
  root.setAttribute("data-intro-playing", "");
  // 히어로의 글자 애니메이션은 이 effect보다 늦게 만들어진다.
  const frame = requestAnimationFrame(() => {
    for (const animation of hero?.getAnimations({ subtree: true }) ?? []) {
      if (!(animation instanceof CSSAnimation)) {
        animation.pause();
        scripted.push(animation);
      }
      // 한 번만 재생되는 등장 효과는 끝나기 직전에 둔다. 끝을 넘기면 다시 재생할 때 처음으로 돌아갈 수 있다.
      const end = Number(animation.effect?.getComputedTiming().endTime ?? Infinity);
      animation.currentTime = Math.min(HERO_HOLD_TIME, end - 1);
    }
  });

  return () => {
    cancelAnimationFrame(frame);
    root.removeAttribute("data-intro-playing");
    // 그새 스크롤해 본문에 덮였으면 그대로 둔다. 다시 보일 때 HeroV2가 재생한다.
    if (!hero?.hasAttribute("data-covered")) scripted.forEach((animation) => animation.play());
    scripted = [];
  };
}

export default function SiteIntro() {
  const scope = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  // 클릭/키 입력으로 남은 연출을 건너뛰고 바로 퇴장시키는 함수.
  const skipRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const root = scope.current;
    if (!root || shouldSkip()) {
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
    // 인트로 로고가 날아와 앉을 헤더 로고. 도착할 때까지 숨겨 두 개로 보이지 않게 한다.
    const headerLogo = document.querySelector<SVGSVGElement>("[data-intro-target] svg");
    if (headerLogo) headerLogo.style.visibility = "hidden";
    const showHeaderLogo = () => {
      if (headerLogo) headerLogo.style.visibility = "";
    };
    window.scrollTo(0, 0);
    const resumeHero = holdHero();
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;

    // StrictMode(dev)에서는 effect가 두 번 돈다. 첫 실행은 cleanup에서 취소되고
    // 두 번째 실행이 처음부터 다시 재생하므로, played는 끝까지 재생된 뒤에만 켠다.
    let disposed = false;
    let exiting = false;
    const animations: Animation[] = [];

    const part = (name: string) => root.querySelector<HTMLElement>(`[data-intro-${name}]`)!;
    const play = (
      el: Element,
      keyframes: Keyframe[],
      timing: { duration: number; delay?: number; easing: string },
    ) => {
      const animation = el.animate(keyframes, { fill: "both", ...timing });
      animations.push(animation);
      return animation;
    };
    // 지금 보이는 상태에서 이어서 투명도를 바꾼다.
    const fade = (el: Element, opacity: number, duration: number, easing = EASE_OUT, delay = 0) =>
      play(el, [{ opacity: getComputedStyle(el).opacity }, { opacity }], { duration, easing, delay });

    const mark = part("mark");
    const symbol = part("symbol");
    const cover = part("cover");
    const strokes = part("strokes");
    const start = part("start");
    const up = part("up");
    const upRed = part("up-red");
    const upText = part("up-text");
    const wordmark = part("wordmark");

    const onKey = () => skipRef.current?.();

    const finish = () => {
      played = true;
      window.removeEventListener("keydown", onKey);
      showHeaderLogo();
      setDone(true);
      // 로고가 앉고 인트로가 사라진 화면이 그려진 뒤에 히어로를 움직인다.
      resumeTimer = setTimeout(resumeHero, 100);
    };

    // 배경은 커튼처럼 위로 걷히고, 로고는 작아지며 헤더 왼쪽 위 로고 자리로 올라가 앉는다.
    const exit = (fast: boolean) => {
      if (disposed || exiting) return;
      exiting = true;
      const k = fast ? 0.8 : 1;
      const hold = fast ? 0 : HOLD;
      // 스크롤바가 돌아온 상태의 레이아웃에서 도착 지점을 재기 위해 먼저 푼다.
      // 인트로 화면은 너비를 고정해, 스크롤바가 나타나도 로고가 옆으로 밀리지 않게 한다.
      root.style.width = `${root.offsetWidth}px`;
      root.style.right = "auto";
      unlockScroll();

      const lockup = mark.parentElement!.getBoundingClientRect();
      const target = headerLogo?.getBoundingClientRect();
      const { transform, opacity } = getComputedStyle(mark);
      const from = { transform: transform === "none" ? "translate(0px, 0px) scale(1)" : transform, opacity };
      let to: Keyframe = { transform: "translateY(-36px)", opacity: 0 };
      if (target?.width) {
        // 헤더 로고(viewBox 786x169) 안에서 인트로 로고 영역(0 19 780 151)의 중심을 찾는다.
        const unit = target.width / 786;
        const x = target.left + 390 * unit - (lockup.left + lockup.width / 2);
        const y = target.top + 94.5 * unit - (lockup.top + lockup.height / 2);
        to = { transform: `translate(${x}px, ${y}px) scale(${(780 * unit) / lockup.width})`, opacity: 1 };
      }

      if (fast) {
        // 도중에 건너뛰면 아직 안 나온 부분을 완성된 로고 상태로 빠르게 맞춘다.
        const settle = { duration: 300, easing: EASE_OUT };
        play(symbol, [{ transform: getComputedStyle(symbol).transform }, { transform: SYMBOL_HOME }], settle);
        fade(cover, 0, 300);
        fade(strokes, 0, 300);
        fade(upRed, 0, 300);
        fade(wordmark, 1, 300);
      } else {
        upRed.style.visibility = "hidden";
        wordmark.style.opacity = "1";
      }
      // 두꺼운 글자를 걷어 내면 밑에 깔린 헤더 로고 두께의 글자가 남는다.
      fade(start, 0, 900 * k, EASE_CURTAIN, hold);
      fade(upText, 0, 900 * k, EASE_CURTAIN, hold);

      const flight = play(mark, [from, to], { duration: 900 * k, delay: hold, easing: EASE_CURTAIN });
      play(part("bg"), [{ transform: "translateY(0%)" }, { transform: "translateY(-100%)" }], {
        duration: 800 * k,
        delay: hold + 100 * k,
        easing: EASE_CURTAIN,
      });
      flight.onfinish = finish;
    };

    // 전체 일정을 한 번에 예약한다. 단계마다 타이머로 이어 붙이면 메인 스레드가 바쁠 때 사이가 벌어진다.
    // 1) 선 긋기. 로고 전체가 아주 살짝(3%) 다가오고, 선은 옅게 시작해 또렷해진다.
    play(mark, [{ opacity: 0, transform: "scale(0.97)" }, { opacity: 1, transform: "scale(1)" }], {
      duration: 1200,
      easing: EASE_OUT,
    });
    play(strokes, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: EASE_OUT });
    strokes.querySelectorAll("path").forEach((path, i) =>
      play(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: 800,
        delay: PIECE_ORDER[i] * 100,
        easing: EASE_DRAW,
      }),
    );

    // 2) 색칠. 칠해지는 동안 윤곽선은 면 속으로 스며들듯 사라진다.
    play(cover, [{ transform: "translateX(0%)" }, { transform: COVER_AWAY }], {
      duration: 1000,
      delay: FILL_AT,
      easing: EASE_FILL,
    });
    // fill이 "both"면 시작 전에도 opacity 1이 적용돼 위의 등장 효과를 덮어쓴다.
    animations.push(
      strokes.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 600,
        delay: FILL_AT + 350,
        easing: EASE_SOFT,
        fill: "forwards",
      }),
    );

    // 3) S가 왼쪽 제자리로 비켜나고, 그 옆에 "start"가 나타난 뒤 "up"이 밑에서 솟아오른다.
    play(symbol, [{ transform: SYMBOL_CENTER }, { transform: SYMBOL_HOME }], {
      duration: 650,
      delay: SPREAD_AT,
      easing: EASE_DRAW,
    });
    play(
      start,
      [
        { opacity: 0, transform: "translateX(-20px)" },
        { opacity: 1, transform: "translateX(0px)" },
      ],
      { duration: 500, delay: SPREAD_AT + 420, easing: EASE_OUT },
    );
    // "start"만 잠깐 보인 뒤, 세로획이 길게 늘어난 "up"이 페이지 맨 아래에서 올라온다.
    play(up, [{ transform: UP_FROM }, { transform: "translateY(0vh)" }], {
      duration: 650,
      delay: SPREAD_AT + 800,
      easing: EASE_OUT,
    });
    // 글자 머리가 자리를 잡아갈 즈음 늘어난 끝도 이어서 쭉 올라와 원래 길이가 된다.
    // 늘어난 끝이 화면 아래로 벗어날 만큼 늘려 둔다(px).
    const stretch = window.innerHeight / 2;
    const stemLength = (STEM_LENGTH / 780) * mark.offsetWidth;
    const shrink = { duration: 650, delay: SPREAD_AT + 1050, easing: EASE_DRAW };
    root
      .querySelectorAll("[data-intro-stem]")
      .forEach((stem) =>
        play(
          stem,
          [{ transform: `scaleY(${1 + stretch / stemLength})` }, { transform: "scaleY(1)" }],
          shrink,
        ),
      );
    play(
      part("bowl"),
      [{ transform: `translateY(${stretch}px)` }, { transform: "translateY(0px)" }],
      shrink,
    );
    // 다 올라올 즈음 붉은색에서 글자색으로 물든다. 글자색 글자를 위에 겹쳐 서서히 드러낸다.
    const colored = play(upText, [{ opacity: 0 }, { opacity: 1 }], {
      duration: 300,
      delay: SPREAD_AT + 1650,
      easing: EASE_SOFT,
    });

    // 4) 완성된 로고를 잠깐(HOLD) 보여 준 뒤 퇴장.
    colored.onfinish = () => exit(false);

    skipRef.current = () => exit(true);
    window.addEventListener("keydown", onKey);

    return () => {
      disposed = true;
      clearTimeout(resumeTimer);
      animations.forEach((animation) => animation.cancel());
      skipRef.current = null;
      window.removeEventListener("keydown", onKey);
      unlockScroll();
      showHeaderLogo();
      resumeHero();
    };
  }, []);

  if (done) return null;

  const layer = "absolute inset-0 h-full w-full overflow-visible";
  const stemStyle = (top: number) => ({ transformOrigin: `50% ${percent(top - 19, 151)}` });
  // 같은 색 외곽선을 덧그려 획을 조금 두껍게 만든다.
  const bold = { fill: "currentColor", stroke: "currentColor", strokeWidth: 3, strokeLinejoin: "round" } as const;

  return (
    <div
      ref={scope}
      data-site-intro
      aria-hidden
      onClick={() => skipRef.current?.()}
      className="fixed inset-0 z-100 cursor-pointer"
    >
      <div data-intro-bg className="absolute inset-0 bg-bg will-change-transform" />

      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: LOCKUP_WIDTH }}
      >
        <div
          data-intro-mark
          className="relative w-full text-fg opacity-0 will-change-transform"
          style={{ aspectRatio: "780 / 151" }}
        >
          {/* S 심볼. 화면 중앙에 크게 있다가 로고 왼쪽 자리로 옮겨 간다. */}
          <div data-intro-symbol className="absolute" style={SYMBOL_BOX}>
            <svg viewBox={VIEWBOX} className="block h-auto w-full">
              <defs>
                {/* 로고 심볼과 같은 붉은 그라디언트. */}
                <linearGradient
                  id="intro-red"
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
              {PIECES.map((d) => (
                <path key={d} d={d} fill="url(#intro-red)" />
              ))}
            </svg>
            <div className="absolute -inset-[3%] overflow-hidden">
              <div data-intro-cover className="absolute inset-y-0" style={COVER} />
            </div>
            <svg data-intro-strokes viewBox={VIEWBOX} className={`${layer} opacity-0`}>
              {PIECES.map((d) => (
                <path
                  key={d}
                  d={d}
                  pathLength={1}
                  strokeDasharray="1 1"
                  strokeDashoffset={1}
                  fill="none"
                  stroke="url(#intro-red)"
                  strokeWidth={0.9}
                  strokeLinejoin="round"
                />
              ))}
            </svg>
          </div>

          {/* 헤더 로고와 같은 두께의 글자. 퇴장할 때 두꺼운 글자 밑에서 드러난다. */}
          <svg data-intro-wordmark viewBox={LOCKUP_VIEWBOX} className={`${layer} opacity-0`}>
            <path d={START_PATH + U_PATH + P_PATH} fill="currentColor" />
          </svg>

          <svg data-intro-start viewBox={LOCKUP_VIEWBOX} className={`${layer} opacity-0`}>
            <path d={START_PATH} {...bold} />
          </svg>

          <div data-intro-up className="absolute inset-0" style={{ transform: UP_FROM }}>
            <div data-intro-up-red className="absolute inset-0" style={{ color: UP_RED }}>
              <svg viewBox={LOCKUP_VIEWBOX} className={layer}>
                <path d={P_PATH} {...bold} />
              </svg>
              <svg data-intro-stem viewBox={LOCKUP_VIEWBOX} className={layer} style={stemStyle(U_STEM_TOP)}>
                {[591.063, 650.423].map((x) => (
                  <rect key={x} x={x} y={U_STEM_TOP} width={STEM_WIDTH} height={STEM_LENGTH} fill="currentColor" />
                ))}
              </svg>
              <svg data-intro-stem viewBox={LOCKUP_VIEWBOX} className={layer} style={stemStyle(P_STEM_TOP)}>
                <rect x={694.492} y={P_STEM_TOP} width={STEM_WIDTH} height={STEM_LENGTH} fill="currentColor" />
              </svg>
              <svg data-intro-bowl viewBox={LOCKUP_VIEWBOX} className={layer}>
                <path d={U_BOWL_PATH} {...bold} />
              </svg>
            </div>
            <svg data-intro-up-text viewBox={LOCKUP_VIEWBOX} className={`${layer} opacity-0`}>
              <path d={U_PATH + P_PATH} {...bold} />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
