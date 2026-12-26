"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MAJORS, MEMBERS, githubAvatar, githubUrl } from "@/entities/member";
import type { Major, Member } from "@/entities/member";
import { usePauseOffscreen } from "@/shared/lib";
import { Container, CountUp } from "./deck";
import { Eyebrow, Title } from "./toss";

// 한 줄이 화면을 채우도록 이름을 이만큼이 될 때까지 반복해서 이어 붙인다.
const MIN_ITEMS_PER_LOOP = 14;
// 이름 하나가 지나가는 데 걸리는 시간(초). 줄 길이가 달라도 흐르는 속도는 같게 맞춘다.
const SECONDS_PER_ITEM = 2.4;

const MAJOR_NAME = Object.fromEntries(MAJORS.map((m) => [m.key, m.name])) as Record<Major, string>;

// 전공별 인원(많은 순). 숫자 아래 요약 한 줄에 쓴다.
const MAJOR_SUMMARY = MAJORS.map((mj) => ({ name: mj.name, count: MEMBERS.filter((m) => m.major === mj.key).length }))
  .filter((x) => x.count > 0)
  .sort((x, y) => y.count - x.count);

// 두 줄로 번갈아 나눠 담아 두 줄의 구성이 비슷하게 섞이도록 한다. 두 줄은 서로 반대로 흐른다.
const ROWS = [MEMBERS.filter((_, i) => i % 2 === 0), MEMBERS.filter((_, i) => i % 2 === 1)];

function GithubMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

// GitHub 프로필 사진. 불러오지 못하면(아이디 변경·삭제 등) 이름 첫 글자로 대신한다.
function Avatar({ m }: { m: Member }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span aria-hidden className="grid size-full place-items-center text-[clamp(13px,1vw,17px)] font-bold text-muted">
        {m.name.slice(0, 1)}
      </span>
    );
  }
  return (
    <Image
      src={githubAvatar(m.github)}
      alt=""
      fill
      sizes="48px"
      onError={() => setFailed(true)}
      className="object-cover transition-transform duration-500 ease-out group-hover/pill:scale-110"
    />
  );
}

// 이름표. GitHub 프로필 사진이 붙어 있고, 누르면 새 탭에서 그 사람의 GitHub로 간다.
// 마우스를 올리면 살짝 떠오르며 로고색 테두리와 빛이 생긴다.
// hidden: 흐르는 줄의 복제본(화면 낭독기·키보드에서 숨김)
function MemberPill({ m, hidden = false }: { m: Member; hidden?: boolean }) {
  return (
    <a
      href={githubUrl(m.github)}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      aria-label={hidden ? undefined : `${m.gen}기 ${MAJOR_NAME[m.major]} ${m.name} GitHub 프로필 (새 탭)`}
      className="group/pill relative flex items-center gap-[clamp(8px,0.7vw,12px)] rounded-full bg-surface py-[clamp(6px,0.5vw,9px)] pr-[clamp(16px,1.4vw,24px)] pl-[clamp(6px,0.5vw,9px)] whitespace-nowrap ring-1 ring-transparent transition-[transform,box-shadow,background-color] duration-300 ease-out outline-none hover:-translate-y-1 hover:bg-bg hover:shadow-[0_14px_34px_-12px_rgba(255,59,92,0.5)] hover:ring-accent/50 focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span className="relative size-[clamp(32px,2.6vw,46px)] shrink-0 overflow-hidden rounded-full bg-surface2 ring-2 ring-bg transition-[box-shadow] duration-300 group-hover/pill:ring-accent/40">
        <Avatar m={m} />
      </span>
      <span className="flex items-baseline gap-2">
        <span className="text-[clamp(12px,0.85vw,15px)] font-semibold text-accent-soft">{m.gen}기</span>
        <span className="text-[clamp(16px,1.35vw,24px)] font-bold tracking-[-0.03em] transition-colors duration-300 group-hover/pill:text-accent">
          {m.name}
        </span>
        <span className="text-[clamp(12px,0.85vw,15px)] font-medium text-muted">{MAJOR_NAME[m.major]}</span>
      </span>
      <GithubMark className="size-[clamp(14px,1vw,18px)] shrink-0 text-muted/60 transition-colors duration-300 group-hover/pill:text-fg" />
    </a>
  );
}

