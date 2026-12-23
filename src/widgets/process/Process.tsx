"use client";

import { cubicBezier, motion } from "framer-motion";
import { APPLICATION_DEADLINE } from "@/shared/config";
import { useDeadlinePassed } from "@/shared/lib";
import { Container } from "@/widgets/home-v2/deck";
import { CARD_RADIUS, Eyebrow, Pop, Title } from "@/widgets/home-v2/toss";

function formatDeadlineKorean(iso: string) {
  const parts = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).formatToParts(new Date(iso));

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";

  return `${get("year")}년 ${get("month")}월 ${get("day")}일(${get("weekday")}) ${get("dayPeriod")} ${get("hour")}시 ${get("minute")}분 ${get("second")}초`;
}

// APPLICATION_DEADLINE never changes at runtime, so this is computed once at
// module scope instead of on every render.
const DEADLINE_LABEL = formatDeadlineKorean(APPLICATION_DEADLINE);

const STEPS = [
  {
    index: "01",
    title: "서류 접수",
    body: "이력과 포부가 담긴 지원서를 접수받습니다.",
  },
  {
    index: "02",
    title: "서류 발표",
    body: "제출하신 지원서를 검토해 서류 결과를 개별 안내합니다.",
    timing: "마감 후 약 1주 내 안내",
  },
  {
    index: "03",
    title: "면접",
    body: "면접 일정과 방식은 서류 결과 발표 시 함께 안내됩니다.",
    timing: "서류 결과 발표 후 순차 진행",
  },
  {
    index: "04",
    title: "면접 결과 발표",
    body: "면접까지 마친 지원자에게 면접 결과를 안내합니다.",
    timing: "면접 종료 후 안내",
  },
];

export default function Process() {
  const isOver = useDeadlinePassed(APPLICATION_DEADLINE);

  return (
    <section
      id="process"
      className={`scroll-mt-16 pt-[clamp(72px,9vw,160px)] ${isOver ? "pb-[clamp(72px,9vw,160px)]" : ""}`}
    >
      <Container>
        <Eyebrow center>모집 일정</Eyebrow>
        <Title center lines={["지원부터 합류까지,", { text: "이렇게 진행됩니다", gradient: true }]} />

        <div className="mt-[clamp(40px,5vw,90px)] grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[1vw]">
          {STEPS.map((step, i) => (
            <Pop key={step.index} delay={i * 0.08} className="h-full">
              <div
                className={`flex h-full min-h-[clamp(260px,22vw,400px)] flex-col bg-surface p-[clamp(24px,2.4vw,44px)] ${CARD_RADIUS}`}
              >
                <p className="text-[clamp(52px,5vw,92px)] font-bold leading-none tracking-[-0.05em] text-accent">
                  {step.index}
                </p>
                <h3 className="mt-[clamp(20px,2vw,36px)] text-[clamp(22px,2vw,36px)] font-bold tracking-[-0.03em]">
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-[clamp(14px,1.1vw,19px)] leading-relaxed text-muted">
                  {step.body}
                </p>
                <p className="mt-5 text-[clamp(13px,1vw,17px)] font-bold text-accent">
                  {i === 0 ? (isOver ? "모집이 마감되었습니다" : DEADLINE_LABEL) : step.timing}
                </p>
              </div>
            </Pop>
          ))}
        </div>
      </Container>
    </section>
  );
}
