"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EASE_OUT } from "@/shared/lib";
import { LogoMark } from "@/shared/ui";
import { Container } from "./deck";
import Magnetic from "./Magnetic";
import { CARD_RADIUS, Pop, Title } from "./toss";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-bg pb-[clamp(72px,8vw,150px)]">
      <Container>
        <Pop>
          <div
            className={`relative isolate overflow-hidden bg-linear-to-br from-[#ff3b5c] via-[#e11d48] to-[#9f1239] px-6 py-[clamp(72px,9vw,170px)] text-center text-white ${CARD_RADIUS}`}
          >
            {/* 원본 로고 심볼을 같은 색 계열의 워터마크로 깔아 둔다 */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: EASE_OUT }}
              className="pointer-events-none absolute -bottom-[22%] -right-[6%] -z-10 w-[min(70vw,760px)] text-white/[0.14]"
            >
              <LogoMark mono className="h-auto w-full" />
            </motion.div>
            <div
              aria-hidden
              className="pointer-events-none absolute -left-[20%] -top-[50%] -z-10 aspect-square w-[80%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.1),rgba(255,255,255,0.05)_50%,transparent)]"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
              className="flex items-center justify-center gap-[clamp(10px,0.9vw,14px)] text-[clamp(14px,1.15vw,20px)] font-bold text-white/80"
            >
              <span className="tabular-nums">05</span>
              <span aria-hidden className="h-px w-[clamp(24px,2.6vw,44px)] bg-current opacity-50" />
              <span>Contact</span>
            </motion.p>

            <Title center lines={["함께 만들 다음", "프로젝트를 기다립니다"]} />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE_OUT }}
              className="mt-[clamp(28px,3vw,52px)] flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href="mailto:schoolofcompany@gmail.com"
                className="rounded-full bg-white/15 px-6 py-3 text-[clamp(14px,1.1vw,18px)] font-semibold transition-colors hover:bg-white/25"
              >
                schoolofcompany@gmail.com
              </a>
              <a
                href="https://www.schoolofcompany.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/15 px-6 py-3 text-[clamp(14px,1.1vw,18px)] font-semibold transition-colors hover:bg-white/25"
              >
                schoolofcompany.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE_OUT }}
              className="mt-8"
            >
              <Magnetic strength={0.3}>
                <Link
                  href="/recruit"
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-4 pl-8 pr-7 text-base font-bold text-[#be123c] shadow-[0_16px_40px_-14px_rgba(0,0,0,0.45)] transition-transform duration-150 active:scale-[0.97]"
                >
                  11기 지원하러 가기
                  <span
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </Magnetic>
            </motion.div>
          </div>
        </Pop>
      </Container>
    </section>
  );
}