// 이름이 한 줄로 끝없이 흘러간다. 마우스를 올리면 그 줄이 잠시 멈춘다.
function MarqueeRow({ people, reverse }: { people: Member[]; reverse: boolean }) {
  const loop: Member[] = [];
  while (loop.length < MIN_ITEMS_PER_LOOP) loop.push(...people);

  return (
    // 이름표가 떠오를 공간(위아래 여백)을 두어 잘리지 않게 한다.
    <div className="group flex overflow-hidden py-2 mask-[linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      {/* 같은 목록을 두 번 이어 붙이고 -50%만큼 움직여 이음매 없이 반복한다. 두 번째 묶음은 화면 낭독기에서 숨긴다. */}
      <div
        className={`flex w-max shrink-0 group-hover:paused motion-reduce:animate-none ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
        style={{ animationDuration: `${loop.length * SECONDS_PER_ITEM}s` }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 gap-2.5 pr-2.5">
            {loop.map((m, i) => (
              <li key={`${i}-${m.gen}-${m.name}`}>
                {/* 인원이 적어 반복된 이름표와 복제본은 키보드 이동에서 건너뛴다. */}
                <MemberPill m={m} hidden={copy === 1 || i >= people.length} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Members() {
  const stageRef = useRef<HTMLDivElement>(null);
  usePauseOffscreen(stageRef);

  // 이름표 뒤로 커서를 따라다니는 은은한 빛
  const onStageMove = (e: React.PointerEvent) => {
    const el = stageRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
    el.style.setProperty("--spot-o", "1");
  };
  const onStageLeave = () => stageRef.current?.style.setProperty("--spot-o", "0");

  return (
    <section className="overflow-hidden bg-bg py-[clamp(96px,11vw,200px)]">
      <Container>
        <Eyebrow center index={4}>Member</Eyebrow>
        <Title center lines={["각자의 분야에서", { text: "함께 완성하는 사람들", gradient: true }]} />

        <p className="mt-[clamp(32px,4vw,64px)] flex items-baseline justify-center gap-1.5 font-bold tracking-[-0.04em]">
          <span className="text-gradient text-[clamp(44px,4.6vw,84px)] leading-none tabular-nums">
            <CountUp to={MEMBERS.length} />
          </span>
          <span className="text-[clamp(15px,1.15vw,20px)] tracking-[-0.02em] text-muted">명의 팀원</span>
        </p>

        {/* 전공별 구성 요약. 누르는 버튼이 아니라 읽기만 하는 한 줄이다. */}
        <ul className="mx-auto mt-[clamp(14px,1.2vw,20px)] flex max-w-[640px] flex-wrap items-center justify-center gap-x-[clamp(16px,1.8vw,28px)] gap-y-1.5 text-[clamp(13px,0.95vw,16px)] font-medium text-muted">
          {MAJOR_SUMMARY.map((x) => (
            // 구분 점 없이 간격만 둔다(좁은 화면에서 줄이 바뀌면 점이 줄 맨 앞에 떨어져 어색하다).
            <li key={x.name} className="whitespace-nowrap">
              {x.name} <span className="font-bold text-fg tabular-nums">{x.count}</span>
            </li>
          ))}
        </ul>
      </Container>

      <div
        ref={stageRef}
        onPointerMove={onStageMove}
        onPointerLeave={onStageLeave}
        className="relative mt-[clamp(28px,3vw,52px)] [--spot-o:0] [--spot-x:50%] [--spot-y:50%]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: "var(--spot-o)",
            background:
              "radial-gradient(420px circle at var(--spot-x) var(--spot-y), rgba(255,59,92,0.14), transparent 65%)",
          }}
        />
        <div className="relative flex flex-col gap-1">
          {ROWS.map((row, i) => (
            <MarqueeRow key={i} people={row} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
