// 홈페이지 콘텐츠: 연혁, 특허·상표, 구성원, 브랜드, 보도·소식, 사무실.
// 여기 한국어 문구의 영어는 src/content/en.ts 사전에 있습니다(한국어를 고치면 사전의 열쇠도 같이 고칩니다).

/* ──────────────────────────── 연혁 ──────────────────────────── */

/**
 * 연혁이 놓이는 뿌리(갈래). 연혁 장면 땅속에서 색이 다른 선 하나씩이 되어, 위로 올라오며 하나로 모입니다.
 * 왼쪽부터 조슈아트리웍스(회사 전체의 일), K-GANADA™, 젠틀복스, 타사 제품(독점 영업권 등) 순서입니다.
 */
export type HistoryLane = "company" | "kganada" | "gentlevox" | "partner";
export type HistoryLaneInfo = {
  id: HistoryLane;
  /** 연혁 글에서 연·월 뒤에 붙는 갈래 이름 */
  label: string;
  /** 넓은 화면에서 연혁 카드를 선의 어느 쪽에 띄울지 */
  side: "left" | "right";
};
export const HISTORY_LANES: HistoryLaneInfo[] = [
  { id: "company", label: "조슈아트리웍스", side: "left" },
  { id: "kganada", label: "K-GANADA™", side: "left" },
  { id: "gentlevox", label: "젠틀복스", side: "right" },
  { id: "partner", label: "타사 제품 독점영업권", side: "right" },
];

/**
 * 연혁. date 는 순서를 정하는 데만 쓰고, 화면에는 연·월만 보여 줍니다.
 * note: 내용 바로 뒤에 작게 붙는 글, sub: 내용 아랫줄에 이어지는 글
 */
export type HistoryItem = { date: string; text: string; note?: string; sub?: string; lane: HistoryLane };
export const HISTORY: HistoryItem[] = [
  { date: "2025.12.15", text: "조슈아트리웍스 창업, 연구소 설립", lane: "company" },
  { date: "2026.01.07", text: "캐릭터 굿즈 특허 아이디어 발의", lane: "gentlevox" },
  { date: "2026.01.07", text: "아티스트 굿즈 특허출원", lane: "kganada" },
  {
    date: "2026.03.17",
    text: "미국법인설립",
    note: "(캘리포니아 얼바인)",
    lane: "company",
  },
  { date: "2026.03.17", text: "젠틀복스 개발 착수", lane: "gentlevox" },
  { date: "2026.06.08", text: "미국 상표권 출원", lane: "kganada" },
  {
    date: "2026.07.20",
    text: "삼익제약 요리엔 정수기",
    sub: "미국 독점영업권계약 체결",
    lane: "partner",
  },
  { date: "2026.08.06", text: "캐릭터 굿즈 특허 출원", lane: "gentlevox" },
  { date: "2026.08.26", text: "아티스트 굿즈 특허 등록", lane: "kganada" },
  {
    date: "2026.09.23",
    text: "뷰티 디바이스",
    note: "(제우스 III, 제오니스)",
    sub: "미국 및 중동 독점계약 체결",
    lane: "partner",
  },
  { date: "2026.10.06", text: "벤처확인기업 등록", lane: "company" },
  { date: "2026.10.21", text: "삼익제약 요리엔 정수기", sub: "초도 물량 미국 선적", lane: "partner" },
];

/** 연혁 장면 맨 위(가지 끝)에 보여 줄 비전. branches 는 가지 이름표입니다(순서는 장면의 BRANCH_LABELS 와 같음, K-Food 는 아직 없음) */
export const VISION = {
  /** 비전 위에 작게 붙는 설명 */
  lead: "검증된 한국 브랜드의 독점영업권 및 자사 IP를 결합한",
  title: "미국향 커머스 플랫폼",
  branches: ["K-Beauty", "K-Charm", "K-Play", "K-Apparel", "K-Living"] as BusinessCategory[],
};

/** 연혁: 가지 이름표에 마우스를 올리면(휴대폰은 누르면) 뜨는 말풍선 (진행 중인 프로젝트 소개) */
export type VisionDetail = {
  title: string;
  body: string;
  /**
   * 사진이 없으면 카테고리 아이콘을 대신 보여 줍니다.
   * fit: "contain" 은 흰 바탕 제품 사진처럼 잘리면 안 되는 사진(흰 칸에 통째로 넣습니다)
   */
  image?: { src: string; alt: string; width: number; height: number; fit?: "cover" | "contain" };
};

