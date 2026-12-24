"use client";

import { Container, CountUp } from "./deck";
import { Title } from "./toss";

export default function Stats() {
  return (
    <section className="bg-bg pb-[clamp(104px,11vw,200px)]">
      <Container>
        <div className="mx-auto grid max-w-[1180px] gap-x-16 gap-y-14 lg:grid-cols-2">
          <Title lines={["실제 사람들이 쓰는", "서비스를 만듭니다"]} />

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
