"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { EASE_OUT, usePauseOffscreen, useReducedMotionSafe } from "@/shared/lib";

// 소개 자료(Figma "학기")의 공통 레이아웃 조각들.

// 섹션 구분용 배경. 위아래 끝은 바탕색으로 스며들고 가운데만 로고색이 은은하게 번져서,
// 딱 끊긴 띠 대신 자연스럽게 공간이 나뉜다. 바탕색 위에 반투명으로 얹으므로 라이트·다크 모두 맞는다.
export const SOFT_BAND =
  "bg-bg bg-[radial-gradient(70%_45%_at_50%_50%,rgba(255,59,92,0.09),transparent_70%),linear-gradient(180deg,rgba(255,59,92,0)_0%,rgba(255,59,92,0.06)_30%,rgba(255,59,92,0.06)_70%,rgba(255,59,92,0)_100%)]";

// SOFT_BAND 섹션 뒤에서 천천히 떠다니는 두 개의 빨간 빛(로고색 + 한 톤 깊은 빨강).
// 섹션에 relative isolate를 주고 첫 자식으로 넣는다. 섹션 자체에 overflow를 걸지 않아 안쪽 sticky가 그대로 동작한다.
// 큰 blur와 마스크는 매 프레임 다시 계산돼 스크롤이 끊긴다. 처음부터 번진 그라데이션을 그려 두고 CSS transform으로만 옮긴다.
export function BandGlow() {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="band-glow-a absolute top-[4%] -left-[20%] size-[min(72vw,980px)] bg-[radial-gradient(closest-side,rgba(255,59,92,0.13),rgba(255,59,92,0.07)_45%,transparent)] dark:bg-[radial-gradient(closest-side,rgba(255,59,92,0.2),rgba(255,59,92,0.1)_45%,transparent)]" />
      <div className="band-glow-b absolute -right-[20%] bottom-[3%] size-[min(62vw,840px)] bg-[radial-gradient(closest-side,rgba(225,29,72,0.1),rgba(225,29,72,0.05)_45%,transparent)] dark:bg-[radial-gradient(closest-side,rgba(225,29,72,0.14),rgba(225,29,72,0.07)_45%,transparent)]" />
      {/* 섹션 위아래 끝에서 빛이 선처럼 잘리지 않게 바탕색으로 덮어 풀어준다 */}
      <div className="absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-bg to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-bg to-transparent" />
    </div>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1920px] px-6 sm:px-8 lg:px-[5.2vw] ${className}`}>
      {children}
    </div>
  );
}

// 숫자가 0에서 올라가는 카운트업.
export function CountUp({ to, pad = 0 }: { to: number; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotionSafe();
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => {
    const n = Math.round(v);
    return pad ? String(n).padStart(pad, "0") : n.toLocaleString();
  });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, {
      duration: reduceMotion ? 0 : 2.4,
      ease: EASE_OUT,
    });
    return () => controls.stop();
  }, [inView, to, value, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{text}</motion.span>
    </span>
  );
}