/** 내용이 없는 카테고리는 이름표에 "(준비중)"으로 표시합니다 */
export const VISION_DETAILS: Partial<Record<BusinessCategory, VisionDetail>> = {
  "K-Play": {
    title: "젠틀복스 Gentle Vox",
    body: "가족이 앱에 남긴 목소리를 큐브 스피커로 들려주는 스마트 오디오 토이입니다.",
  },
  "K-Living": {
    title: "삼익제약 요리엔 정수기",
    body: "조슈아트리웍스와 삼익제약은 미국 독점영업권계약을 체결하여 미국 시장에 진출합니다.",
    image: {
      src: "/images/news/yorien-pitcher-kitchen.webp",
      alt: "주방 조리대 위에 놓인 나무 손잡이 YORIEN 정수 피처",
      width: 1440,
      height: 960,
    },
  },
  "K-Beauty": {
    title: "제오니스 · 제우스 III",
    body: "뷰티 디바이스 제오니스와 제우스 III의 미국 및 중동 독점계약을 체결했습니다.",
    // 흰 바탕에 두 제품이 나란히 있는 정사각 사진이라 잘리지 않게 통째로 보여 줍니다.
    image: {
      src: "/images/business/beauty-devices.webp",
      alt: "뷰티 디바이스 제오니스(왼쪽)와 제우스 III(오른쪽)",
      width: 800,
      height: 800,
      fit: "contain",
    },
  },
};

/* ──────────────────────────── 날짜 정렬 ──────────────────────────── */

/**
 * 날짜 문구를 정렬용 숫자(YYYYMMDD)로 바꿉니다.
 * "2026.10.14" 형식과 "2026 3Q" 같은 분기 표기를 읽고(분기는 그 분기의 첫날), 읽을 수 없는 값은 null 입니다.
 */
export function dateKey(date: string): number | null {
  const day = date.match(/^(\d{4})\.(\d{1,2})\.(\d{1,2})$/);
  if (day) return Number(day[1]) * 10000 + Number(day[2]) * 100 + Number(day[3]);
  const quarter = date.match(/^(\d{4})\s*([1-4])Q$/i);
  if (quarter) return Number(quarter[1]) * 10000 + ((Number(quarter[2]) - 1) * 3 + 1) * 100 + 1;
  return null;
}

/**
 * 최신 날짜가 먼저 오도록 정렬합니다. 날짜를 읽을 수 없는 항목은 맨 뒤로 보냅니다.
 * 맨 뒤로 간 항목끼리, 같은 날짜끼리는 원래 적힌 순서를 지킵니다.
 */
function sortByDateDesc<T extends { date: string }>(items: T[]): T[] {
  return items
    .map((item, order) => ({ item, order, key: dateKey(item.date) }))
    .sort((a, b) => {
      if (a.key === null && b.key === null) return a.order - b.order;
      if (a.key === null) return 1;
      if (b.key === null) return -1;
      return b.key - a.key || a.order - b.order;
    })
    .map(({ item }) => item);
}

/* ──────────────────────────── 특허·상표권 ──────────────────────────── */

export type IpStatus = "registered" | "filed" | "planned" | "certified";
export type IpItem = {
  status: IpStatus;
  title: string;
  date: string;
  /** A4 문서 이미지 자리 표시 문구 (이미지가 오면 image에 경로를 넣습니다) */
  document: string;
  /**
   * 화면용 저해상도 이미지(글씨가 겨우 보일 정도). 원본은 공개 폴더 밖
   * assets/originals/certificates/ 에 따로 보관합니다.
   */
  image?: string;
  note?: string[];
};

