// 기수·분야별 팀원 명단. 홈의 팀원 소개 섹션이 이 목록을 그대로 그린다.
// 새 기수가 들어오면 ROSTER에 [이름, GitHub 아이디]를 추가하면 된다(분야·기수 순서는 아래 MAJORS, GENERATIONS를 따른다).

export type Major = "frontend" | "backend" | "devops" | "design" | "ai" | "security";

export type Member = {
  name: string;
  /** 기수 (6 = 6기) */
  gen: number;
  major: Major;
  /** GitHub 아이디. 프로필 사진과 프로필 링크에 쓴다. */
  github: string;
};

export const MAJORS: { key: Major; name: string; description: string }[] = [
  { key: "frontend", name: "Frontend", description: "사용자가 만나는 화면을 만듭니다" },
  { key: "backend", name: "Backend", description: "서비스를 받치는 서버와 데이터를 설계합니다" },
  { key: "devops", name: "DevOps", description: "멈추지 않게 배포하고 운영합니다" },
  { key: "design", name: "Design", description: "경험과 인터페이스를 디자인합니다" },
  { key: "ai", name: "AI", description: "제품에 AI를 더합니다" },
  { key: "security", name: "Security", description: "서비스를 안전하게 지킵니다" },
];

// [이름, GitHub 아이디]
type Entry = [name: string, github: string];

const ROSTER: Record<number, Partial<Record<Major, Entry[]>>> = {
  6: {
    frontend: [
      ["송현우", "googoo81"],
      ["이운린", "likegitman"],
      ["이태랑", "TaerangLee"],
      ["정윤서", "uuuunseo"],
      ["채종인", "Chaejongin12"],
      ["송현서", "diejdkll"],
    ],
    backend: [
      ["박주홍", "JuuuuHong"],
      ["김태오", "KimTaeO"],
      ["노현주", "ani2689"],
    ],
    devops: [["김설희", "shk0625"]],
    design: [["강민수", "GangMinSu"]],
  },
  7: {
    frontend: [
      ["문혜성", "answad"],
      ["이명훈", "audgns10"],
      ["정태관", "Ethen1264"],
      ["김태윤", "happytaeyoon"],
    ],
    backend: [["엄지성", "Umjiseung"]],
    // 실명을 몰라 GitHub 이름으로 표시한다.
    devops: [["YunLee", "YunLee9881"]],
  },
  8: {
    frontend: [
      ["배경진", "bae080311"],
      ["송재욱", "zaewc"],
    ],
    backend: [
      ["김승찬", "s-chan-o"],
      ["조수민", "suuuuuuminnnnnn"],
    ],
    devops: [
      ["김지훈", "kimjihoon3106"],
      ["정재원", "pushovxr"],
    ],
    ai: [["배용빈", "byb-8"]],
  },
  9: {
    frontend: [
      ["문강현", "g-hyxn"],
      ["한국", "koreahghg"],
    ],
    backend: [
      ["박하민", "cfcromn"],
      ["정종윤", "jyx-07"],
    ],
    devops: [["박채은", "chaeeun-09"]],
  },
  10: {
    frontend: [["김민욱", "wook10"]],
    backend: [
      ["강민우", "minwoo-3"],
      ["김성찬", "kimseongchan0914"],
      ["김준수", "Fresh-Banana"],
    ],
    devops: [["최형지", "hyeongji-choi"]],
    ai: [["임서하", "Ims2oha"]],
    security: [["이찬진", "coldlose"]],
  },
};

export const githubUrl = (id: string) => `https://github.com/${id}`;
/** GitHub 프로필 사진. next.config.mjs의 images.remotePatterns에 이 주소 형태가 등록되어 있어야 한다. */
export const githubAvatar = (id: string) => `https://github.com/${id}.png?size=96`;

export const GENERATIONS = Object.keys(ROSTER)
  .map(Number)
  .sort((a, b) => a - b);

export const MEMBERS: Member[] = GENERATIONS.flatMap((gen) =>
  MAJORS.flatMap(({ key }) => (ROSTER[gen][key] ?? []).map(([name, github]) => ({ name, gen, major: key, github }))),
);
