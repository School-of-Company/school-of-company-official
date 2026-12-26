"use client";

import { useEffect } from "react";
import type { RefObject } from "react";

// 화면 밖에 있는 동안 data-offscreen을 붙인다. globals.css가 이 값을 보고 안쪽의 반복 애니메이션을 멈춘다.
export function usePauseOffscreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => el.toggleAttribute("data-offscreen", !entry.isIntersecting),
      { rootMargin: "20% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}