/** 작성 순서는 상관없습니다. 화면에는 아래 IP_ITEMS(날짜순)를 씁니다. */
const IP_ITEMS_RAW: IpItem[] = [
  {
    status: "registered",
    title: "아티스트 굿즈",
    date: "2026.08.26",
    document: "한국 특허증 이미지 자리",
    image: "/images/certificates/patent-10-3012294.webp",
    note: [""],
  },
  {
    status: "filed",
    title: "캐릭터 굿즈",
    date: "2026.08.06",
    document: "한국 특허 출원서 이미지 자리",
    image: "/images/certificates/character-goods-patent-application.webp",
  },
  {
    status: "filed",
    title: "K-GANADA™ 4건",
    date: "2026.06.08",
    document: "USPTO 상표 출원 접수증 이미지 자리",
    image: "/images/certificates/uspto-k-ganada-filing-receipt.webp",
    note: [""],
  },
  {
    status: "certified",
    title: "기업부설연구소",
    // 인정서 발급일 (신청일 2026.11.19)
    date: "2026.11.26",
    document: "기업부설연구소 인정서 이미지 자리",
    image: "/images/certificates/research-institute-recognition.webp",
  },
  {
    status: "certified",
    title: "벤처기업협회",
    date: "2026.10.06",
    document: "벤처기업협회 회원증 이미지 자리",
    image: "/images/certificates/venture-association-membership.webp",
  },
];

/** 최신 날짜 → 과거 날짜 순서로 정렬합니다(예정 항목도 날짜대로). 날짜가 없는 항목만 맨 뒤로 보냅니다. */
export const IP_ITEMS: IpItem[] = sortByDateDesc(IP_ITEMS_RAW);

/* ──────────────────────────── 구성원 ──────────────────────────── */

/** People 줄 배경의 선 그림 주제 (src/app/(site)/people/person-doodles.tsx) */
export type DoodleTheme = "export" | "creative" | "global" | "product" | "research" | "patent" | "tech";

export type Person = {
  name: string;
  role: string;
  /** 한국어 화면에서 이름 옆에 영문 직책(role) 대신 보이는 한글 직함(예: 부사장). 영어 화면에서는 role 이 보입니다 */
  titleKo?: string;
  /**
   * 인물 사진. 사진이 아직 없으면 비워 두세요. 그 자리에 실루엣이 보입니다.
   * 배경을 오려 낸 투명 사진(누끼)이면 cutout 에 크기를 함께 적습니다.
   */
  photo?: string;
  /**
   * photo 가 배경을 오려 낸 고해상도 투명 이미지일 때 그 원본 크기(px).
   * 네모 칸 없이 줄 높이에 가깝게 크게, 줄 바닥에 붙여 보여 줍니다.
   * 머리 위에서 바로 자르고 아래쪽(허리선)은 사진 끝까지 두면 자연스럽습니다.
   */
  cutout?: { width: number; height: number };
  /** 줄 배경색. 비워 두면 기본 색(검정·회색·민트)을 번갈아 씁니다 */
  background?: string;
  /** 인물 뒤에 그리는 선 그림 주제 (역할에 맞춘 작은 아이콘들) */
  doodle?: DoodleTheme;
  alt: string;
  /** 주요 경력. 위에서부터 최근 순. 괄호로 시작하는 줄(예: "(호주 등 …)")은 위 줄의 덧붙임으로 두 단계 작게 보입니다 */
  career: string[];
  /**
   * 사진 반대편에 크게 보이는 인물별 헤드라인. 한국어는 태블릿·PC(768px 이상)에서 줄바꿈(\n) 자리에서만 줄을 바꾸고,
   * 한 줄이 칸보다 길면 줄을 더 나누는 대신 글자를 필요한 만큼만 작게 보여 줍니다. 휴대폰과 영어는 칸에 맞춰 줄을 바꿉니다.
   */
  quote: string;
};

