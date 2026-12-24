"use client";

import { useEffect, useRef, useState } from "react";
import { useAnimate } from "framer-motion";

/*
  사이트 인트로 (약 4.6초)
  1) 선 긋기   화면 중앙에 S 윤곽선이 크게 그려진다. 가운데 조각부터.
  2) 색칠      붉은색이 넓은 그라데이션으로 사선을 따라 서서히 차오른다.
  3) 펼치기    S가 작아지며 왼쪽으로 비켜나고, 그 옆에 "start"가 나타난다(헤더 로고와 같은 배치).
     "up"      "start"만 잠깐 보인 뒤, 길게 늘어난 붉은 글자가 페이지 맨 아래에서 올라와 원래 길이로 줄고
               글자색(다크: 흰색, 라이트: 검정)으로 바뀐다.
  4) 퇴장      배경이 위로 걷히며(커튼) 히어로가 드러나고, 로고는 헤더 왼쪽 위 로고 자리로 올라가 앉는다.
  화면 아무 곳이나 클릭하거나 키를 누르면 바로 4)로 넘어간다.
*/

// 가로형 로고 전체의 너비와 좌표계. Logo.tsx의 좌표를 그대로 쓰고 위아래 여백만 잘라냈다.
const LOCKUP_WIDTH = "min(84vw, 760px)";
const LOCKUP_VIEWBOX = "0 19 780 151";
// 좌표계 안에서 S 심볼의 자리.
const MARK_BOX = { left: 0, top: `${((41 - 19) / 151) * 100}%`, width: `${(126 / 780) * 100}%` };
const VIEWBOX = "0 41 126 106.22";
// 처음에 S를 화면 중앙에 크게 두기 위한 이동량(S 너비 기준)과 배율.
const MARK_CENTER_X = `${((390 - 63) / 126) * 100}%`;
const MARK_CENTER_SCALE = 2;

