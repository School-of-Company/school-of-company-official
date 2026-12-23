"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { Container } from "./deck";
import { CARD_RADIUS, Eyebrow, Title } from "./toss";

const ITEMS = [
  {
    no: "01",
    title: "직접 운영해본 팀",
    desc: "행사 당일 입장 부스와 전시 부스를 직접 운영하며 문제를 확인했습니다",
  },
  {
    no: "02",
    title: "공공 기관과 일해본 경험",
    desc: "교육청, 지자체와 실제 행사와 사업을 함께 진행했습니다",
  },
  {
    no: "03",
    title: "끝난 뒤에도 고칩니다",
    desc: "운영 결과를 바탕으로 개선해서 다음 행사에 바로 적용합니다",
  },
];

// 스크롤하면 카드가 위에서 차곡차곡 쌓이고, 아래에 깔린 카드는 살짝 작아지며 어두워진다.
function StackCard({
  item,
  index,
  progress,
}: {
  item: (typeof ITEMS)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const total = ITEMS.length;
  const start = index / total;
  const end = (index + 1) / total;
  const scale = useTransform(progress, [start, end], [1, 0.92]);
  const dim = useTransform(progress, [start, end], [0, 0.35]);
  const last = index === total - 1;

  return (
    <div
      className="sticky"
      style={{ top: `calc(6rem + ${index * 1.25}rem)`, marginBottom: last ? 0 : "3vw" }}
    >
      <motion.div
        style={last ? undefined : { scale }}
        className={`relative flex min-h-[clamp(300px,34vw,560px)] origin-top flex-col justify-between overflow-hidden border border-border bg-surface p-[clamp(24px,3vw,56px)] ${CARD_RADIUS}`}
      >
        <p className="text-gradient text-[clamp(72px,9vw,170px)] font-bold leading-none tracking-[-0.05em]">
          {item.no}
        </p>
        <div>
          <p className="text-[clamp(22px,2.8vw,50px)] font-bold tracking-[-0.035em]">{item.title}</p>
          <p className="mt-3 max-w-[34ch] text-[clamp(14px,1.3vw,22px)] font-medium leading-[1.6] text-muted">
            {item.desc}
          </p>
        </div>
        {!last && (
          <motion.div
            aria-hidden
            style={{ opacity: dim }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        )}
      </motion.div>
    </div>
  );
}

export default function Strengths() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.6", "end end"],
  });

  return (
    <section className="bg-bg pb-[clamp(96px,12vw,220px)]">
      <Container>
        <Eyebrow center>강점</Eyebrow>
        <Title center lines={["만들고", { text: "끝나지 않습니다", gradient: true }]} />

        <div ref={ref} className="mx-auto mt-[clamp(48px,6vw,110px)] max-w-[1180px]">
          {ITEMS.map((item, i) => (
            <StackCard key={item.no} item={item} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </Container>
    </section>
  );
}
