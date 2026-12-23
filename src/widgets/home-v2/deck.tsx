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