// S 리본 세 조각(LogoMark와 같은 경로).
const PIECES = [
  "M122.582 72.774C130.099 80.0168 125.65 94.1099 117.672 94.1099H84.9939C96.0401 86.8648 92.6646 78.2997 89.5962 74.9227C86.5309 71.5493 54.7005 41.0796 54.6174 41H89.5962C89.5962 41 115.064 65.5313 122.582 72.774Z",
  "M50.3459 41C39.2997 48.245 42.6752 56.8102 45.7436 60.1871C48.8092 63.5609 80.643 94.0338 80.7224 94.1099H80.6987C80.7877 94.1956 106.179 118.654 113.683 125.884C121.201 133.127 116.751 147.22 108.774 147.22H76.0955C87.1414 139.975 83.7671 131.41 80.6987 128.033C77.6328 124.658 45.7704 94.1591 45.7189 94.1099H45.7436C45.7436 94.1099 20.2758 69.5786 12.7583 62.3358C5.24084 55.093 9.68993 41 17.6677 41H50.3459Z",
  "M41.4474 94.1099C30.4014 101.355 33.7767 109.92 36.8451 113.297C39.9138 116.674 71.8249 147.22 71.8249 147.22H36.8451C36.8451 147.22 11.3773 122.688 3.85981 115.446C-3.65742 108.203 0.791565 94.11 8.7692 94.1099H41.4474Z",
];
// "startup" 워드마크. Logo.tsx의 글자 경로를 "start"와 "up"으로 나눈 것.
const START_PATH =
  "M222.289 52.58C228.729 52.58 234.563 53.6067 239.789 55.66C245.016 57.62 249.169 60.3733 252.249 63.92C255.423 67.3733 257.103 71.34 257.289 75.82H243.149C242.869 72.46 240.723 69.7067 236.709 67.56C232.696 65.4133 227.749 64.34 221.869 64.34C216.083 64.34 211.276 65.3667 207.449 67.42C203.716 69.4733 201.849 71.9933 201.849 74.98C201.849 78.4333 203.576 81.1867 207.029 83.24C210.576 85.2933 217.063 86.9733 226.489 88.28C238.156 89.8667 246.509 92.5733 251.549 96.4C256.589 100.227 259.109 105.36 259.109 111.8C259.109 116.84 257.476 121.227 254.209 124.96C251.036 128.693 246.696 131.54 241.189 133.5C235.683 135.553 229.569 136.58 222.849 136.58C215.849 136.58 209.689 135.507 204.369 133.36C199.049 131.307 194.849 128.413 191.769 124.68C188.783 121.04 187.103 116.887 186.729 112.22H200.869C201.336 115.673 203.483 118.66 207.309 121.18C211.229 123.607 216.549 124.82 223.269 124.82C229.523 124.82 234.703 123.7 238.809 121.46C242.916 119.127 244.969 116.187 244.969 112.64C244.969 109.28 243.056 106.62 239.229 104.66C235.496 102.607 228.963 100.973 219.629 99.76C208.616 98.2667 200.543 95.6533 195.409 91.92C190.276 88.0933 187.709 82.7267 187.709 75.82C187.709 71.2467 189.203 67.1867 192.189 63.64C195.269 60.0933 199.423 57.3867 204.649 55.52C209.876 53.56 215.756 52.58 222.289 52.58ZM325.512 67.28H307.732V134.62H293.312V67.28H275.532V54.54H293.312V30.18H307.732V54.54H325.512V67.28ZM380.209 136.58C372.743 136.58 365.976 134.76 359.909 131.12C353.936 127.48 349.223 122.44 345.769 116C342.316 109.56 340.589 102.42 340.589 94.58C340.589 86.74 342.316 79.6 345.769 73.16C349.223 66.72 353.936 61.68 359.909 58.04C365.976 54.4 372.743 52.58 380.209 52.58C387.023 52.58 392.903 53.9333 397.849 56.64C402.796 59.3467 406.389 62.6133 408.629 66.44V54.54H423.049V134.62H408.629V122.72C406.389 126.547 402.796 129.813 397.849 132.52C392.903 135.227 387.023 136.58 380.209 136.58ZM381.469 123.84C386.789 123.84 391.503 122.58 395.609 120.06C399.809 117.447 403.076 113.947 405.409 109.56C407.743 105.08 408.909 100.087 408.909 94.58C408.909 89.0733 407.743 84.1267 405.409 79.74C403.076 75.26 399.809 71.76 395.609 69.24C391.503 66.6267 386.789 65.32 381.469 65.32C376.243 65.32 371.576 66.58 367.469 69.1C363.456 71.62 360.329 75.12 358.089 79.6C355.849 84.08 354.729 89.0733 354.729 94.58C354.729 100.087 355.849 105.08 358.089 109.56C360.329 114.04 363.456 117.54 367.469 120.06C371.576 122.58 376.243 123.84 381.469 123.84ZM467.108 54.54V66.86C469.254 63.22 472.801 59.9533 477.748 57.06C482.788 54.0733 488.854 52.58 495.948 52.58C500.521 52.58 504.161 53.0467 506.868 53.98V67.7C503.601 66.2067 499.634 65.46 494.968 65.46C489.648 65.46 484.841 66.7667 480.548 69.38C476.348 71.9 473.034 75.3067 470.608 79.6C468.274 83.8 467.108 88.3267 467.108 93.18V134.62H452.688V54.54H467.108ZM572.508 67.28H554.728V134.62H540.308V67.28H522.528V54.54H540.308V30.18H554.728V54.54H572.508V67.28Z";
