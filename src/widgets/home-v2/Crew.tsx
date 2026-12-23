"use client";

import { Container, CountUp } from "./deck";
import { CARD_RADIUS, Eyebrow, Pop, Title } from "./toss";

const ROLES = [
  { name: "Planning", count: 1 },
  { name: "Design", count: 1 },
  { name: "Backend", count: 7 },
  { name: "Frontend", count: 5 },
  { name: "DevOps", count: 3 },
  { name: "AI", count: 2 },
  { name: "Security", count: 1 },
];


export default function Crew() {
  return (
    <section className="bg-bg py-[clamp(96px,12vw,220px)]">
      <Container>
        <Eyebrow center>팀</Eyebrow>
        <Title center lines={[{ text: "20명이", gradient: true }, "함께 만듭니다"]} />

        <div className="mt-[clamp(48px,6vw,110px)] grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 lg:gap-[1vw]">
          {ROLES.map((r, i) => (
            <Pop key={r.name} delay={i * 0.06}>
              <div
                className={`flex aspect-[4/5] flex-col justify-between bg-surface p-[clamp(16px,1.6vw,30px)] transition-transform duration-500 ease-out hover:-translate-y-1.5 ${CARD_RADIUS}`}
              >
                <p className="text-[clamp(14px,1.2vw,21px)] font-bold tracking-[-0.02em] text-muted">
                  {r.name}
                </p>
                <p className="text-[clamp(52px,5.4vw,100px)] font-bold leading-none tracking-[-0.05em]">
                  <CountUp to={r.count} />
                </p>
              </div>
            </Pop>
          ))}
        </div>

      </Container>
    </section>
  );
}
