"use client";

import { Container } from "@/widgets/home-v2/deck";
import { CARD_RADIUS, Eyebrow, Pop, Title } from "@/widgets/home-v2/toss";
import {
  TRACKS,
  type Track,
  FrontendIcon,
  BackendIcon,
  DevopsIcon,
  AiIcon,
  DesignIcon,
} from "@/entities/track";

const TRACK_ART: Partial<Record<string, typeof FrontendIcon>> = {
  frontend: FrontendIcon,
  backend: BackendIcon,
  devops: DevopsIcon,
  ai: AiIcon,
  design: DesignIcon,
};

function TrackCard({ track, delay }: { track: Track; delay: number }) {
  const Icon = TRACK_ART[track.key];

  return (
    <Pop delay={delay} className="h-full">
      <div
        className={`group relative flex h-full min-h-[clamp(240px,20vw,380px)] flex-col overflow-hidden bg-surface p-[clamp(24px,2.4vw,44px)] transition-transform duration-500 ease-out hover:-translate-y-1.5 ${CARD_RADIUS}`}
      >
        {Icon && (
          <Icon className="pointer-events-none absolute -bottom-4 -right-8 h-1/2 w-1/2 text-fg opacity-[0.07] transition-transform duration-500 group-hover:-translate-x-3 group-hover:-translate-y-3 group-hover:scale-110" />
        )}
        <p className="relative text-[clamp(14px,1.1vw,19px)] font-bold tracking-[-0.01em] text-accent">
          {track.enName}
        </p>
        <div className="relative mt-[clamp(28px,3.2vw,56px)]">
          <h3 className="text-[clamp(24px,2.4vw,44px)] font-bold tracking-[-0.03em]">
            {track.name}
          </h3>
          <p className="mt-3 text-[clamp(14px,1.1vw,19px)] leading-relaxed text-muted">
            {track.description}
          </p>
        </div>
      </div>
    </Pop>
  );
}

export default function Tracks() {
  return (
    <section id="tracks" className="scroll-mt-16 py-[clamp(72px,9vw,160px)]">
      <Container>
        <Eyebrow center>모집 포지션</Eyebrow>
        <Title center lines={["스타트업과 함께할", { text: "11기 팀원을 찾습니다", gradient: true }]} />

        <div className="mt-[clamp(40px,5vw,90px)] grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[1vw]">
          {TRACKS.map((track, i) => (
            <TrackCard key={track.key} track={track} delay={(i % 3) * 0.08} />
          ))}
        </div>
      </Container>
    </section>
  );
}
