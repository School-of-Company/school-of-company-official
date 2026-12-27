"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import HeroWings from "./HeroWings";

const SMALL_LINES = ["완성하는 사람들"];
const BIG_LINES = ["We FINISH", "What we START"];

// 슬랫(유리 띠) 20개. 자리를 조금씩 어긋나게 해 손으로 놓은 듯한 느낌을 준다.
const SLATS = Array.from({ length: 20 }, (_, index) => ({
  index,
  wave: `${(0.8 * Math.sin(0.72 * index)).toFixed(3)}px`,
}));

const GHOSTS = ["[text-shadow:0_0_18px_currentColor]", "[text-shadow:0_0_7px_currentColor]"];

// 글자 하나하나를 span으로 쪼갠다. 문단 전체의 중앙에서 떨어진 거리를 data-distance로 기록해 두면
// 중앙에서 바깥쪽으로 퍼지며 나타나는 순서를 계산할 수 있다.
function Chars({ lines, lineClassName }: { lines: string[]; lineClassName?: string[] }) {
  const counts = lines.map((l) => [...l].length);
  const offsets = counts.map((_, i) => counts.slice(0, i).reduce((acc, c) => acc + c + 1, 0));
  const center = (counts.reduce((acc, c) => acc + c + 1, -1) - 1) / 2;

  return (
    <>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, li) => (
        <span
          key={li}
          aria-hidden="true"
          className={`block whitespace-nowrap ${lineClassName?.[li] ?? ""}`}
        >
          {[...line].map((ch, ci) => (
            <span key={`${ci}-${ch}`} className="relative inline-block">
              <span
                data-distance={Math.abs(offsets[li] + ci - center)}
                className="inline-block opacity-0 will-change-[opacity] motion-reduce:opacity-100"
              >
                {ch === " " ? "\u00a0" : ch}
              </span>
              {/* 흐린 글자 두 단계(많이, 조금). 그림자로 한 번만 그려 둔다. */}
              {ch !== " " &&
                GHOSTS.map((shadow) => (
                  <span
                    key={shadow}
                    data-ghost
                    className={`absolute inset-0 opacity-0 will-change-[opacity] [-webkit-text-fill-color:transparent] motion-reduce:hidden ${shadow}`}
                  >
                    {ch}
                  </span>
                ))}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

// 많이 흐린 글자, 조금 흐린 글자, 또렷한 글자를 차례로 겹쳐 블러가 풀리는 것처럼 보이게 한다.
// filter: blur를 움직이면 글자마다 매 프레임 흐림을 다시 계산해 GPU가 약한 기기에서 화면 전체가 끊긴다.
// 미리 그려 둔 글자의 투명도만 바꾼다. 값은 나타나는 구간 안의 [시작, 가장 진할 때, 끝](0~1).
const GHOST_PHASES = [
  [0, 0.4, 0.8],
  [0.25, 0.65, 1],
] as const;
const SHARP_FROM = 0.5;
// 한 주기(ms). 나타나는 구간 → 유지 → 사라지는 구간으로 나뉜다.
const CYCLE = 7600;
const IN_START = 300;
const IN_SPREAD = 2400; // 중앙에서 가장자리까지 글자가 차례로 나타나는 데 걸리는 시간
const OUT_START = 5800;

// 글자들이 중앙에서 바깥쪽으로 블러가 풀리며 나타났다가, 같은 순서로 다시 흐려지는 반복 애니메이션.
function animateChars(root: HTMLElement) {
  const animations: Animation[] = [];

  for (const block of root.querySelectorAll<HTMLElement>("[data-hero-text]")) {
    const chars = [...block.querySelectorAll<HTMLElement>("[data-distance]")];
    const distances = chars.map((el) => Number(el.dataset.distance));
    const n = Math.max(...distances) + 4;
    const inStep = IN_SPREAD / n;
    const outStep = (CYCLE - OUT_START) / n;

    chars.forEach((el, idx) => {
      const d = distances[idx];
      const inStart = (IN_START + d * inStep) / CYCLE;
      const inEnd = inStart + (4 * inStep) / CYCLE;
      const outStart = (OUT_START + d * outStep) / CYCLE;
      const outEnd = Math.min(outStart + (4 * outStep) / CYCLE, 1);

      const timing = {
        duration: CYCLE,
        delay: 1200,
        iterations: Infinity,
        easing: "cubic-bezier(0.25, 0, 0.35, 1)",
      };
      // 사라질 때는 나타날 때를 거꾸로 되짚는다.
      const appear = (t: number) => inStart + (inEnd - inStart) * t;
      const vanish = (t: number) => outEnd - (outEnd - outStart) * t;

      animations.push(
        el.animate(
          [
            { opacity: 0, offset: 0 },
            { opacity: 0, offset: appear(SHARP_FROM) },
            { opacity: 1, offset: inEnd },
            { opacity: 1, offset: outStart },
            { opacity: 0, offset: vanish(SHARP_FROM) },
            { opacity: 0, offset: 1 },
          ],
          timing,
        ),
      );
      el.parentElement?.querySelectorAll<HTMLElement>("[data-ghost]").forEach((ghost, i) => {
        const [from, peak, to] = GHOST_PHASES[i];
        animations.push(
          ghost.animate(
            [
              { opacity: 0, offset: 0 },
              { opacity: 0, offset: appear(from) },
              { opacity: 1, offset: appear(peak) },
              { opacity: 0, offset: appear(to) },
              { opacity: 0, offset: vanish(to) },
              { opacity: 1, offset: vanish(peak) },
              { opacity: 0, offset: vanish(from) },
              { opacity: 0, offset: 1 },
            ],
            timing,
          ),
        );
      });
    });
  }

  return animations;
}

export default function HeroV2() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations = animateChars(root);

    // 히어로는 sticky라 본문에 완전히 덮인 뒤에도 화면 안에 남아 계속 그려진다.
    // 본문이 화면 맨 위에 닿으면(= 다 덮이면) 모두 멈추고, 다시 보이면 이어서 재생한다.
    // 관찰을 시작할 때도 한 번 불리는데, 상태가 그대로면 인트로가 멈춰 둔 글자를 건드리지 않는다.
    let wasCovered = false;
    const covered = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting === wasCovered) return;
        wasCovered = entry.isIntersecting;
        root.toggleAttribute("data-covered", entry.isIntersecting);
        for (const a of animations) {
          if (entry.isIntersecting) a.pause();
          else a.play();
        }
      },
      { rootMargin: "0px 0px -99% 0px" },
    );
    if (root.nextElementSibling) covered.observe(root.nextElementSibling);

    // 마우스 위치를 부드럽게 따라가는 패럴랙스 (lerp).
    let cleanupPointer: (() => void) | undefined;
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let targetX = 0;
      let targetY = 0;
      let x = 0;
      let y = 0;
      let frame = 0;

      const tick = () => {
        x += (targetX - x) * 0.06;
        y += (targetY - y) * 0.055;
        root.style.setProperty("--hero-pointer-x", `${x}px`);
        root.style.setProperty("--hero-pointer-y", `${y}px`);
        frame =
          Math.abs(targetX - x) <= 0.01 && Math.abs(targetY - y) <= 0.01
            ? 0
            : requestAnimationFrame(tick);
      };
      const setTarget = (tx: number, ty: number) => {
        targetX = tx;
        targetY = ty;
        if (!frame) frame = requestAnimationFrame(tick);
      };
      const onMove = (e: PointerEvent) =>
        setTarget(
          (e.clientX / window.innerWidth - 0.5) * 26,
          (e.clientY / window.innerHeight - 0.5) * 12,
        );
      const onLeave = () => setTarget(0, 0);

      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onLeave);
      cleanupPointer = () => {
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
        cancelAnimationFrame(frame);
      };
    }

    return () => {
      covered.disconnect();
      for (const a of animations) a.cancel();
      cleanupPointer?.();
    };
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      aria-label="스타트업 소개"
      className="sticky top-0 isolate flex min-h-svh w-full flex-col overflow-hidden bg-bg text-fg [--hero-pointer-x:0px] [--hero-pointer-y:0px]"
    >
      <div aria-hidden className="hero-backdrop pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-initial absolute inset-0" />
        <div className="hero-energy absolute inset-0">
          <HeroWings />
        </div>
        <div className="hero-cover absolute inset-y-0 left-0 w-[200%]" />

        <div className="hero-glass absolute inset-0 flex">
          {SLATS.map((s) => (
            <div
              key={s.index}
              className="hero-slat"
              style={{ "--slat-wave": s.wave } as React.CSSProperties}
            />
          ))}
        </div>

        <div className="hero-sheen absolute -inset-[30%] bg-[linear-gradient(112deg,transparent_36%,rgba(255,255,255,0.08)_46%,transparent_56%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[240px] bg-linear-to-b from-transparent to-bg lg:h-[300px]" />
      </div>

      <div className="absolute left-1/2 top-[calc(50%-30px)] z-10 flex w-[min(92vw,380px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-14 text-center lg:left-[5.14%] lg:top-[19.82%] lg:w-[min(90vw,1100px)] lg:translate-x-0 lg:translate-y-0 lg:items-start lg:text-left">
        <div className="flex w-full flex-col gap-2 lg:gap-1">
          <p
            data-hero-text
            className="text-[24px] font-light leading-[1.25] tracking-[-0.04em] text-muted lg:text-[clamp(28px,3.3vw,48px)]"
          >
            <Chars lines={SMALL_LINES} />
          </p>
          <h1
            data-hero-text
            className="text-[clamp(28px,8.4vw,44px)] font-light leading-[1.28] tracking-[-0.035em] lg:text-[clamp(56px,6.8vw,112px)] lg:leading-[1.12]"
          >
            <Chars lines={BIG_LINES} lineClassName={["", "text-accent"]} />
          </h1>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/recruit"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/70 bg-white/30 px-6 py-2 text-base font-semibold text-fg transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/20 lg:text-xl lg:leading-8 lg:text-accent-soft"
          >
            11기 모집 안내 바로가기
          </Link>
          <a
            href="#projects"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/70 bg-white/30 px-6 py-2 text-base font-semibold text-fg transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/20 lg:text-xl lg:leading-8 lg:text-accent-soft"
          >
            스타트업 프로젝트 보기
          </a>
        </div>
      </div>

      <button
        type="button"
        aria-label="다음 섹션으로 이동"
        onClick={() =>
          ref.current?.nextElementSibling?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          })
        }
        className="absolute bottom-8 left-1/2 z-10 grid size-11 -translate-x-1/2 cursor-pointer place-items-center border-0 bg-transparent text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:size-14"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="hero-arrow size-6 lg:size-7"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </section>
  );
}