/** People 페이지 구성원. 홈페이지 화면에 보이는 순서 그대로, 위에서부터 한 사람씩 한 줄로 보입니다. */
export const PEOPLE: Person[] = [
  {
    name: "이우용",
    role: "대표이사",
    photo: "/images/people/lee-wooyong-cutout.webp",
    cutout: { width: 775, height: 1200 },
    background: "#00441E",
    doodle: "export",
    alt: "이우용 대표이사",
    career: ["덕우전자 미국법인장", "LG전자 해외영업", "미국공인회계사"],
    quote: "한국의 좋은 제품과\n미국의 일상을 잇습니다.",
  },
  {
    name: "박재모",
    role: "Co-founder & Creative Director",
    titleKo: "부사장",
    photo: "/images/people/park-jaemo-cutout.webp",
    cutout: { width: 1063, height: 1200 },
    background: "#6300A9",
    doodle: "creative",
    alt: "박재모 Co-founder & Creative Director",
    career: ["상암 커뮤니케이션즈 CD", "타이타늄22 CD"],
    quote: "고객이 사는 건 물건이 아니라,\n그 물건이 바꿀 일상입니다.",
  },
  {
    name: "김종효",
    role: "COO / 전무",
    photo: "/images/people/kim-jonghyo-cutout.webp",
    cutout: { width: 650, height: 1200 },
    background: "#A94400",
    doodle: "global",
    alt: "김종효 COO",
    career: ["LG전자 해외영업 30년", "(호주 등 5개국 17년 해외 주재)"],
    quote: "시장과 실행 사이,\n빈틈을 남기지 않습니다.",
  },
  {
    name: "김진욱",
    role: "상품개발",
    photo: "/images/people/kim-jinwook-cutout.webp",
    cutout: { width: 745, height: 1200 },
    background: "#F7F8F9",
    doodle: "product",
    alt: "김진욱 상품개발",
    career: ["플랫코퍼레이션", "크리에이티브그룹폼"],
    quote: "좋은 제품은 결국\n디테일에서 차이가 납니다.",
  },
  {
    name: "윤정원",
    role: "책임연구원",
    photo: "/images/people/yoon-jeongwon-cutout.webp",
    cutout: { width: 801, height: 1200 },
    background: "#001D3D",
    doodle: "research",
    alt: "윤정원 책임연구원",
    career: ["브라이트랩", "유즈브레인넷"],
    quote: "기술의 가능성을 설계하고,\n현실로 구현합니다.",
  },
  {
    name: "길용준",
    role: "CIPO",
    photo: "/images/people/gil-yongjun-cutout.webp",
    cutout: { width: 726, height: 1200 },
    background: "#00441E",
    doodle: "patent",
    alt: "길용준 CIPO",
    career: ["AMD", "LG전자", "삼성에버랜드"],
    quote: "아이디어를 권리로 지켜,\n자산으로 완성합니다.",
  },
  {
    name: "이주황",
    role: "CTO",
    photo: "/images/people/lee-juhwang-cutout.webp",
    cutout: { width: 724, height: 1200 },
    background: "#F7F8F9",
    doodle: "tech",
    alt: "이주황 CTO",
    career: ["현대자동차 R&D", "서울대학교 기계항공공학부 졸업"],
    quote: "기술은 앞에 서지 않아도\n경험을 바꿀 수 있습니다.",
  },
];

/* ──────────────────────────── 비즈니스 카테고리 ──────────────────────────── */

/** Business 페이지 위쪽 카테고리 카드 순서. 카드를 누르면 그 카테고리의 자사 IP·타사 제품이 아래에 보입니다 */
/* ──────────────────────────── K-Content: K-GANADA 유튜브 채널 ──────────────────────────── */

/**
 * Business > K-Content 칸에 보이는 K-GANADA 유튜브 채널.
 * 구독자 수·영상 수는 자동으로 바뀌지 않습니다(2026.12 기준). 늘면 여기 숫자를 고쳐 주세요.
 * 영상·쇼츠는 영상 주소의 v= 뒤 값(또는 /shorts/ 뒤 값)을 id 에 넣으면 됩니다. 쇼츠는 앞에서부터 6개(3개씩 2줄)까지 보입니다.
 */
export const K_GANADA_CHANNEL = {
  name: "K-GANADA",
  handle: "@KGanada",
  url: "https://www.youtube.com/@KGanada",
  subscribers: 111,
  videos: 27,
  description: "Korean words, culture & everyday life they don't teach you in textbooks.",
  /** 프로필 사진(원형으로 잘라 보여 줍니다). 원본은 assets/originals/business/ */
  avatar: { src: "/images/business/k-ganada-youtube-avatar.webp", width: 160, height: 160 },
  /** 대표 영상 */
  featured: { id: "DKVc0edyAjo", title: "Go to work! again today", date: "2026.08.10" },
  /** 쇼츠 (최신순) */
  shorts: [
    { id: "FUbi-6IiJec", title: "Quick Meetings Be Like: 💀 | \"Fifteen minutes, tops.\"" },
    { id: "cl7TadbGl2I", title: "Office Thermostat Wars Be Like: 💀 | someone is dying." },
    { id: "bQ0sErDKtHs", title: "Weekend Work Calls Be Like: 💀 | \"Just one quick thing.\"" },
    { id: "8mOBjhcrCFk", title: "Leaving Your Stuff At The Office Be Like: 💀 | \"I'll bring it right back\" (they never do)" },
    { id: "uUG55wJrwC4", title: "Trying To Find A Meeting Room Be Like: 💀 | Every room is \"in use.\" Nobody is meeting" },
    { id: "iMiLwNWtXoc", title: "Credit-Stealing Managers Be Like: 💀 | \"Thanks!\"" },
  ],
};

