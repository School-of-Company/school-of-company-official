"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/shared/lib";

// 화면 중앙을 (0, 0)으로 둔 사진 중심의 위치.
// from은 뭉친 덩어리 안의 자리(단위 --u, 사진 한 변은 데스크톱 28 / 모바일 44),
// to는 펼친 자리(x는 vw, y는 vh), scale은 펼쳤을 때의 크기다.
type Spot = { from: [x: number, y: number]; to: [x: number, y: number]; scale: number };

// 사진을 추가하려면 public/photos에 넣고 여기에 한 줄 더한다. 뒤에 적은 사진이 위에 쌓인다.
// from은 덩어리에 빈틈이 없도록, to는 가운데 문구를 가리지 않도록 잡는다.
const PHOTOS: { src: string; alt: string; focus?: string; desktop: Spot; mobile: Spot }[] = [
  {
    src: "/photos/graduation.webp",
    alt: "야외에서 꽃다발을 들고 모인 팀원들",
    desktop: { from: [-24, -9], to: [-43, -25], scale: 0.7 },
    mobile: { from: [-26, -34], to: [-34, -29], scale: 0.8 },
  },
  {
    src: "/photos/team-indoor.webp",
    alt: "실내에서 함께 포즈를 취한 팀원들",
    desktop: { from: [24, -10], to: [41, -26], scale: 0.6 },
    mobile: { from: [17, -2], to: [37, -15], scale: 0.62 },
  },
  {
    src: "/photos/team-pose.webp",
    alt: "줄지어 손을 뻗어 포즈를 취한 팀원들",
    desktop: { from: [4, 13.5], to: [-9, 37], scale: 0.55 },
    mobile: { from: [-8, 34], to: [-10, 36], scale: 0.75 },
  },
  {
    src: "/photos/expo-yoba.webp",
    alt: "EXPO와 YOBA를 소개하는 전시 부스",
    desktop: { from: [-22, 12], to: [-41, 24], scale: 0.66 },
    mobile: { from: [-27, 6], to: [-35, 18], scale: 0.75 },
  },
  {
    src: "/photos/booth-desk.webp",
    alt: "행사 입장 부스에서 노트북으로 등록을 돕는 팀원들",
    focus: "35% 50%",
    desktop: { from: [-13, -14], to: [-21, -36], scale: 0.5 },
    mobile: { from: [-2, -26], to: [-5, -20], scale: 0.62 },
  },
  {
    src: "/photos/blossom.webp",
    alt: "벚꽃나무 아래에서 찍은 단체 사진",
    desktop: { from: [15, -14.5], to: [14, -35], scale: 0.55 },
    mobile: { from: [24, -38], to: [30, -34], scale: 0.75 },
  },
  {
    src: "/photos/booth-team.webp",
    alt: "직접 운영한 입장 부스 앞에 모인 팀원들",
    focus: "60% 50%",
    desktop: { from: [24.5, 11], to: [38, 23], scale: 0.78 },
    mobile: { from: [20, 28], to: [30, 21], scale: 0.85 },
  },
];

// 출발·도착 자리는 바뀌지 않는 CSS 변수로 두고, 화면 크기에 따른 선택도 CSS가 맡는다.
const spotVars = ({ from, to, scale }: Spot, prefix: string) => ({
  [`--${prefix}x0`]: `calc(var(--u) * ${from[0]})`,
  [`--${prefix}y0`]: `calc(var(--u) * ${from[1]})`,
  [`--${prefix}x1`]: `${to[0]}vw`,
  [`--${prefix}y1`]: `${to[1]}vh`,
  [`--${prefix}s1`]: scale,
});

// 진행도를 CSS 변수로 넘기면 스크롤할 때마다 아래 요소의 스타일을 모두 다시 계산한다.
// 움직이는 요소의 transform만 직접 바꾼다.
const spotTransform = (p: number) => {
  const mix = (axis: string) => `calc(var(--${axis}0) * ${1 - p} + var(--${axis}1) * ${p})`;
  return `translate(-50%, -50%) translate(${mix("x")}, ${mix("y")}) scale(calc(${1 - p} + var(--s1) * ${p}))`;
};

// 빈틈없이 뭉쳐 있던 사진들이 스크롤에 맞춰 화면 밖으로 흩어지고, 빈 가운데에서 문구가 커지며 드러난다.
export default function PhotoSpread() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0.08, 0.82], [0, 1]);
  // 스크롤의 거친 단계를 부드럽게 잇는다. 너무 무르면 손가락보다 늦게 따라와 모바일에서 밀리는 느낌이 난다.
  const p = useSpring(raw, { stiffness: 300, damping: 30, mass: 0.4, restDelta: 0.0005 });
  const transform = useTransform(p, spotTransform);
  const textOpacity = useTransform(p, [0.35, 0.85], [0, 1]);
  const textScale = useTransform(p, [0.3, 1], [0.55, 1]);

  return (
    <section className="bg-bg pb-[clamp(96px,12vw,220px)]">
      <div ref={ref} className={reduce ? "" : "h-[280vh]"}>
        <div
          // dvh는 모바일 주소창이 접히고 펴질 때마다 바뀌어 사진이 튄다. 바뀌지 않는 lvh로 고정한다.
          className="sticky top-0 h-lvh overflow-hidden [--u:min(0.9vw,1vh)] lg:[--u:min(0.8vw,1.35vh)]"
        >
          <motion.h2
            style={{ opacity: reduce ? 1 : textOpacity, scale: reduce ? 1 : textScale }}
            className="absolute inset-0 grid place-content-center will-change-[transform,opacity] px-6 text-center text-[clamp(30px,4.4vw,80px)] font-bold leading-[1.22] tracking-[-0.035em]"
          >
            <span>직접 만들고,</span>
            <span>
              <span className="text-gradient">현장</span>에서 운영합니다
            </span>
          </motion.h2>

          {PHOTOS.map((photo) => (
            <motion.div
              key={photo.src}
              style={{ transform: reduce ? spotTransform(1) : transform, ...spotVars(photo.mobile, "m"), ...spotVars(photo.desktop, "d") } as CSSProperties}
              className="absolute left-1/2 top-1/2 size-[calc(var(--u)*44)] will-change-transform [--s1:var(--ms1)] [--x0:var(--mx0)] [--x1:var(--mx1)] [--y0:var(--my0)] [--y1:var(--my1)] lg:size-[calc(var(--u)*28)] lg:[--s1:var(--ds1)] lg:[--x0:var(--dx0)] lg:[--x1:var(--dx1)] lg:[--y0:var(--dy0)] lg:[--y1:var(--dy1)]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 60vw"
                className="object-cover"
                style={{ objectPosition: photo.focus }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
