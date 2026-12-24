"use client";

import Image from "next/image";
import Link from "next/link";
import { BandGlow, Container, CountUp, SOFT_BAND } from "./deck";
import { Eyebrow, Pop, Title } from "./toss";

// 지금 운영 중인 서비스들. 원본 이미지마다 여백이 달라서 아이콘 칸에 맞게 각각 잘라 쓴다.
const SERVICES = [
  { slug: "bitgoeul", name: "빛고을직업교육혁신지구", crop: "left-[-150%] top-[-8.79%] h-[195.31%] w-[400%]" },
  { slug: "expo", name: "EXPO", crop: "inset-0 size-full" },
  { slug: "gwangtalpe", name: "光탈페", crop: "inset-0 size-full object-contain p-[4%]" },
  { slug: "gwangsan", name: "시민화폐 광산", crop: "inset-[-5%] size-[110%]" },
  { slug: "aikon", name: "Aikon", crop: "inset-0 size-full" },
];

export default function Stats() {
  return (
    <section className={`relative isolate ${SOFT_BAND} py-[clamp(96px,11vw,200px)]`}>
      <BandGlow />
      <Container>
        <div className="mx-auto grid max-w-[1180px] gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <Eyebrow index={1}>Service</Eyebrow>
            <Title lines={["실제 사람들이 쓰는", "서비스를 만듭니다"]} />
            <ul className="mt-[clamp(28px,3vw,44px)] grid max-w-[484px] grid-cols-5 gap-2.5 lg:gap-4">
              {SERVICES.map((s, i) => (
                <li key={s.slug}>
                  <Pop delay={0.2 + i * 0.1}>
                    <Link
                      href={`/projects/${s.slug}`}
                      className="relative block aspect-square overflow-hidden rounded-[24%] bg-white outline-none transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Image
                        src={`/deck/logo-${s.slug}.png`}
                        alt={s.name}
                        width={400}
                        height={400}
                        className={`absolute max-w-none ${s.crop}`}
                      />
                      <span aria-hidden className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-fg/10" />
                    </Link>
                  </Pop>
                </li>
              ))}
            </ul>
          </div>

          {/* 가장 중요한 숫자 하나만 크게 두고 나머지는 아래에 받친다 */}
          <dl className="grid grid-cols-2 gap-x-8 gap-y-[clamp(40px,4vw,64px)] lg:pt-6">
            <div className="col-span-2 flex flex-col-reverse">
              <dt className="mt-4 text-[17px] font-medium leading-relaxed text-muted">
                <strong className="font-bold text-fg">서비스를 쓴 사람</strong>
                <br />
                빛고을, EXPO, 광탈페, 시민화폐를 모두 더한 수입니다
              </dt>
              <dd className="text-[clamp(56px,6vw,88px)] font-bold leading-none tracking-[-0.05em]">
                <CountUp to={50000} />+
              </dd>
            </div>
            <div className="flex flex-col-reverse justify-end">
              <dt className="mt-3 text-[15px] font-medium leading-relaxed text-muted">
                기관이 외부에 맡겼다면
                <br />
                들었을 비용
              </dt>
              <dd className="whitespace-nowrap text-[clamp(24px,2.4vw,34px)] font-bold leading-none tracking-[-0.04em]">
                <CountUp to={1000} />만 원+
              </dd>
            </div>
            <div className="flex flex-col-reverse justify-end">
              <dt className="mt-3 text-[15px] font-medium leading-relaxed text-muted">
                지금도 운영 중인
                <br />
                프로젝트
              </dt>
              <dd className="text-[clamp(24px,2.4vw,34px)] font-bold leading-none tracking-[-0.04em]">
                <CountUp to={5} />개
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
