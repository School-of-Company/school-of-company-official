"use client";

import { motion } from "framer-motion";
import { EASE_OUT, useReducedMotionSafe } from "@/shared/lib";
import { Logo } from "@/shared/ui";
import { Container } from "./deck";
import { ScrubText } from "./toss";

export default function Intro() {
  const reduce = useReducedMotionSafe();

  return (
    <section className="bg-bg py-[clamp(96px,14vw,260px)]">
      <Container>
        <div className="mx-auto max-w-[1180px]">
          {/* 로고는 한 번 나타난 뒤 제자리에 고정된다 */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 36, scale: reduce ? 1 : 0.85 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.1, ease: EASE_OUT }}
            className="relative mx-auto mb-[clamp(40px,5vw,88px)] w-[clamp(150px,14vw,250px)]"
          >
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 size-[220%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(255,59,92,0.2),rgba(255,59,92,0.1)_45%,transparent)]"
            />
            <Logo className="relative w-full" idPrefix="intro-logo" />
          </motion.div>

          <ScrubText
            className="mt-6 text-[clamp(26px,3.6vw,64px)] font-bold leading-[1.4] tracking-[-0.03em]"
            text="우리는 의뢰를 받고, 설계하고, 개발하고, 운영합니다. 요구사항을 듣는 것에서 시작해 출시한 뒤 개선하는 일까지, 한 팀이 끝까지 맡습니다. 수만 명이 쓰는 서비스가 그 결과입니다."
          />
        </div>
      </Container>
    </section>
  );
}
