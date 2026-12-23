"use client";

import { Container } from "./deck";
import { Eyebrow, Title } from "./toss";

const ROW_A = ["광주광역시교육청", "광주광역시교육청 AI교육원", "광주고등학생의회", "광산구청"];
const ROW_B = ["광주고등학생의회", "광산구청", "광주광역시교육청", "광주광역시교육청 AI교육원"];

function Marquee({ items, reverse }: { items: string[]; reverse?: boolean }) {
  // 끊김 없는 무한 루프를 위해 같은 목록을 두 번 이어 붙인다 (-50% 이동).
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div className="flex overflow-hidden">
      <div
        className={`flex w-max shrink-0 gap-4 pr-4 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } motion-reduce:animate-none`}
      >
        {doubled.map((name, i) => (
          <span
            key={i}
            className="rounded-full bg-bg px-[clamp(24px,2.6vw,48px)] py-[clamp(14px,1.5vw,28px)] text-[clamp(20px,2.4vw,44px)] font-bold tracking-[-0.03em]"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  return (
    <section className="overflow-hidden bg-surface py-[clamp(96px,12vw,220px)]">
      <Container>
        <Eyebrow center>함께한 기관</Eyebrow>
        <Title center lines={["다양한 기관과", { text: "실제 사업으로 일했습니다", gradient: true }]} />
      </Container>

      <div className="mt-[clamp(48px,6vw,110px)] flex flex-col gap-4">
        <Marquee items={ROW_A} />
        <Marquee items={ROW_B} reverse />
      </div>
    </section>
  );
}
