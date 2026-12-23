"use client";

import { motion } from "framer-motion";
import Countdown from "./Countdown";
import { EASE_OUT, useReducedMotionSafe } from "@/shared/lib";
import { Container } from "@/widgets/home-v2/deck";

const LINES = [
  { text: "스타트업", gradient: true, tail: "과 함께 할" },
  { text: "11기 팀원을 모집합니다", gradient: false, tail: "" },
];

export default function Hero() {
  const reduce = useReducedMotionSafe();

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-[clamp(72px,9vw,160px)] pt-[clamp(120px,13vw,240px)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
      />
      <Container className="relative text-center">
        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="text-[clamp(14px,1.15vw,20px)] font-bold tracking-[-0.01em] text-accent"
        >
          5세대 스타트업 팀원 공개 채용
        </motion.p>

        <h1 className="mt-4 text-[clamp(34px,5.6vw,104px)] font-bold leading-[1.18] tracking-[-0.035em]">
          {LINES.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.1em]">
              <motion.span
                className="block"
                initial={{ y: reduce ? 0 : "105%", opacity: reduce ? 1 : 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: EASE_OUT }}
              >
                <span className={line.gradient ? "text-gradient" : ""}>{line.text}</span>
                {line.tail}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: EASE_OUT }}
          className="mt-[clamp(40px,5vw,90px)]"
        >
          <Countdown />
        </motion.div>
      </Container>
    </section>
  );
}
