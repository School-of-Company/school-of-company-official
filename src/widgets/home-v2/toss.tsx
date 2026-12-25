"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { EASE_OUT } from "@/shared/lib";

// 토스처럼: 섹션마다 작은 라벨 + 큰 헤드라인 하나, 둥근 카드, 스크롤에 맞춰 나타나는 글자.

export const CARD_RADIUS = "rounded-[clamp(24px,2.4vw,44px)]";

// index를 주면 "01 ── Service"처럼 번호와 짧은 선이 붙어, 섹션이 차례로 이어지는 흐름이 보인다.
// 선은 라벨이 나타난 뒤 왼쪽부터 그어진다.
export function Eyebrow({ children, center, index }: { children: ReactNode; center?: boolean; index?: number }) {
  return (
    <motion.p
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-8% 0px" }}
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
      }}
      className={`flex items-center gap-[clamp(10px,0.9vw,14px)] text-[clamp(14px,1.15vw,20px)] font-bold tracking-[-0.01em] text-accent ${
        center ? "justify-center" : ""
      }`}
    >
      {index !== undefined && (
        <>
          <span className="tabular-nums">{String(index).padStart(2, "0")}</span>
          <motion.span
            aria-hidden
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 0.8, delay: 0.25, ease: EASE_OUT } },
            }}
            className="h-px w-[clamp(24px,2.6vw,44px)] origin-left bg-current opacity-50"
          />
        </>
      )}
      <span>{children}</span>
    </motion.p>
  );
}

// x·y·scale 대신 transform 문자열을 쓴다. 그래야 메인 스레드가 바빠도 컴포지터에서 끊기지 않고 재생된다.
// 블러(filter)는 쓰지 않는다. 연출이 끝난 뒤에도 filter가 남아 글자가 흐릿해지거나 그라데이션이 깜빡였다.
function TitleWord({ word, index, gradient }: { word: string; index: number; gradient?: boolean }) {
  return (
    <span className="mr-[0.26em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0">
      <motion.span
        className={`inline-block ${gradient ? "text-gradient" : ""}`}
        initial={{ transform: "translateY(100%)", opacity: 0 }}
        whileInView={{ transform: "translateY(0%)", opacity: 1 }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 0.9, delay: index * 0.06, ease: EASE_OUT }}
      >
        {word.split("*").map((part, i) =>
          i % 2 ? (
            <span key={i} className="text-gradient">
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </motion.span>
    </span>
  );
}

export type TitleLine = string | { text: string; gradient?: boolean };

// *별표*로 감싼 부분은 그라데이션으로 칠한다. 한 단어 안에서만 쓴다(예: "*서비스*로").
// 헤드라인: 단어가 하나씩 블러가 풀리며 올라온다.
export function Title({
  lines,
  center,
  className = "",
}: {
  lines: TitleLine[];
  center?: boolean;
  className?: string;
}) {
  let wordIndex = 0;
  return (
    <h2
      className={`mt-4 text-[clamp(30px,4.4vw,80px)] font-bold leading-[1.22] tracking-[-0.035em] ${
        center ? "text-center" : ""
      } ${className}`}
    >
      {lines.map((line, li) => {
        const { text, gradient } = typeof line === "string" ? { text: line, gradient: false } : line;
        return (
          <span key={li} className="block">
            {text.split(" ").map((word) => (
              <TitleWord key={`${li}-${wordIndex}`} word={word} index={wordIndex++} gradient={gradient} />
            ))}
          </span>
        );
      })}
    </h2>
  );
}

// 카드가 아래에서 튀어 오르듯 등장한다.
export function Pop({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, transform: "translateY(70px) scale(0.94)" }}
      whileInView={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScrubWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

// 스크롤에 맞춰 글자가 한 단어씩 진해지는 문단.
export function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = (i / words.length) * 0.85;
        return (
          <ScrubWord key={i} word={w} range={[start, start + 0.15]} progress={scrollYProgress} />
        );
      })}
    </p>
  );
}
