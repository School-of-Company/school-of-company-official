"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { getProjectBySlug } from "@/entities/project";
import { useReducedMotionSafe } from "@/shared/lib";
import { Container } from "./deck";
import { Eyebrow, Title } from "./toss";

const FEATURED = [
  { slug: "expo", name: "EXPO", desc: "교원 연수 및 박람회 사전 신청, 등록 서비스" },
  { slug: "gwangsan", name: "시민화폐 광산", desc: "광산구 주민 화합을 위한 지역 화폐 거래 관리 서비스" },
  { slug: "gwangtalpe", name: "光탈페", desc: "광주고등학생의회 주관 학생주도형 오디션 프로그램 관리 서비스" },
  { slug: "bitgoeul", name: "빛고을직업교육혁신지구", desc: "광주광역시 교육청 주관 취업동아리 활동 관리 서비스" },
  { slug: "aikon", name: "Aikon", desc: "광주광역시교육청 AI교육원 운영 AI 캐릭터 생성 서비스" },
].map((f) => ({ ...f, image: getProjectBySlug(f.slug)!.image }));

const FRAME = "relative block aspect-video overflow-hidden rounded-[clamp(18px,2vw,32px)] bg-surface";
// 배경과 같은 흰색·검은색 이미지도 가장자리가 보이게 한다
const EDGE = "absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-fg/10";

const WIPE = "transition-[translate] duration-[900ms] ease-in-out motion-reduce:transition-none";

const TITLE = ["교육, 지역, 행사에서", "직접 운영한 서비스"];