export const BUSINESS_CATEGORIES = ["K-Play", "K-Living", "K-Beauty", "K-Apparel", "K-Charm", "K-Food", "K-Content"] as const;
export type BusinessCategory = (typeof BUSINESS_CATEGORIES)[number];

/* ──────────────────────────── 독점 판권 브랜드 ──────────────────────────── */

export type Brand = {
  name: string;
  /** Business 카테고리(K-Living 등) */
  kCategory: BusinessCategory;
  category: string;
  /** 강점을 한 줄로 말하는 카피 (시안). 비워 두면 보이지 않습니다 */
  tagline?: string;
  /** 소개 문장. 비워 두면 보이지 않습니다 */
  description?: string;
  /** 일정 등 상태 표시 */
  status?: string;
  /**
   * 브랜드 줄 배경 사진. 카피 상자가 놓이는 쪽(첫 줄은 왼쪽)이 비어 있는 사진을 씁니다.
   * width·height: 사진 크기(px)
   * focus: 화면 가운데에 둘 제품 위치(사진 가로·세로 대비 0~1). 화면 비율이 어떻든 이 점이 가운데에 오고,
   *        사진 끝이 드러나야 할 만큼 치우치면 끝에 맞춰 멈춥니다(빈 곳이 생기지 않게).
   */
  background?: { src: string; alt: string; width: number; height: number; focus: { x: number; y: number } };
};

export const BRANDS: Brand[] = [
  {
    name: "YORIEN",
    kCategory: "K-Living",
    category: "삼익제약 정수기",
    tagline: "매일 마시는 물, 제약사가 만듭니다",
    description: "삼익제약의 정수기 YORIEN을 미국 가정의 주방에 소개합니다.",
    status: "2026년 12월 미국 출시 예정",
    // 제품이 가운데 오른쪽에 있고 왼쪽 빈 벽에 카피 상자를 둡니다(로고 글자는 제 방향으로 고쳤습니다).
    background: {
      src: "/images/business/yorien-pitcher.jpg",
      alt: "나무 손잡이가 달린 YORIEN 정수 피처와 물이 담긴 유리잔",
      width: 2400,
      height: 1534,
      // 정수 피처 몸통 가운데
      focus: { x: 0.6, y: 0.58 },
    },
  },
  // K-Beauty: 에이글로벌(일본) 뷰티 디바이스. 일정(status)은 정해지면 채웁니다.
  {
    name: "ZEUS III",
    kCategory: "K-Beauty",
    category: "에이글로벌 뷰티 디바이스",
    tagline: "일본 프리미엄 홈에스테틱의 정점",
    description: "24K 금도금 소자 13개와 6가지 모드로 얼굴부터 바디까지 하루 5분 케어합니다.",
    // 기기가 오른쪽 대리석 받침 위에 있고, 왼쪽 금색 구 쪽에 카피 상자를 둡니다.
    background: {
      src: "/images/business/zeus-3-stage.webp",
      alt: "검은 대리석 받침 위에 세워 둔 검정·금색 제우스 III 뷰티 디바이스",
      width: 1819,
      height: 865,
      // 넓은 화면 기준점(0.7)과 같은 가로 위치 → 사진을 키우지 않고 기기가 제자리(오른쪽)에 보입니다
      focus: { x: 0.7, y: 0.5 },
    },
  },
  {
    name: "ZEONIS",
    kCategory: "K-Beauty",
    category: "에이글로벌 뷰티 디바이스",
    tagline: "제우스 III의 프리미엄 케어를, 매일 10분",
    description: "5가지 기능을 동시에 출력하는 128g 무선 디바이스로 일본 A.GLOBAL의 홈에스테틱을 일상에서 만나보세요.",
    // 모델이 왼쪽에 있고, 오른쪽 빈 벽에 카피 상자를 둡니다(두 번째 줄이라 상자가 오른쪽).
    background: {
      src: "/images/business/zeonis-model.webp",
      alt: "제오니스 뷰티 디바이스를 턱선에 대고 있는 검은 원피스 차림의 모델",
      width: 2400,
      height: 1016,
      // 머리 위 여백이 짧아 사진 맨 위를 기준(y: 0)으로 고정하고, 화면 비율에 따라 아래쪽만 잘립니다.
      // 가로는 넓은 화면 기준점(0.3)과 같은 위치 → 모델 얼굴(약 0.33)이 제자리에 보입니다
      focus: { x: 0.3, y: 0 },
    },
  },
];

