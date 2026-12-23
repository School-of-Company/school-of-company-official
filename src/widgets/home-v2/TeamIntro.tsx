"use client";

import { Container } from "./deck";
import { CARD_RADIUS, Pop } from "./toss";

const POINTS = [
  { no: "01", title: "학생 개발팀, 그 이상", desc: "배움에 머물지 않고 실제로 쓰이는 서비스를 만듭니다" },
  { no: "02", title: "결과물로 증명", desc: "요구사항 분석부터 설계, 개발, 운영까지 직접 합니다" },
  { no: "03", title: "성장을 갈망하는 팀", desc: "각자의 가능성을 실제 결과로 증명합니다" },
];

export default function TeamIntro() {
  return (
    <section className="bg-bg pb-[clamp(96px,12vw,220px)]">
      <Container>
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-[1.4vw]">
          {POINTS.map((p, i) => (
            <Pop key={p.no} delay={0.1 + i * 0.1}>
              <div
                className={`flex h-full flex-col justify-center bg-surface p-[clamp(24px,2.4vw,44px)] transition-transform duration-500 ease-out hover:-translate-y-1 ${CARD_RADIUS}`}
              >
                <p className="text-[clamp(14px,1.15vw,20px)] font-bold text-accent">{p.no}</p>
                <p className="mt-3 text-[clamp(20px,2vw,36px)] font-bold tracking-[-0.03em]">
                  {p.title}
                </p>
                <p className="mt-2 text-[clamp(14px,1.1vw,19px)] font-medium leading-[1.55] text-muted">
                  {p.desc}
                </p>
              </div>
            </Pop>
          ))}
        </div>
      </Container>
    </section>
  );
}