function MobileList() {
  return (
    <div className="lg:hidden">
      <Eyebrow index={2}>Work</Eyebrow>
      <Title lines={TITLE} />
      <ul className="mt-12 space-y-14">
        {FEATURED.map((f) => (
          <li key={f.slug}>
            <Link href={`/projects/${f.slug}`} className="block">
              <span className={FRAME}>
                <Image src={f.image} alt="" fill sizes="100vw" className="object-cover" />
                <span aria-hidden className={EDGE} />
              </span>
              <h3 className="mt-6 text-[24px] font-bold leading-[1.35] tracking-[-0.035em]">{f.name}</h3>
              <p className="mt-2 text-balance text-[16px] font-medium leading-[1.7] text-muted">{f.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const GESTURE_GAP = 140; // 휠 신호가 이만큼 끊기면 새로 굴린 것으로 본다(ms)
const MIN_HOLD = 450;
const MAX_HOLD = 1000; // 끊지 않고 계속 굴리는 사람도 이 간격으로는 다음으로 넘어간다

// 휠을 한 번 세게 굴려도 프로젝트를 한 개씩만 넘긴다. 무대가 고정된 동안에는 스크롤 위치를 되돌려도 화면이 움직이지 않는다.
// 휠과 트랙패드에만 적용하고, 키보드·스크롤바·링크 이동은 막지 않는다.
function useOneStepPerWheel(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    let last = window.scrollY;
    let wheelAt = -Infinity;
    let steppedAt = -Infinity;
    let sameGesture = false;

    const held = (now: number) => {
      const since = now - steppedAt;
      return since < MIN_HOLD || (sameGesture && since < MAX_HOLD);
    };
    const measure = () => {
      const el = ref.current;
      if (!el?.offsetHeight) return null; // 모바일에서는 숨겨져 있다
      const top = el.getBoundingClientRect().top + window.scrollY;
      const step = (el.offsetHeight - window.innerHeight) / FEATURED.length;
      // -1은 구역 위, 0부터는 프로젝트 순번, 마지막 순번 다음은 구역 아래
      const zone = (y: number) => Math.min(FEATURED.length, Math.max(-1, Math.floor((y - top) / step)));
      return { top, step, zone };
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // 확대·축소
      const now = performance.now();
      if (now - wheelAt > GESTURE_GAP) sameGesture = false;
      wheelAt = now;
      const m = held(now) && e.cancelable ? measure() : null;
      if (!m) return;
      const z = m.zone(window.scrollY);
      if (z >= 0 && z < FEATURED.length) e.preventDefault();
    };

    const onScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const m = now - wheelAt < 300 ? measure() : null;
      const from = m?.zone(last);
      const to = m?.zone(y);
      if (!m || from === undefined || to === undefined || from === to) {
        last = y;
        return;
      }
      const dir = to > from ? 1 : -1;
      const inside = from >= 0 && from < FEATURED.length;
      const allowed = inside && held(now) ? from : from + dir;
      if (allowed !== from) {
        steppedAt = now;
        sameGesture = true;
      }
      if (allowed === to) {
        last = y;
        return;
      }
      last = Math.round(m.top + (dir > 0 ? (allowed + 1) * m.step - 2 : allowed * m.step + 2));
      window.scrollTo({ top: last, behavior: "instant" });
    };

    const el = ref.current;
    if (!el) return;
    const detach = () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
    };
    // passive가 아닌 휠 리스너는 페이지 전체의 스크롤을 메인 스레드에 묶는다. 구역이 가까울 때만 붙인다.
    // 모바일에서는 숨겨져 있어 붙지 않는다.
    const observer = new IntersectionObserver(
      ([entry]) => {
        detach();
        if (!entry.isIntersecting) return;
        last = window.scrollY;
        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("scroll", onScroll, { passive: true });
      },
      { rootMargin: "50% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      detach();
    };
  }, [ref]);
}

// 제목, 목록, 화면을 한 덩어리로 고정하고, 스크롤은 몇 번째 프로젝트인지만 정한다.
function PinnedStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotionSafe();
  useOneStepPerWheel(ref);
  // 가려진 이미지는 지연 로딩이 드러나는 순간에야 시작돼 전환이 끊겨 보인다. 구역이 다가오면 한꺼번에 받아 둔다.
  const near = useInView(ref, { once: true, margin: "100% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(FEATURED.length - 1, Math.max(0, Math.floor(p * FEATURED.length))));
  });

  // 스크롤 위치가 곧 선택이므로, 이름을 누르면 그 프로젝트 구간의 가운데로 옮긴다.
  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + (distance * (i + 0.5)) / FEATURED.length,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div ref={ref} className="relative hidden h-[350vh] lg:block">
      <div className="sticky top-0 flex h-dvh flex-col justify-center pt-16">
        <Eyebrow index={2}>Work</Eyebrow>
        <Title lines={TITLE} />

        <div className="mt-[clamp(28px,6vh,72px)] grid grid-cols-[1fr_1.35fr] items-stretch gap-x-16">
          <ul className="flex flex-col justify-between">
            {FEATURED.map((f, i) => {
              const on = active === i;
              return (
                <li key={f.slug}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-expanded={on}
                      className={`text-left text-[clamp(20px,2vw,28px)] font-bold leading-[1.4] tracking-[-0.035em] transition-colors duration-500 ${
                        on ? "" : "text-fg/30 hover:text-fg/70"
                      }`}
                    >
                      {f.name}
                    </button>
                  </h3>
                  <div
                    inert={!on}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${
                      on ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-balance pt-1 text-[clamp(15px,1.2vw,17px)] font-medium leading-[1.65] text-muted">
                        {f.desc}
                      </p>
                      <Link
                        href={`/projects/${f.slug}`}
                        className="mt-2 inline-block pb-1 text-[15px] font-bold text-accent underline-offset-4 hover:underline"
                      >
                        자세히 보기
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* 왼쪽 링크와 같은 곳으로 가므로 키보드와 화면 낭독기에서는 건너뛴다 */}
          <Link href={`/projects/${FEATURED[active].slug}`} tabIndex={-1} aria-hidden className={FRAME}>
            {/* 다음 화면이 아래에서부터 드러나며 앞 화면을 덮는다. 틀은 올리고 이미지는 같은 만큼 내려 제자리에 둔다.
                clip-path와 달리 transform은 매 프레임 다시 그리지 않는다. */}
            {FEATURED.map((f, i) => (
              <span
                key={f.slug}
                className={`absolute inset-0 overflow-hidden ${WIPE} ${i <= active ? "" : "translate-y-full"}`}
              >
                <span className={`absolute inset-0 ${WIPE} ${i <= active ? "" : "-translate-y-full"}`}>
                  <Image
                    src={f.image}
                    alt=""
                    fill
                    sizes="680px"
                    loading={near ? "eager" : "lazy"}
                    className="object-cover"
                  />
                </span>
              </span>
            ))}
            <span className={EDGE} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  return (
    <section id="projects" className="scroll-mt-16 bg-bg py-[clamp(96px,11vw,200px)] lg:scroll-mt-0 lg:pt-0 lg:pb-[clamp(56px,6vw,110px)]">
      <Container>
        <div className="mx-auto max-w-[1180px]">
          <MobileList />
          <PinnedStage />
        </div>
      </Container>
    </section>
  );
}