/* ──────────────────────────── 보도·소식 ──────────────────────────── */

export type NewsKind = "보도" | "소식";
export type NewsItem = {
  /** 글 번호: 주소가 /media/번호 가 됩니다. 새 글은 가장 큰 번호 + 1 을 씁니다(바꾸지 않습니다) */
  id: number;
  /** 본문 마크다운 파일 이름(src/content/news/<slug>.md). 예전 주소(/media/slug)는 번호 주소로 넘겨 줍니다 */
  slug: string;
  date: string;
  kind: NewsKind;
  title: string;
  source: string;
  /** 본문 단락 */
  body: string[];
  /**
   * 대표 이미지 (없으면 사진 없이 글만 보여 줍니다).
   * fit: "contain" 은 로고처럼 잘리면 안 되는 이미지, focus: "right" 는 칸이 좁을 때 오른쪽을 남기고 왼쪽부터 자릅니다.
   */
  cover?: {
    src: string;
    alt: string;
    /** 사진 원래 크기(px). 글 보기에서 사진을 이 크기 기준으로(늘리지 않고) 보여 줍니다 */
    width: number;
    height: number;
    fit?: "cover" | "contain";
    focus?: "center" | "right";
    /** 글 보기에서 사진을 글 폭 가운데에 둡니다(기본은 왼쪽 정렬). 글 폭보다 작은 로고 등에 씁니다 */
    align?: "center";
    /** 사진 왼쪽 가운데에 얹는 흰색 로고(가로형 SVG) */
    logo?: { src: string; alt: string; width: number; height: number };
    /**
     * 글 보기에서 대표 사진 양옆에 기울여 겹쳐 놓는 사진 2장 [왼쪽, 오른쪽].
     * 왼쪽은 왼쪽으로 20도, 오른쪽은 오른쪽으로 30도 기울고, 대표 사진보다 조금 작게 뒤에 놓입니다(목록 카드에는 대표 사진만).
     */
    sides?: [{ src: string; alt: string }, { src: string; alt: string }];
  };
  /** 원문 링크 (보도) */
  href?: string;
};

