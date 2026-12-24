import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { SiteIntro } from "@/widgets/site-intro";
import {
  Contact,
  Crew,
  FeaturedProjects,
  HeroV2,
  History,
  Manifesto,
  Partners,
  PhotoSpread,
  Stats,
  Strengths,
} from "@/widgets/home-v2";

export default function HomePage() {
  return (
    <>
      <SiteIntro />
      <Header />
      <main className="flex-1 overflow-x-clip">
        {/* 히어로는 sticky로 고정되고, 아래 섹션들이 위로 덮으며 올라온다. */}
        <HeroV2 />
        <div className="relative z-10 bg-bg">
          {/* 히어로와 본문이 만나는 경계를 부드럽게 풀어준다 */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-full h-[clamp(96px,14vw,240px)] bg-linear-to-t from-bg to-transparent"
          />
          <PhotoSpread />
          <Stats />
          <FeaturedProjects />
          <History />
          <Partners />
          <Manifesto />
          <Crew />
          <Strengths />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
