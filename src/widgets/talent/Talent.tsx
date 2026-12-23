"use client";

import { Container } from "@/widgets/home-v2/deck";
import { CARD_RADIUS, Eyebrow, Pop, Title } from "@/widgets/home-v2/toss";
import { CommitmentIcon, CommunicationIcon, GrowthIcon } from "./icons";

const TRAITS = [
  {
    title: "책임감 있는 몰입",
    description: "진행 중인 프로젝트에 애정과 책임감을 가진 사람",
    Icon: CommitmentIcon,
  },
  {
    title: "활발한 커뮤니케이션",
    description: "팀원과 커뮤니케이션이 활발하고 연락을 잘 보는 사람",
    Icon: CommunicationIcon,
  },
  {
    title: "성장을 향한 갈망",
    description: "전공 실력을 향상시키고 개발자로서 성장하고 싶은 사람",
    Icon: GrowthIcon,
  },
];

export default function Talent() {
  return (
    <section id="talent" className="scroll-mt-16 py-[clamp(72px,9vw,160px)]">
      <Container>
        <Eyebrow center>인재상</Eyebrow>
        <Title center lines={[{ text: "기술보다 태도를", gradient: true }, "먼저 봅니다"]} />

        <div className="mt-[clamp(40px,5vw,90px)] grid gap-3 sm:grid-cols-3 lg:gap-[1vw]">
          {TRAITS.map((trait, i) => (
            <Pop key={trait.title} delay={i * 0.08} className="h-full">
              <div
                className={`group flex h-full flex-col items-center bg-surface p-[clamp(24px,2.4vw,44px)] text-center transition-transform duration-500 ease-out hover:-translate-y-1.5 ${CARD_RADIUS}`}
              >
                <div className="flex flex-1 items-center justify-center py-[clamp(24px,3vw,56px)] text-accent transition-transform duration-500 group-hover:scale-110">
                  <trait.Icon />
                </div>
                <h3 className="text-[clamp(22px,2vw,36px)] font-bold tracking-[-0.03em]">
                  {trait.title}
                </h3>
                <p className="mt-3 text-[clamp(14px,1.1vw,19px)] leading-relaxed text-muted">
                  {trait.description}
                </p>
              </div>
            </Pop>
          ))}
        </div>
      </Container>
    </section>
  );
}