/** 작성 순서는 상관없습니다. 화면에는 아래 NEWS(날짜순)를 씁니다. */
const NEWS_ITEMS: NewsItem[] = [
  {
    // 한국무역협회 회원증 발급일(2026.12.17). 영어 본문은 en.ts 의 NEWS_BODY_EN[9] 에 있습니다. 회원증 원본은 assets/originals/certificates/
    id: 9,
    slug: "kita-membership",
    date: "2026.12.17",
    kind: "소식",
    title: "조슈아트리웍스, 한국무역협회 회원사 등록",
    source: "JSTWorks",
    cover: {
      src: "/images/certificates/kita-membership.webp",
      width: 283,
      height: 401,
      alt: "한국무역협회 회원증",
      fit: "contain",
      align: "center",
    },
    body: [
      "조슈아트리웍스가 2026년 12월 17일 한국무역협회(KITA)로부터 무역업고유번호를 받고 회원사로 등록되었습니다.",
      "지난달 기업부설연구소를 세운 데 이어, 이제 직접 개발한 제품을 우리 이름으로 해외에 수출할 수 있게 되었습니다.",
    ],
  },
  {
    // 기업부설연구소 인정서 발급일(2026.11.26). 사진은 About 페이지 "기업부설연구소" 카드와 같은 인정서입니다.
    // 영어 본문은 en.ts 의 NEWS_BODY_EN[8] 에 있습니다.
    id: 8,
    slug: "research-institute-opened",
    date: "2026.11.26",
    kind: "소식",
    title: "조슈아트리웍스, 기업부설연구소 설립",
    source: "JSTWorks",
    // 가운데 인정서, 양옆에 연구소 사진(연구소 명판·3D 프린터). 사진 원본은 assets/originals/news/
    cover: {
      src: "/images/certificates/research-institute-recognition.webp",
      width: 283,
      height: 400,
      alt: "기업부설연구소 인정서",
      fit: "contain",
      sides: [
        { src: "/images/news/research-lab-nameplate-close.webp", alt: "조슈아트리웍스 기업부설연구소 명판" },
        { src: "/images/news/research-lab-3d-printer.webp", alt: "연구소의 3D 프린터" },
      ],
    },
    body: [
      "조슈아트리웍스가 2026년 11월 26일 한국산업기술진흥협회로부터 기업부설연구소 인정을 받았습니다.",
      "그동안 한국의 좋은 상품을 미국 시장에 소개해 왔다면, 이제는 우리가 직접 기획하고 개발한 제품으로 해외 시장에 나섭니다.",
      "연구소는 K-컬처 IP와 기술을 결합한 자체 제품 개발을 맡습니다. 한국의 이야기를 제품에 담아 세계로 내보내겠습니다.",
    ],
  },
  {
    // 연혁 2026.03.17 "미국법인설립 (캘리포니아 얼바인)"과 같은 날짜입니다.
    id: 7,
    slug: "us-corporation-founded",
    date: "2026.03.17",
    kind: "소식",
    title: "미국 법인 설립",
    source: "JSTWorks",
    // H&H USA 로고(흰 바탕 검정 로고, 파일 504×640). 글 보기에서는 가로 129px 로 작게, 가운데에 보여 줍니다.
    // 목록 카드에서는 잘리지 않게 통째로 보여 줍니다. 원본은 assets/originals/news/ 에 있습니다
    cover: {
      src: "/images/news/hh-usa-logo.webp",
      width: 129,
      height: 164,
      alt: "H&H USA 로고",
      fit: "contain",
      align: "center",
    },
    // 본문은 src/content/news/us-corporation-founded.md 에 있습니다(이 단락은 파일이 없을 때만 보입니다).
    body: ["조슈아트리웍스가 미국 캘리포니아주 얼바인(Irvine)에 미국 현지 법인 H&H USA LLC를 설립했습니다."],
  },
  {
    id: 4,
    slug: "fandom-goods-patent-sentv",
    date: "2026.10.12",
    kind: "보도",
    title: "“피규어가 이름 불러줘요”…조슈아트리웍스, 팬덤 굿즈 특허",
    source: "서울경제TV",
    href: "https://www.sentv.co.kr/article/view/sentv202610120184",
    // 기사 사진(서울경제TV, 사진=조슈아트리웍스): K-GANADA™ 로고. 잘리지 않게 통째로 보여 줍니다
    cover: {
      src: "/images/news/fandom-goods-patent-sentv.webp",
      width: 800,
      height: 266,
      alt: "K-GANADA™ 로고",
      fit: "contain",
    },
    // 상세 본문은 src/content/news/fandom-goods-patent-sentv.md 에 있습니다(서울경제TV 기사 원문을 그대로 옮긴 글). 아래 body 는 마크다운이 없을 때의 대체 문구입니다.
    body: [
      "서울경제TV가 조슈아트리웍스의 팬덤 굿즈 특허와 2027년 미국 스마트 토이 시장 진출 계획을 보도했습니다.",
      "기사 전문은 서울경제TV에서 볼 수 있습니다.",
    ],
  },
  {
    id: 3,
    slug: "artist-goods-patent",
    date: "2026.08.26",
    kind: "소식",
    title: "조슈아트리웍스, 아티스트 굿즈 특허를 등록했습니다",
    source: "JSTWorks",
    // 영어 본문은 en.ts 의 NEWS_BODY_EN[3] 에 있습니다.
    // 특허증 제10-3012294호 (가수의 음원과 연동되는 물품을 이용한 가수 이벤트 영상 제공 방법)
    cover: {
      src: "/images/certificates/patent-10-3012294.webp",
      width: 283,
      height: 400,
      alt: "특허증 제10-3012294호",
      fit: "contain",
    },
    body: [
      "조슈아트리웍스가 아티스트 굿즈 관련 특허를 등록했습니다.",
      "팬에게 굿즈는 좋아하는 아티스트와 나를 이어 주는 연결고리입니다. 이번 특허는 아티스트의 음악과 굿즈를 하나로 이어, 그 연결을 더 깊게 만들고자 하는 고민에서 시작됐습니다.",
      "이제 굿즈는 소장하는 데서 그치지 않고 직접 경험하는 것이 됩니다. 전 세계 팬들이 K-아티스트를 더 가까이 느낄 수 있도록, 조슈아트리웍스가 함께하겠습니다.",
    ],
  },
  {
    id: 2,
    slug: "yorien-us-exclusive",
    date: "2026.10.19",
    kind: "보도",
    title: "삼익제약, 프리미엄 정수기 '요리엔 샤블리' 미국 첫 수출",
    source: "메디칼타임즈",
    href: "https://www.medicaltimes.com/Main/News/NewsView.html?ID=1171234",
    // 사진 파일은 1440×960, 글 보기에서는 720px 폭으로 작게 보여 줍니다(선명도를 위해 2배 크기 파일)
    cover: {
      src: "/images/news/yorien-pitcher-kitchen.webp",
      alt: "주방 조리대 위에 놓인 나무 손잡이 YORIEN 정수 피처",
      width: 720,
      height: 480,
    },
    // 상세 본문은 src/content/news/yorien-us-exclusive.md 에 있습니다(메디칼타임즈 기사 원문을 그대로 옮긴 글).
    body: [
      "메디칼타임즈가 삼익제약 요리엔 샤블리의 미국 첫 수출 소식을 보도했습니다.",
      "미국 판매 파트너는 조슈아트리웍스입니다.",
    ],
  },
  {
    id: 1,
    slug: "k-ganada-us-trademark",
    date: "2026.06.08",
    kind: "소식",
    title: "K-GANADA™ 미국 상표 출원",
    source: "USPTO",
    cover: {
      src: "/images/news/k-ganada-us-trademark.webp",
      width: 1920,
      height: 826,
      alt: "밤하늘을 배경으로 횃불을 든 자유의 여신상과 옛 미국 문서",
      focus: "right",
      // 이 글 처음에 쓰던 K-GANADA™ 로고를 사진 왼쪽 하늘 위에 얹습니다.
      logo: { src: "/images/k-ganada-logo.svg", alt: "K-GANADA™", width: 1823, height: 227 },
    },
    // 상세 본문은 src/content/news/k-ganada-us-trademark.md 에 있습니다. 아래 body 는 마크다운이 없을 때의 대체 문구입니다.
    body: [
      "K-GANADA™ 상표 4건을 미국 특허상표청(USPTO)에 출원했습니다.",
      "출원번호는 99870826, 99870856, 99870920, 99870958입니다.",
    ],
  },
];

