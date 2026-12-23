"use client";

import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/entities/project";
import { Container } from "./deck";
import { CARD_RADIUS, Eyebrow, Pop, Title } from "./toss";

type Featured = {
  slug: string;
  name: string;
  lines: string[];
  logo: React.ReactNode;
};

// 로고 위치와 자르기 값은 Figma 시안 좌표(타일 400×380 기준)를 그대로 퍼센트로 옮긴 것이다.
const FEATURED: Featured[] = [
  {
    slug: "expo",
    name: "EXPO",
    lines: ["교원 연수 및 박람회", "사전 신청, 등록 서비스"],
    logo: (
      <div className="absolute left-[9.75%] top-[26.3%] h-[54.7%] w-[84.5%] overflow-hidden">
        <Image
          src="/deck/logo-expo.png"
          alt="EXPO 로고"
          width={1164}
          height={1160}
          className="absolute left-[-8.14%] top-[-44.15%] h-[188.3%] w-[116.28%] max-w-none"
        />
      </div>
    ),
  },
  {
    slug: "gwangsan",
    name: "시민화폐 광산",
    lines: ["광산구 주민 화합을 위한 지역 화폐", "거래 관리 서비스"],
    logo: (
      <div className="absolute left-[27.5%] top-[26.3%] aspect-square w-[45%] overflow-hidden">
        <Image
          src="/deck/logo-gwangsan.png"
          alt="시민화폐 광산 로고"
          width={1000}
          height={1000}
          className="size-full object-cover"
        />
      </div>
    ),
  },
  {
    slug: "gwangtalpe",
    name: "光탈페",
    lines: ["광주고등학생의회 주관 학생주도형", "오디션 프로그램 관리 서비스"],
    logo: (
      <div className="absolute left-[22.5%] top-[27.1%] h-[45.8%] w-[55%] overflow-hidden">
        <Image
          src="/deck/logo-gwangtalpe.png"
          alt="光탈페 로고"
          width={1696}
          height={1345}
          className="size-full object-cover"
        />
      </div>
    ),
  },
  {
    slug: "bitgoeul",
    name: "빛고을직업교육혁신지구",
    lines: ["광주광역시 교육청 주관", "취업동아리 활동 관리 서비스"],
    logo: (
      <div className="absolute left-[27.5%] top-[26.3%] aspect-square w-[45%] overflow-hidden">
        <Image
          src="/deck/logo-bitgoeul.png"
          alt="빛고을직업교육혁신지구 로고"
          width={1024}
          height={500}
          className="absolute left-[-150%] top-[-8.79%] h-[195.31%] w-[400%] max-w-none"
        />
      </div>
    ),
  },
];

const FEATURED_SLUGS = new Set(FEATURED.map((f) => f.slug));

export default function FeaturedProjects() {
  const others = PROJECTS.filter((p) => !FEATURED_SLUGS.has(p.slug));

  return (
    <section id="projects" className="scroll-mt-16 bg-bg pb-[clamp(96px,12vw,220px)]">
      <Container>
        <Eyebrow center>프로젝트</Eyebrow>
        <Title center lines={["교육, 지역, 행사에서", { text: "직접 운영한 서비스", gradient: true }]} />

        <div className="mt-[clamp(48px,6vw,110px)] grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[1.4vw]">
          {FEATURED.map((f, i) => (
            <Pop key={f.slug} delay={(i % 4) * 0.1}>
              <Link
                href={`/projects/${f.slug}`}
                className={`group block h-full bg-surface p-[clamp(14px,1.2vw,22px)] transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_30px_60px_-24px_rgba(13,13,26,0.28)] ${CARD_RADIUS}`}
              >
                <div className="relative aspect-[400/380] overflow-hidden rounded-[clamp(16px,1.6vw,28px)] bg-white">
                  <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.07]">
                    {f.logo}
                  </div>
                  <span
                    aria-hidden
                    className="absolute bottom-3 right-3 flex size-10 translate-y-2 items-center justify-center rounded-full bg-accent text-base text-white opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    ↗
                  </span>
                </div>
                <div className="px-2 pb-3 pt-5">
                  <p className="text-[clamp(13px,1vw,17px)] font-bold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-[clamp(19px,1.7vw,30px)] font-bold leading-[1.25] tracking-[-0.03em]">
                    {f.name}
                  </p>
                  <p className="mt-2 text-[clamp(13px,0.98vw,17px)] font-medium leading-[1.55] text-muted">
                    {f.lines.join(" ")}
                  </p>
                </div>
              </Link>
            </Pop>
          ))}
        </div>

        {others.length > 0 && (
          <Pop className="mt-[clamp(32px,3.4vw,64px)]">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="text-[clamp(14px,1.1vw,18px)] font-bold text-muted">그 외 프로젝트</span>
              {others.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="rounded-full bg-surface px-5 py-2.5 text-[clamp(14px,1.1vw,18px)] font-bold tracking-[-0.01em] transition-[background-color,translate] duration-200 hover:-translate-y-0.5 hover:bg-surface2"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </Pop>
        )}
      </Container>
    </section>
  );
}
