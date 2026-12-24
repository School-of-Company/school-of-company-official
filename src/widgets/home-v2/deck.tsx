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
import { EASE_OUT, useReducedMotionSafe } from "@/shared/lib";

// 소개 자료(Figma "학기")의 공통 레이아웃 조각들.

// 섹션 구분용 배경. 위아래 끝은 바탕색으로 스며들고 가운데만 로고색이 은은하게 번져서,
// 딱 끊긴 띠 대신 자연스럽게 공간이 나뉜다. 바탕색 위에 반투명으로 얹으므로 라이트·다크 모두 맞는다.
export const SOFT_BAND =
  "bg-bg bg-[radial-gradient(70%_45%_at_50%_50%,rgba(255,59,92,0.09),transparent_70%),linear-gradient(180deg,rgba(255,59,92,0)_0%,rgba(255,59,92,0.06)_30%,rgba(255,59,92,0.06)_70%,rgba(255,59,92,0)_100%)]";

// SOFT_BAND 섹션 뒤에서 천천히 떠다니는 두 개의 빨간 빛(로고색 + 한 톤 깊은 빨강).
// 섹션에 relative isolate를 주고 첫 자식으로 넣는다. 섹션 자체에 overflow를 걸지 않아 안쪽 sticky가 그대로 동작한다.
// 블러는 글자가 아닌 빛 덩어리에만 걸고 움직임은 transform만 쓴다. 위아래 끝은 마스크로 흐려 경계선이 생기지 않는다.
export function BandGlow() {
  const reduce = useReducedMotionSafe();
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden mask-[linear-gradient(180deg,transparent,black_25%,black_75%,transparent)]"
    >
      <motion.div
        animate={reduce ? undefined : { x: ["0%", "22%", "0%"], y: ["0%", "14%", "0%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[8%] -left-[12%] size-[min(56vw,760px)] rounded-full bg-[#ff3b5c] opacity-[0.13] blur-[120px] dark:opacity-[0.2]"
      />
      <motion.div
        animate={reduce ? undefined : { x: ["0%", "-18%", "0%"], y: ["0%", "-12%", "0%"] }}
        transition={{ duration: 23, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-[12%] bottom-[6%] size-[min(48vw,640px)] rounded-full bg-[#e11d48] opacity-[0.1] blur-[120px] dark:opacity-[0.14]"
      />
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
