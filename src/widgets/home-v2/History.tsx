"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { GithubIcon } from "@/shared/ui";
import { BandGlow, Container, SOFT_BAND } from "./deck";
import { Eyebrow, Pop, Title } from "./toss";

type Period = {
  label: string;
  from: string;
  to: string;
  headline: string;
  years: { year: string; items: { text: string; github: string }[] }[];
};

// 날짜 근거: GitHub 저장소의 첫 커밋과 릴리스, App Store 출시일, 행사 사진.
// github는 github.com 뒤에 붙는 경로다. 비공개 저장소는 방문자에게 404로 보이니 넣지 않는다.
// 시기 이름(label)과 소개 문장(headline)은 초안이다.
const PERIODS: Period[] = [
  {
    label: "확장기",
    from: "현재",
    to: "2025",
    headline: "교육청을 넘어 지역 곳곳의 서비스로",
    years: [
      {
        year: "2026",
        items: [
          { text: "2월, 광탈페 서버 새 버전 개발 시작", github: "School-of-Company/Gwangju-talent-festival-Server-V2" },
          { text: "3월, 시민화폐 광산 iOS 앱 출시", github: "School-of-Company/Gwangsan-Crossplatform" },
          { text: "5월, AI 캐릭터 생성 서비스 Aikon 개발 시작", github: "Team-OTL/AIKON-Client" },
          { text: "7월, 스타트업 공식 홈페이지 개발 시작", github: "School-of-Company/school-of-company-official" },
          { text: "9월, EXPO 서버 새 버전 개발 시작", github: "School-of-Company/Expo-Server-V2" },
          { text: "10월, AI 미래교육박람회에서 입장 부스 운영", github: "School-of-Company/Expo-Client" },
        ],
      },
      {
        year: "2025",
        items: [
          { text: "3월, EXPO 만족도 조사용 QR 앱 개발 시작", github: "School-of-Company/Expo-Qr-Android" },
          { text: "4월, 시민화폐 광산 개발 시작", github: "School-of-Company/Gwangsan-Android" },
          { text: "4월, 광탈페 개발 시작", github: "School-of-Company/Gwangju-talent-festival-Client" },
          { text: "5월, EXPO 첫 정식 버전 배포", github: "School-of-Company/Expo-Server/releases/tag/v2025.5.1" },
          { text: "7월, 시민화폐 광산 채팅 서버 개발 시작", github: "School-of-Company/Gwangsan-Chatting-Server" },
          { text: "12월, 더기쁨노인복지센터 홈페이지 개발 시작", github: "School-of-Company/JoyCenter-client" },
        ],
      },
    ],
  },
  {
    label: "시작기",
    from: "2024",
    to: "2023",
    headline: "교육청과 함께 만든 첫 서비스",
    years: [
      {
        year: "2024",
        items: [
          { text: "5월, 빛고을직업교육혁신지구 첫 정식 버전 배포", github: "School-of-Company/Bitgouel-Frontend/releases/tag/v1.0.0" },
          { text: "10월, 박람회 사전 등록 서비스 EXPO 개발 시작", github: "School-of-Company/Expo-Server" },
        ],
      },
      {
        year: "2023",
        items: [
          { text: "10월, 빛고을직업교육혁신지구 개발 시작", github: "School-of-Company/Bitgouel-Server" },
        ],
      },
    ],
  },
];

function PeriodName({ period }: { period: Period }) {
  return (
    <>
      <p className="text-[clamp(15px,1.3vw,20px)] font-semibold text-muted">{period.label}</p>
      <h3 className="mt-2 text-[clamp(40px,5.4vw,84px)] font-bold leading-[1.12] tracking-[-0.045em] tabular-nums lg:mt-4">
        <span className="lg:block">{period.from} - </span>
        <span className="lg:block">{period.to}</span>
      </h3>
    </>
  );
}

