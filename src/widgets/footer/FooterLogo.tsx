"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Logo } from "@/shared/ui";

// 푸터의 큰 로고. 평소엔 옅은 회색이고, 마우스가 지나간 자리만 원래 색으로 물든다.
const SPOT = 300;

export default function FooterLogo() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 28, mass: 0.5 });
  const active = useMotionValue(0);
  const opacity = useSpring(active, { stiffness: 160, damping: 26 });

  const mask = useMotionTemplate`radial-gradient(${SPOT}px circle at ${sx}px ${sy}px, #000 0%, #000 30%, transparent 100%)`;

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
    active.set(1);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={onMove}
      onPointerLeave={() => active.set(0)}
      className="relative select-none"
    >
      {/* 바닥: 옅은 회색 로고 */}
      <Logo mono idPrefix="footer-big-base" className="h-auto w-full text-fg/[0.09]" />

      {/* 위: 원래 색 로고를 마우스 주변만 보이게 마스크 */}
      <motion.div
        aria-hidden
        style={{ opacity, WebkitMaskImage: mask, maskImage: mask }}
        className="pointer-events-none absolute inset-0 [@media(hover:none)]:opacity-100! [@media(hover:none)]:[-webkit-mask-image:none]! [@media(hover:none)]:[mask-image:none]!"
      >
        <Logo idPrefix="footer-big-color" className="h-auto w-full text-accent" />
      </motion.div>
    </div>
  );
}
