"use client";

import { Container, CountUp } from "./deck";
import { CARD_RADIUS, Eyebrow, Pop, Title } from "./toss";

const STATS = [
  {
    label: "서비스 운영 사용자",
    desc: "빛고을, EXPO, 광탈페, 시민화폐를 실제로 쓴 사람들",
    number: <CountUp to={50000} />,
    suffix: "+",
    highlight: true,
  },
  {
    label: "외주 프로젝트 비용 절감",
    desc: "기관이 외부에 맡겼다면 들었을 비용 (원)",
    number: <CountUp to={1000} />,
    suffix: "만+",
  },
  {
    label: "실제 운영 중인 프로젝트",
    desc: "교육청, 지자체, 학생의회와 함께",
    number: <CountUp to={5} pad={2} />,
    suffix: "",
  },
];

export default function Stats() {
  return (
    <section className="bg-bg pb-[clamp(96px,12vw,220px)]">
      <Container>
        <Eyebrow center>성과</Eyebrow>
        <Title center lines={["실제 사람들이 쓰는", "서비스를 만듭니다"]} />

        <div className="mt-[clamp(48px,6vw,110px)] grid gap-4 lg:grid-cols-3 lg:gap-[1.4vw]">
          {STATS.map((s, i) => (
            <Pop key={s.label} delay={i * 0.1}>
              <div
                className={`flex h-full min-h-[clamp(280px,26vw,460px)] flex-col justify-between p-[clamp(24px,2.6vw,48px)] transition-transform duration-500 ease-out hover:-translate-y-1.5 ${CARD_RADIUS} ${
                  s.highlight
                    ? "bg-linear-to-br from-[#ff3b5c] to-[#be123c] text-white"
                    : "bg-surface"
                }`}
              >
                <p
                  className={`text-[clamp(16px,1.35vw,24px)] font-bold tracking-[-0.02em] ${
                    s.highlight ? "text-white/90" : ""
                  }`}
                >
                  {s.label}
                </p>
                <div>
                  <p className="whitespace-nowrap text-[clamp(44px,5.2vw,100px)] font-bold leading-none tracking-[-0.05em]">
                    {s.number}
                    {s.suffix}
                  </p>
                  <p
                    className={`mt-4 text-[clamp(14px,1.1vw,19px)] font-medium leading-[1.55] ${
                      s.highlight ? "text-white/80" : "text-muted"
                    }`}
                  >
                    {s.desc}
                  </p>
                </div>
              </div>
            </Pop>
          ))}
        </div>
      </Container>
    </section>
  );
}