function PeriodRow({ period, index, onEnter }: { period: Period; index: number; onEnter: (index: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const dot = useTransform(scrollYProgress, [0, 0.04], [0, 1]);
  const gap = index === PERIODS.length - 1 ? "" : "pb-[clamp(72px,8vw,140px)]";

  // 점이 켜지는 높이(화면의 60%)를 지나는 구간이 현재 기간이다
  const current = useInView(ref, { margin: "-60% 0px -40% 0px" });
  useEffect(() => {
    if (current) onEnter(index);
  }, [current, index, onEnter]);

  return (
    <li ref={ref} className="relative grid grid-cols-[24px_1fr] gap-x-5 lg:gap-x-[clamp(32px,4vw,64px)]">
      {/* 데스크톱에서는 왼쪽에 고정된 기간이 대신 보이고, 이 제목은 화면 낭독기만 읽는다 */}
      <div className="col-start-2 row-start-1 mb-8 lg:sr-only">
        <PeriodName period={period} />
      </div>

      <div aria-hidden className="relative col-start-1 row-span-2 row-start-1">
        <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-border">
          <motion.div style={{ scaleY: scrollYProgress }} className="absolute inset-0 origin-top bg-accent" />
        </div>
        <span className="relative grid size-6 place-items-center rounded-full bg-surface2 ring-4 ring-bg">
          <motion.span
            style={{ opacity: dot, scale: dot }}
            className="grid size-full place-items-center rounded-full bg-accent/25"
          >
            <span className="size-2.5 rounded-full bg-accent" />
          </motion.span>
        </span>
      </div>

      <div className={`col-start-2 row-start-2 ${gap}`}>
        <p className="max-w-[18ch] text-[clamp(21px,2.1vw,34px)] font-bold leading-[1.4] tracking-[-0.03em] text-accent lg:-mt-2">
          {period.headline}
        </p>
        <ol className="mt-10 space-y-12 lg:mt-14 lg:space-y-16">
          {period.years.map((y) => (
            <li key={y.year}>
              <Pop>
                <h4 className="text-[clamp(22px,1.9vw,30px)] font-bold tracking-[-0.03em] tabular-nums">{y.year}</h4>
                <ul className="mt-4 space-y-2.5 text-[clamp(15px,1.2vw,18px)] font-medium leading-[1.6] text-muted">
                  {y.items.map((item) => (
                    <li key={item.text}>
                      {item.text}
                      <a
                        href={`https://github.com/${item.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.text}, GitHub에서 보기(새 창)`}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-1.5 py-1 sm:ml-1.5 sm:px-2 sm:py-0.5 align-middle text-[0.82em] font-semibold text-fg/70 transition-colors hover:bg-surface2 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        <GithubIcon className="size-[1.15em]" />
                        <span className="hidden sm:inline">GitHub</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Pop>
            </li>
          ))}
        </ol>
      </div>
    </li>
  );
}

export default function History() {
  const [active, setActive] = useState(0);

  return (
    <section id="history" className={`relative isolate scroll-mt-16 ${SOFT_BAND} py-[clamp(96px,11vw,200px)]`}>
      <BandGlow />
      <Container>
        <Eyebrow center index={3}>History</Eyebrow>
        <Title center lines={["*스타트업*은", "배운 것을 *서비스*로", "만들어 왔습니다"]} />
        <div className="mx-auto mt-[clamp(64px,8vw,140px)] max-w-[1180px] lg:grid lg:grid-cols-[1fr_1.6fr]">
          {/* 기간은 제자리에 고정하고, 오른쪽 구간이 바뀌면 같은 자리에서 글자만 교체한다 */}
          <div aria-hidden className="hidden lg:block">
            <div className="sticky top-[28vh] grid">
              {PERIODS.map((p, i) => (
                <div
                  key={p.to}
                  className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <PeriodName period={p} />
                </div>
              ))}
            </div>
          </div>
          <ol>
            {PERIODS.map((p, i) => (
              <PeriodRow key={p.to} period={p} index={i} onEnter={setActive} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