/** 최신 날짜 → 과거 날짜 순서로 정렬합니다. 날짜가 없는 글만 맨 뒤로 보냅니다. */
export const NEWS: NewsItem[] = sortByDateDesc(NEWS_ITEMS);

/* ──────────────────────────── 오시는 길 · 연락처 ──────────────────────────── */

/** 문의 메일 주소 (Contact, 바닥글, 문의 폼 안내, 검색엔진용 회사 정보가 함께 씁니다) */
export const CONTACT_EMAIL = "info@jstworks.com";

export const OFFICE_LOCATIONS: {
  eyebrow: string;
  name: string;
  address: string;
  addressKo?: string;
  localAddress: string;
  mapQuery: string;
}[] = [
  {
    eyebrow: "한국 본사",
    name: "조슈아트리웍스 주식회사",
    address: "Joshuatree Building, Yeoksam-ro 26-gil 5, Gangnam-Gu, Seoul, Republic of Korea",
    /** 한국어 화면에서 위 영문 주소 대신 보이는 한글 주소(이때 아래 localAddress 줄은 숨깁니다) */
    addressKo: "서울시 강남구 역삼로26길 5 (역삼동 770-21), 조슈아트리빌딩   (우편번호:06227)",
    localAddress: "서울시 강남구 역삼로26길 5, 조슈아트리빌딩",
    /** Google 지도에서 찾을 주소 */
    mapQuery: "서울시 강남구 역삼로26길 5",
  },
  {
    eyebrow: "미국 법인",
    name: "H&H USA LLC",
    address: "17595 Harvard Ave, Suite C, Irvine, CA 92614",
    localAddress: "캘리포니아 얼바인",
    mapQuery: "17595 Harvard Ave, Suite C, Irvine, CA 92614",
  },
];
