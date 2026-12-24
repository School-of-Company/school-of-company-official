"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { Container } from "./deck";
import { CARD_RADIUS, Pop, Title } from "./toss";

const STEPS = [
  { title: "의뢰 접수", desc: "문제와 범위를 듣습니다" },
  { title: "요구사항 분석", desc: "필요한 것을 정리합니다" },
  { title: "설계", desc: "화면과 구조를 그립니다" },
  { title: "개발", desc: "한 팀으로 만듭니다" },
  { title: "출시", desc: "사용자에게 열어 줍니다" },
  { title: "운영·개선", desc: "계속 고치고 다듬습니다" },
];

function Dot({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const at = index / (STEPS.length - 1);
  const on = useTransform(progress, [Math.max(0, at - 0.06), at], [0, 1]);
  return (
    <span className="relative grid size-[clamp(18px,1.6vw,28px)] place-items-center rounded-full bg-surface2 ring-4 ring-bg">
      <motion.span style={{ opacity: on, scale: on }} className="size-full rounded-full bg-accent" />
    </span>
  );
}

export default function Workflow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });

  return (
    <section className="bg-bg pt-[clamp(96px,14vw,260px)] pb-[clamp(96px,12vw,220px)]">
      <Container>
        <Title center lines={["의뢰에서 운영까지,", { text: "한 팀이 끝까지", gradient: true }]} />

        <div ref={ref} className="relative mt-[clamp(48px,6vw,110px)]">
          {/* 진행선: 데스크톱은 가로, 모바일은 세로 */}
          <div aria-hidden className="absolute left-[9px] top-2 bottom-2 w-0.5 bg-border lg:left-[calc(100%/12)] lg:right-[calc(100%/12)] lg:bottom-auto lg:top-[clamp(9px,0.8vw,14px)] lg:h-0.5 lg:w-auto">
            <motion.div
              style={{ scaleY: scrollYProgress }}
              className="absolute inset-0 origin-top bg-accent lg:hidden"
            />
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="absolute inset-0 hidden origin-left bg-accent lg:block"
            />
          </div>

          <ol className="relative grid gap-8 lg:grid-cols-6 lg:gap-[1vw]">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5 lg:flex-col lg:items-center lg:gap-[clamp(20px,2vw,36px)]">
                <div className="shrink-0 pt-1 lg:pt-0">
                  <Dot progress={scrollYProgress} index={i} />
                </div>
                <Pop delay={(i % 6) * 0.05} className="lg:w-full">
                  <div className={`bg-surface p-[clamp(20px,1.8vw,32px)] lg:text-center ${CARD_RADIUS}`}>
                    <p className="text-[clamp(13px,1vw,17px)] font-bold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-1 text-[clamp(18px,1.6vw,28px)] font-bold tracking-[-0.03em]">
                      {s.title}
                    </p>
                    <p className="mt-2 text-balance text-[clamp(13px,0.95vw,16px)] leading-[1.55] text-muted">
                      {s.desc}
                    </p>
                  </div>
                </Pop>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
