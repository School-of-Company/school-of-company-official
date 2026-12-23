"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { EASE_OUT } from "@/shared/lib";
import { Container } from "./deck";

const LINES = [
  { before: "학생 개발팀, 그 이상의 ", key: "서비스", after: "를 만듭니다." },
  { before: "의뢰받은 프로젝트를 ", key: "결과물", after: "로 증명합니다." },
  { before: "성장을 갈망하는 사람들이 모여 ", key: "변화", after: "를 만들어냅니다." },
];

// 스크롤은 "몇 번째 문장인지"만 정하고, 전환 자체는 시간 기반으로 재생한다.
// 스크롤 값에 opacity를 직접 묶으면 휠 한 칸마다 뚝뚝 끊겨 보인다.
const variants = {
  enter: (dir: number) => ({ opacity: 0, y: dir * 48 }),
  center: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
  exit: (dir: number) => ({ opacity: 0, y: dir * -48, transition: { duration: 0.3, ease: "easeIn" as const } }),
};

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [state, setState] = useState({ index: 0, dir: 1 });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(LINES.length - 1, Math.max(0, Math.floor(p * LINES.length)));
    setState((prev) => (prev.index === next ? prev : { index: next, dir: next > prev.index ? 1 : -1 }));
  });

  const line = LINES[state.index];

  return (
    <section ref={ref} className="relative h-[320vh] bg-bg">
      <div className="sticky top-0 flex h-dvh items-center">
        <Container className="w-full">
          <div className="relative mx-auto h-[clamp(260px,34vw,560px)] max-w-[1280px]">
            <AnimatePresence mode="wait" custom={state.dir} initial={false}>
              <motion.div
                key={line.key}
                custom={state.dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 flex flex-col justify-center"
              >
                <p className="text-[clamp(14px,1.15vw,20px)] font-bold text-accent">
                  {String(state.index + 1).padStart(2, "0")}
                </p>
                <p className="mt-5 text-balance text-[clamp(32px,5.2vw,98px)] font-bold leading-[1.22] tracking-[-0.04em]">
                  {line.before}
                  <span className="text-accent">{line.key}</span>
                  {line.after}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Container>
      </div>
    </section>
  );
}
