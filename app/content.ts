// 앱에 보이는 모든 글 — CONTENT.md(2026-12-17 확정본)를 그대로 옮긴 것
// 글을 고칠 때는 CONTENT.md와 이 파일을 함께 고친다.

export type SourceId = "S1" | "S3" | "K1";

export const sources: Record<SourceId, { name: string; url: string }> = {
  S1: {
    name: "서울특별시 「실내공기질 관리기준」",
    url: "https://news.seoul.go.kr/env/indoor-air",
  },
  S3: {
    name: "국민건강보험공단 건강iN",
    url: "https://www.nhis.or.kr/magazin/165/html/sub2.html",
  },
  K1: {
    name: "주식회사엔에스티 누리집",
    url: "https://www.knst.co.kr",
  },
};

// 한 페이지 안의 칸 순서 (메뉴와 "다음" 버튼이 이 순서를 따른다)
export const sections = [
  { id: "home", menu: "처음", menuShort: "처음", title: "새집증후군 알리미" },
  { id: "theory", menu: "이론·증상", menuShort: "증상", title: "새집증후군 이론과 증상" },
  { id: "nst", menu: "NST공법", menuShort: "공법", title: "NST공법" },
  { id: "quiz", menu: "OX 퀴즈", menuShort: "퀴즈", title: "OX 퀴즈" },
  { id: "contact", menu: "전화 문의", menuShort: "문의", title: "전화 문의" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

// ① 첫 화면
export const hero = {
  title: "새집증후군 알리미",
  tagline: "새집증후군이 무엇이고, 어떻게 줄일 수 있는지 쉽게 알아봐요.",
  cta: "알아보기",
};

// ② 이론
export const theory = {
  heading: "새집증후군이 뭐예요?",
  points: [
    {
      text: "새로 짓거나 고친 집에서는 벽지, 바닥재, 가구 같은 건축 자재에서 눈에 보이지 않는 물질이 공기 속으로 나와요.",
      source: "S3",
    },
    {
      text: "대표적인 물질은 포름알데히드와 휘발성 유기 화합물이에요.",
      source: "S3",
    },
    {
      text: "이런 물질 때문에 새집에서 냄새가 나거나 몸이 불편해지는 것을 흔히 새집증후군이라고 불러요.",
      source: "S3",
    },
    {
      text: "이 물질은 몇 년 동안 조금씩 계속 나올 수 있어요. 그래서 꾸준한 환기가 중요해요.",
      source: "S3",
    },
  ] satisfies { text: string; source: SourceId }[],
  terms: [
    { word: "포름알데히드", meaning: "접착제 같은 건축 자재에서 나오는 기체예요." },
    {
      word: "휘발성 유기 화합물",
      meaning: "공기 속으로 쉽게 날아가는 물질이에요. 톨루엔, 벤젠 같은 것이 있어요.",
    },
  ],
  standard: {
    heading: "나라에서 정한 기준이 있어요",
    intro:
      "새 아파트(신축 공동주택)에는 공기 속 물질을 이 정도 아래로 지키도록 권하는 기준(권고기준)이 있어요.",
    rows: [
      { name: "포름알데히드(폼알데하이드)", limit: "210㎍/㎥ 이하" },
      { name: "벤젠", limit: "30㎍/㎥ 이하" },
      { name: "톨루엔", limit: "1,000㎍/㎥ 이하" },
      { name: "에틸벤젠", limit: "360㎍/㎥ 이하" },
      { name: "자일렌", limit: "700㎍/㎥ 이하" },
      { name: "스티렌", limit: "300㎍/㎥ 이하" },
      { name: "라돈", limit: "148Bq/㎥ 이하" },
    ],
    unitNote: "㎍/㎥ 는 공기 1㎥ 안에 들어 있는 물질의 무게예요.",
    source: "S1" as SourceId,
  },
};

// ② 증상
export const symptoms = {
  heading: "이런 느낌이 들 수 있어요",
  list: ["냄새가 심하게 나요", "머리가 아파요 (두통)", "눈이 따가워요"],
  // 증상 카드를 누르면 캐릭터가 해 주는 말 (진단이 아니라 환기와 병원 진료를 권하는 안내)
  tapTips: [
    "냄새가 심하면 창문을 활짝 열어 환기해 봐!",
    "머리가 아프면 창문을 열고 바깥 공기를 마셔 봐. 심하거나 오래가면 병원에 가요!",
    "눈이 따가우면 환기를 해 봐. 심하거나 오래가면 병원 진료를 먼저 받아요!",
  ],
  source: "S3" as SourceId,
  tipsHeading: "집에서 할 수 있는 일",
  tips: [
    {
      title: "환기",
      text: "하루 3번, 10~30분씩 창문을 열어요. 앞뒤 창문을 모두 열어 바람이 통하게 해요.",
    },
    {
      title: "공기청정기",
      text: "공기청정기는 휘발성 유기 화합물을 없애지 못해요. 그래서 짧게라도 환기가 필요해요.",
    },
    {
      title: "베이크아웃",
      text: "문과 창문을 모두 닫고 난방으로 실내 온도를 35~40℃까지 올린 뒤, 창문을 열어 환기해요.",
    },
  ],
  tipsSource: "S3" as SourceId,
  bakeoutTerm: "집 안을 뜨겁게 데워 물질이 빨리 나오게 한 뒤 내보내는 방법이에요.",
  warning: {
    title: "꼭 알아 두세요",
    lines: [
      "증상이 심하거나 오래가면 병원 진료를 먼저 받으세요.",
      "이 앱은 정보를 알려 드릴 뿐, 진단을 하지 않아요.",
    ],
  },
};

// ③ NST공법 — 제품 페이지 3개(knst.co.kr/products/…)를 참고해 다시 씀. 과장 표현은 빼고, 수치는 시험 조건과 함께 적는다.
export type NstStep = {
  step: number;
  product: string;
  role: string; // 단계 이름 (사이트 표기)
  where: string;
  method: string; // 시공 방법
  how: string[]; // 어떻게 작동하나요 (쉬운 말)
  flow: string[]; // 작동 순서 (그림 요약)
  places: string[]; // 시공하는 곳
  test?: { text: string; condition: string };
  url: string;
};

export const nst = {
  checkedDate: "2026-12-17",
  heading: "NST공법이 뭐예요?",
  intro:
    "NST공법은 주식회사엔에스티가 직접 만든 제품 3가지로 실내 공기를 개선하는 시공 방법이에요. 1단계부터 3단계까지 차례로 시공해요.",
  steps: [
    {
      step: 1,
      product: "NST-S200",
      role: "차단",
      where: "가구·목재",
      method: "붓으로 2번 발라요",
      how: [
        "가구와 목재 표면에 바르면 속으로 스며들어 투명한 막이 생겨요.",
        "이 막이 물질이 나오는 작은 구멍(기공)을 막아, 물질이 퍼지는 것을 줄여요.",
      ],
      flow: ["스며들기", "퍼지기", "막 만들기", "구멍 막기"],
      places: ["싱크대·옷장·신발장 안쪽", "선반의 자른 면(모서리)", "가구 이음새 틈"],
      test: {
        text: "KCL(한국건설생활환경시험연구원) 소형 챔버 시험에서 NST-S200을 바른 시료의 포름알데히드가 94.8% 줄었어요.",
        condition: "집 전체가 아니라, 제품을 바른 시료로 7일 동안 한 시험 결과예요.",
      },
      url: "https://knst.co.kr/products/nst-s200/",
    },
    {
      step: 2,
      product: "NST-F100",
      role: "흡착·탈취",
      where: "붙박이장·신발장·서랍 같은 닫힌 공간",
      method: "30cm 떨어져서 고르게 뿌려요",
      how: [
        "키토산 성분이 그물처럼 공기 속 포름알데히드를 붙잡아요(흡착).",
        "붓이 닿기 어려운 서랍 안쪽, 옷장 깊은 곳을 도와요. 은은한 솔(숲)향이 나요.",
      ],
      flow: ["공기 속 물질", "표면에 붙기", "붙잡아 두기"],
      places: ["붙박이장·싱크대 안쪽", "서랍을 뺀 안쪽과 레일 주변", "선반 자른 면"],
      url: "https://knst.co.kr/products/nst-f100/",
    },
    {
      step: 3,
      product: "NST-S100",
      role: "흡착·분해",
      where: "벽·천장",
      method: "30cm 떨어져서 고르게 뿌려요",
      how: [
        "벽과 천장에 투명한 막을 만들어요. 어두울 때는 물질을 끌어당겨 붙잡아요(흡착).",
        "햇빛이나 실내 조명을 받으면 물질을 잘게 나눠 이산화탄소와 물로 바꿔요(분해). 이것을 광촉매라고 해요.",
      ],
      flow: ["끌어당기기", "빛 받기", "잘게 나누기", "이산화탄소·물"],
      places: ["천장 전체", "벽지 표면", "옷장·가구 겉면", "베란다·화장실"],
      test: {
        text: "한국세라믹기술원 시험에서 포름알데히드 25ppm이 2시간 뒤 빛이 있을 때 10ppm, 어두울 때 15ppm으로 줄었어요.",
        condition: "집 전체가 아니라, 작은 시험 용기 안에서 시료로 한 시험 결과예요.",
      },
      url: "https://knst.co.kr/products/nst-s100/",
    },
  ] satisfies NstStep[],
  stepsNote: "단계별 설명은 회사 설명이에요.",
  process: [
    "34평 아파트 기준 약 3~4시간 걸려요.",
    "시공 후 2~3일 동안 창문을 열어 자연환기를 하는 것을 권해요.",
    "제품은 따로 팔지 않고, NST 공식 지점의 시공으로만 받을 수 있어요.",
  ],
  // 대표 시험 결과 (1단계 S200) — 자동 검사가 조건 문구를 확인한다
  testResult: {
    text: "KCL 소형 챔버 시험에서 NST-S200을 바른 시료의 포름알데히드가 94.8% 줄었어요.",
    condition: "집 전체가 아니라, 제품을 바른 시료로 한 시험 결과예요.",
  },
  source: "K1" as SourceId,
  customerNotice:
    "이미 NST공법으로 시공하셨는데 냄새나 불편함이 계속되면, 전화(1588-7181)로 문의해 주세요.",
  moreLink: { text: "자세한 내용은 www.knst.co.kr에서 볼 수 있어요.", url: "https://www.knst.co.kr" },
};

// ④ OX 퀴즈
export type OX = "O" | "X";

export const quiz: { question: string; answer: OX; explanation: string; source: SourceId }[] = [
  {
    question: "새집 공기 속 물질은 이사하고 일주일만 지나면 모두 사라진다.",
    answer: "X",
    explanation: "몇 년 동안 조금씩 계속 나올 수 있어요. 그래서 꾸준히 환기해야 해요.",
    source: "S3",
  },
  {
    question: "환기할 때는 앞뒤 창문을 모두 열어 바람이 통하게 하는 것이 좋다.",
    answer: "O",
    explanation: "바람이 지나가야 공기가 잘 바뀌어요. 하루 3번, 10~30분씩 해요.",
    source: "S3",
  },
  {
    question: "공기청정기만 켜 두면 환기를 하지 않아도 된다.",
    answer: "X",
    explanation: "공기청정기는 휘발성 유기 화합물을 없애지 못해요. 짧게라도 환기가 필요해요.",
    source: "S3",
  },
  {
    question: "새 아파트에는 공기 속 물질을 일정량 아래로 지키도록 권하는 나라의 기준이 있다.",
    answer: "O",
    explanation: "맞아요. 포름알데히드는 210㎍/㎥ 이하로 권하고 있어요.",
    source: "S1",
  },
  {
    question: "베이크아웃은 창문을 활짝 연 채로 난방을 하는 방법이다.",
    answer: "X",
    explanation: "문과 창문을 닫고 난방으로 집을 데운 뒤, 창문을 열어 환기해요.",
    source: "S3",
  },
];

// ⑤ 전화 문의
export const contact = {
  phone: "1588-7181",
  tel: "tel:15887181",
  hours: "상담 시간 평일 9시~18시",
  button: "전화 문의",
};
