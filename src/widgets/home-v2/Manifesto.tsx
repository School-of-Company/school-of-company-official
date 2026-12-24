"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { EASE_OUT, useReducedMotionSafe } from "@/shared/lib";
import { Container } from "./deck";

const LINES = [
  { before: "학생 개발팀, 그 이상의 ", key: "서비스", after: "를 만듭니다." },
  { before: "의뢰받은 프로젝트를 ", key: "결과물", after: "로 증명합니다." },
  { before: "성장을 갈망하는 사람들이 모여 ", key: "변화", after: "를 만들어냅니다." },
];

// 줄마다 이만큼 늦게 시작해 위에서부터 차례로 펼쳐진다(초).
const ROW_STAGGER = 0.18;

// 한 줄의 연출 순서: 구분선이 왼쪽부터 그어지고 → 문장이 떠오르고 → 핵심 단어 밑에 밑줄이 그어진다.
// custom으로 줄 번호를 받아 시작 시점을 늦춘다.
const rule: Variants = {
  hidden: { scaleX: 0 },
  show: (i: number) => ({ scaleX: 1, transition: { duration: 0.9, delay: i * ROW_STAGGER, ease: EASE_OUT } }),
};
const text: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * ROW_STAGGER + 0.25, ease: EASE_OUT },
  }),
};
const underline: Variants = {
  hidden: { scaleX: 0 },
  show: (i: number) => ({ scaleX: 1, transition: { duration: 0.6, delay: i * ROW_STAGGER + 0.85, ease: EASE_OUT } }),
};

function Rule({ i }: { i: number }) {
  return (
    <motion.span
      aria-hidden
      custom={i}
      variants={rule}
      className="absolute inset-x-0 top-0 h-px origin-left bg-border"
    />
  );
}

// 세 문장을 한 화면에 함께 보여준다. 스크롤로 한 문장씩 넘기면 세 번을 내려야 해서 읽기 번거롭다.
export default function Manifesto() {
  const reduced = useReducedMotionSafe();

  return (
    <section className="bg-bg py-[clamp(96px,12vw,220px)]">
      <Container>
        <motion.ol
          initial={reduced ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-15% 0px" }}
          className="relative mx-auto max-w-[1280px]"
        >
          {LINES.map((line, i) => (
            <li key={line.key} className="relative py-[clamp(24px,2.8vw,48px)]">
              <Rule i={i} />
              <motion.div custom={i} variants={text} className="flex items-baseline gap-[clamp(16px,2.4vw,44px)]">
                <span className="shrink-0 text-[clamp(13px,1vw,18px)] font-bold tabular-nums text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-balance text-[clamp(24px,3.4vw,60px)] font-bold leading-[1.25] tracking-[-0.04em]">
                  {line.before}
                  <span className="relative whitespace-nowrap text-accent">
                    {line.key}
                    <motion.span
                      aria-hidden
                      custom={i}
                      variants={underline}
                      className="absolute inset-x-0 -bottom-[0.04em] h-[0.07em] origin-left rounded-full bg-accent"
                    />
                  </span>
                  {line.after}
                </p>
              </motion.div>
            </li>
          ))}
          {/* 맨 아래 마감선. 마지막 줄 다음 차례에 그어진다. */}
          <li aria-hidden className="relative">
            <Rule i={LINES.length} />
          </li>
        </motion.ol>
      </Container>
    </section>
  );
}
