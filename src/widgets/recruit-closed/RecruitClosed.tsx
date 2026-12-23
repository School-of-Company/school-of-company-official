"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EASE_OUT, useReducedMotionSafe } from "@/shared/lib";

export default function RecruitClosed() {
  const reduce = useReducedMotionSafe();

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE_OUT },
  });

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[120px]"
      />
      <div className="relative w-full max-w-xl text-center">
        <motion.p {...fade(0)} className="text-sm font-semibold tracking-wide text-accent">
          Recruitment
        </motion.p>
        <motion.h1
          {...fade(0.08)}
          className="mt-4 text-3xl font-semibold tracking-tight text-fg sm:text-5xl"
        >
          지금은 모집 기간이 아닙니다
        </motion.h1>
        <motion.p {...fade(0.16)} className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          모집 기간이 되면 디스코드를 통해 공지하겠습니다.
        </motion.p>
        <motion.div {...fade(0.26)} className="mt-10">
          <Link
            href="/"
            className="inline-flex rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white transition-transform duration-150 ease-out active:scale-[0.98]"
          >
            홈으로 돌아가기
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