// "up"은 stretch만큼 아래로만 길어진다. 전체를 늘리면 글자가 찌그러지므로, u는 둥근 밑부분을,
// p는 기둥 끝만 내려서 세로획의 길이만 늘린다. 0이면 원래 글자.
const upPath = (stretch: number) => {
  const y = (value: number) => (value + stretch).toFixed(2);
  return `M651.923 ${y(134.62)}V${y(122.44)}C649.87 ${y(126.08)} 646.463 ${y(129.347)} 641.703 ${y(132.24)}C637.036 ${y(135.133)} 631.39 ${y(136.58)} 624.763 ${y(136.58)}C618.51 ${y(136.58)} 612.91 ${y(135.133)} 607.963 ${y(132.24)}C603.11 ${y(129.347)} 599.33 ${y(125.287)} 596.623 ${y(120.06)}C593.916 ${y(114.74)} 592.563 ${y(108.533)} 592.563 ${y(101.44)}V54.54H606.983V${y(98.92)}C606.983 ${y(106.947)} 608.803 ${y(113.153)} 612.443 ${y(117.54)}C616.176 ${y(121.833)} 621.31 ${y(123.98)} 627.843 ${y(123.98)}C632.416 ${y(123.98)} 636.523 ${y(122.72)} 640.163 ${y(120.2)}C643.803 ${y(117.587)} 646.65 ${y(114.133)} 648.703 ${y(109.84)}C650.85 ${y(105.547)} 651.923 ${y(100.927)} 651.923 ${y(95.98)}V54.54H666.343V${y(134.62)}H651.923ZM738.832 136.58C732.019 136.58 726.139 135.227 721.192 132.52C716.246 129.813 712.652 126.547 710.412 122.72V${y(168.64)}H695.992V54.54H710.412V66.44C712.652 62.6133 716.246 59.3467 721.192 56.64C726.139 53.9333 732.019 52.58 738.832 52.58C746.299 52.58 753.019 54.4 758.992 58.04C765.059 61.68 769.819 66.72 773.272 73.16C776.726 79.6 778.452 86.74 778.452 94.58C778.452 102.42 776.726 109.56 773.272 116C769.819 122.44 765.059 127.48 758.992 131.12C753.019 134.76 746.299 136.58 738.832 136.58ZM737.572 123.84C742.799 123.84 747.419 122.58 751.432 120.06C755.539 117.54 758.712 114.04 760.952 109.56C763.192 105.08 764.312 100.087 764.312 94.58C764.312 89.0733 763.192 84.08 760.952 79.6C758.712 75.12 755.539 71.62 751.432 69.1C747.419 66.58 742.799 65.32 737.572 65.32C732.252 65.32 727.492 66.6267 723.292 69.24C719.186 71.76 715.966 75.26 713.632 79.74C711.299 84.1267 710.132 89.0733 710.132 94.58C710.132 100.087 711.299 105.08 713.632 109.56C715.966 113.947 719.186 117.447 723.292 120.06C727.492 122.58 732.252 123.84 737.572 123.84Z`;
};
const UP_RED = "#FF3B5C";
// "up"의 출발 위치. 화면 아래 바깥.
const UP_FROM = "70vh";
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
  // 클릭/키 입력으로 남은 연출을 건너뛰고 바로 퇴장시키는 함수.
  const skipRef = useRef<(() => void) | null>(null);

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
    // 인트로 로고가 날아와 앉을 헤더 로고. 도착할 때까지 숨겨 두 개로 보이지 않게 한다.
    const headerLogo = document.querySelector<SVGSVGElement>("[data-intro-target] svg");
    if (headerLogo) headerLogo.style.visibility = "hidden";
    const showHeaderLogo = () => {
      if (headerLogo) headerLogo.style.visibility = "";
    };
    window.scrollTo(0, 0);
    // StrictMode(dev)에서는 effect가 두 번 돈다. 첫 실행은 cleanup에서 취소되고
    // 두 번째 실행이 처음부터 다시 재생하므로, played는 끝까지 재생된 뒤에만 켠다.
    let disposed = false;
    let exiting = false;

    // 건너뛸 때 멈출 수 있도록, 앞 연출에서 실행 중인 애니메이션을 모아 둔다.
    const running = new Set<{ stop: () => void }>();
    const track = <T extends { stop: () => void }>(controls: T) => {
      running.add(controls);
      return controls;
    };

    const mark = "[data-intro-mark]";
    const strokes = "[data-intro-strokes]";
    const symbol = "[data-intro-symbol]";
    const start = "[data-intro-start]";
    const up = "[data-intro-up]";
    const fill = "[data-intro-fill]";
    const stroke = (i: number) => `[data-intro-stroke="${i}"]`;

    const onKey = () => skipRef.current?.();

    const finish = () => {
      played = true;
      window.removeEventListener("keydown", onKey);
      showHeaderLogo();
      setDone(true);
    };

    // 배경은 커튼처럼 위로 걷히고, 로고는 작아지며 헤더 왼쪽 위 로고 자리로 올라가 앉는다.
    const exit = async (fast: boolean) => {
      if (exiting) return;
      exiting = true;
      const k = fast ? 0.8 : 1;
      // 스크롤바가 돌아온 상태의 레이아웃에서 도착 지점을 재기 위해 먼저 푼다.
      unlockScroll();

      const lockup = scope.current?.querySelector(mark)?.parentElement?.getBoundingClientRect();
      const target = headerLogo?.getBoundingClientRect();
      let fly: { x: number; y: number; scale: number } | null = null;
      if (lockup && target?.width) {
        // 헤더 로고(viewBox 786x169) 안에서 인트로 로고 영역(0 19 780 151)의 중심을 찾는다.
        const unit = target.width / 786;
        fly = {
          x: target.left + 390 * unit - (lockup.left + lockup.width / 2),
          y: target.top + 94.5 * unit - (lockup.top + lockup.height / 2),
          scale: (780 * unit) / lockup.width,
        };
      }

      if (fast) {
        // 도중에 건너뛰면 아직 안 나온 부분을 완성된 로고 상태로 빠르게 맞춘다.
        const settle = { duration: 0.3, ease: EASE_OUT };
        const startEl = scope.current?.querySelector(start);
        scope.current?.querySelector(`${up} path`)?.setAttribute("d", upPath(0));
        animate(fill, { "--wipe": WIPE_TO }, settle);
        animate(strokes, { opacity: 0 }, settle);
        animate(symbol, { x: "0%", scale: 1 }, settle);
        animate(start, { opacity: 1, x: 0, filter: "blur(0px)" }, settle);
        animate(up, { y: "0vh" }, settle);
        if (startEl) animate(up, { color: getComputedStyle(startEl).color }, settle);
      }

      await Promise.all([
        fly
          ? animate(
              mark,
              { ...fly, opacity: 1, filter: "blur(0px)" },
              { duration: 0.9 * k, ease: EASE_CURTAIN },
            )
          : animate(mark, { y: -36, opacity: 0 }, { duration: 0.45 * k, ease: EASE_CURTAIN }),
        // 헤더 로고의 글자 두께에 맞춰 덧그린 외곽선을 없앤다.
        animate(`${start} path, ${up} path`, { strokeWidth: 0 }, { duration: 0.9 * k, ease: EASE_CURTAIN }),
        animate("[data-intro-bg]", { y: "-100%" }, { duration: 0.8 * k, delay: 0.1 * k, ease: EASE_CURTAIN }),
      ]);
      if (!disposed) finish();
    };

    const run = async () => {
      // 1) 선 긋기. 로고 전체가 흐릿하게 아주 살짝(3%) 다가오고, 선은 옅게 시작해 또렷해진다.
      track(
        animate(
          mark,
          { opacity: [0, 1], scale: [0.97, 1], filter: ["blur(4px)", "blur(0px)"] },
          { duration: 1.2, ease: EASE_OUT },
        ),
      );
      track(animate(strokes, { opacity: [0, 1] }, { duration: 0.6, ease: EASE_OUT }));
      PIECES.forEach((_, i) =>
        track(
          animate(
            stroke(i),
            { pathLength: [0, 1] },
            { duration: 0.8, delay: PIECE_ORDER[i] * 0.1, ease: EASE_DRAW },
          ),
        ),
      );
      // 선의 끝부분이 느려지는 구간에 색칠을 겹쳐 시작해, 멈칫하는 느낌 없이 이어지게 한다.
      await wait(650);
      if (disposed || exiting) return;

      // 2) 라인이 거의 다 그어지면, 부드러운 경계의 붉은 면이 사선으로 번지듯 칠해진다.
      //    칠해지는 동안 윤곽선은 면 속으로 스며들듯 사라진다.
      await Promise.all([
        track(animate(fill, { "--wipe": [WIPE_FROM, WIPE_TO] }, { duration: 1.0, ease: EASE_FILL })),
        track(animate(strokes, { opacity: 0 }, { duration: 0.6, delay: 0.35, ease: EASE_SOFT })),
      ]);
      if (disposed || exiting) return;

      // 3) S가 왼쪽 제자리로 비켜나고, 그 옆에 "start"가 나타난 뒤 "up"이 밑에서 솟아오른다.
      const startEl = scope.current?.querySelector(start);
      const upPathEl = scope.current?.querySelector(`${up} path`);
      if (!startEl || !upPathEl) return;
      const textColor = getComputedStyle(startEl).color;
      // 늘어난 끝이 화면 아래로 벗어날 만큼의 길이. 화면 px을 로고 좌표계 단위로 바꾼다.
      const unit = startEl.getBoundingClientRect().width / 780;
      const fullStretch = window.innerHeight / 2 / unit;
      upPathEl.setAttribute("d", upPath(fullStretch));
      await Promise.all([
        track(
          animate(
            symbol,
            { x: [MARK_CENTER_X, "0%"], scale: [MARK_CENTER_SCALE, 1] },
            { duration: 0.65, ease: EASE_DRAW },
          ),
        ),
        track(
          animate(
            start,
            { opacity: [0, 1], x: [-20, 0], filter: ["blur(6px)", "blur(0px)"] },
            { duration: 0.5, delay: 0.42, ease: EASE_OUT },
          ),
        ),
        // "start"만 잠깐 보인 뒤, 세로획이 길게 늘어난 "up"이 페이지 맨 아래에서 올라온다.
        track(animate(up, { y: [UP_FROM, "0vh"] }, { duration: 0.65, delay: 0.8, ease: EASE_OUT })),
        // 글자 머리가 자리를 잡아갈 즈음 늘어난 끝도 이어서 쭉 올라와 원래 길이가 된다.
        track(
          animate(fullStretch, 0, {
            duration: 0.65,
            delay: 1.05,
            ease: EASE_DRAW,
            onUpdate: (value) => upPathEl.setAttribute("d", upPath(value)),
          }),
        ),
        // 다 올라올 즈음 붉은색에서 글자색으로 물든다.
        track(animate(up, { color: [UP_RED, textColor] }, { duration: 0.35, delay: 1.5, ease: EASE_SOFT })),
      ]);
      if (disposed || exiting) return;

      await wait(200);
      if (disposed || exiting) return;

      // 4) 퇴장.
      await exit(false);
    };

    skipRef.current = () => {
      if (exiting) return;
      running.forEach((controls) => controls.stop());
      exit(true);
    };
    window.addEventListener("keydown", onKey);

    run();

    return () => {
      disposed = true;
      skipRef.current = null;
      window.removeEventListener("keydown", onKey);
      unlockScroll();
      showHeaderLogo();
    };
  }, [animate, scope]);

  if (done) return null;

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
        <div data-intro-mark className="relative opacity-0 will-change-transform">
          {/* S 심볼. 화면 중앙에 크게 있다가 로고 왼쪽 자리로 옮겨 간다. */}
          <div
            data-intro-symbol
            className="absolute"
            style={{ ...MARK_BOX, transform: `translateX(${MARK_CENTER_X}) scale(${MARK_CENTER_SCALE})` }}
          >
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

          {/* 글자. 같은 색 외곽선을 덧그려 획을 조금 두껍게 만든다. */}
          <svg
            data-intro-start
            viewBox={LOCKUP_VIEWBOX}
            className="block h-auto w-full overflow-visible text-fg opacity-0"
          >
            <path d={START_PATH} fill="currentColor" stroke="currentColor" strokeWidth={3} strokeLinejoin="round" />
          </svg>
          <svg
            data-intro-up
            viewBox={LOCKUP_VIEWBOX}
            className="absolute inset-0 h-full w-full overflow-visible"
            style={{ color: UP_RED, transform: `translateY(${UP_FROM})` }}
          >
            <path d={upPath(0)} fill="currentColor" stroke="currentColor" strokeWidth={3} strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
