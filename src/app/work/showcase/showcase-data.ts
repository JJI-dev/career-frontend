/* ──────────────────────────────────────────────────────────────
   프로젝트 상세 쇼케이스 데이터
   - 내용 출처: 2026 포트폴리오 (서비스 기획자) PDF
   - 이미지: public/images/project/{smileme|mildang|remaker}/
   - 섹션 순서 = 화면 순서. 섹션 타입별 모션은 ProjectShowcase.tsx 참고
────────────────────────────────────────────────────────────── */

export type Shot = { src: string; alt: string; caption?: string }

export type ShowcaseSection =
  /** 스크롤에 따라 단어가 차오르는 큰 문장 */
  | { type: 'statement'; label: string; text: string }
  /** 숫자 카운트업 지표 */
  | { type: 'facts'; items: { value: string; label: string }[] }
  /** 작은 카드 → 화면 가득 펼쳐지는 이미지 */
  | { type: 'fullbleed'; image: Shot }
  /** 왼쪽 고정 텍스트 + 오른쪽으로 흘러가는 카드/폰 화면 */
  | { type: 'split'; label: string; title: string; body?: string; points?: string[]; phones?: Shot[] }
  /** 세로 스크롤 → 가로로 흘러가는 폰 화면 릴 */
  | { type: 'reel'; label: string; title: string; screens: Shot[] }
  /** 3D 아이소메트릭 화면 벽 (열마다 반대로 흐름) */
  | { type: 'iso'; label: string; title: string; screens: Shot[] }
  /** 사선 테이프 마퀴 */
  | { type: 'tape'; text: string }
  /** 기능 궤도 (중앙 로고 + 회전하는 기능 칩) */
  | { type: 'orbit'; label: string; title: string; body?: string; logo: string; items: string[] }
  /** 포지셔닝 축 위로 이동하는 점 */
  | { type: 'positioning'; label: string; title: string; left: string; right: string; dots: { name: string; side: 'left' | 'right'; highlight?: boolean }[]; notes: string[] }
  /** 감소하는 퍼널 막대 */
  | { type: 'funnel'; label: string; title: string; steps: string[]; badge: string; pains: string[]; effects: string[] }
  /** 폰 + 날아드는 알림 */
  | { type: 'notify'; label: string; title: string; body: string; points?: string[]; phone: Shot; popup: { image?: Shot; app?: string; title?: string; text?: string } }
  /** 폰 안에서 긴 화면이 스크롤 */
  | { type: 'longscroll'; label: string; title: string; body: string; points?: string[]; screen: Shot }
  /** 선이 그려지는 단계 타임라인 */
  | { type: 'flow'; label: string; title: string; steps: { tag: string; title: string; desc: string }[] }
  /** 겹쳐 있다가 부채꼴로 펼쳐지는 문서 (모자이크) */
  | { type: 'docs'; label: string; title: string; note?: string; images: Shot[] }
  /** 이전 → 이후 */
  | { type: 'compare'; label: string; before: string; after: string; result: string }
  /** 마지막 인용 */
  | { type: 'quote'; text: string; by?: string }

export interface ShowcaseHero {
  no: string
  kicker: string
  title: string
  summary: string
  roles: string[]
  highlights: string[]
  logo: string
  /** float: 이미지 한 장을 3D 틸트 / duo: 두 장을 앞뒤로 겹침 */
  visual: { kind: 'float'; image: Shot } | { kind: 'duo'; back: Shot; front: Shot }
  /** split 구성에서 오른쪽에 흘러가는 화면들 (없으면 visual 한 장) */
  gallery?: Shot[]
}

export interface Showcase {
  /** 상세 첫 화면 · 본문 구성 — editorial: 매거진형 / split: 왼쪽 고정 정보 + 흐르는 화면 / dark: 검정 배경 */
  layout: 'editorial' | 'split' | 'dark'
  theme: {
    accent: string
    accentSoft: string
    /** 히어로 배경 */
    bg: string
    /** 히어로 글자색 */
    fg: string
  }
  hero: ShowcaseHero
  sections: ShowcaseSection[]
}

const SM = '/images/project/smileme'
const MD = '/images/project/mildang'
const RM = '/images/project/remaker'

export const showcases: Record<string, Showcase> = {
  /* ── PROJECT 01 · SmileMe ─────────────────────────────── */
  'smileme-emoji-creation-platform': {
    layout: 'editorial',
    theme: { accent: '#8B3DFF', accentSoft: '#F3ECFF', bg: '#F5F1FC', fg: '#0a0a0a' },
    hero: {
      no: 'PROJECT 01',
      kicker: '이모티콘 제작 앱',
      title: 'SmileMe',
      summary: '문서 체계 미비 상태에서 착수해 기획부터 MOU 체결까지 전 과정을 리드한 이모티콘 제작 · 수익화 플랫폼',
      roles: ['기획', '설계', 'QAQC', '런칭', '2차개발', '유지보수'],
      highlights: ['마켓 업로드 전환율 개선', 'MOU 체결', '누적 다운로드 10만 회+', '개발 프로세스 전면 정비', '2차 개발 확정'],
      logo: `${SM}/logo.webp`,
      visual: { kind: 'float', image: { src: `${SM}/hero.webp`, alt: 'SmileMe 앱 주요 화면' } },
    },
    sections: [
      {
        type: 'statement',
        label: 'Overview',
        text: '사용자가 직접 이모티콘을 만들고, 마켓에 올려 수익을 얻는다. 창작과 소비가 순환하는 플랫폼을 처음부터 다시 세웠습니다.',
      },
      {
        type: 'facts',
        items: [
          { value: '10만+', label: '누적 다운로드' },
          { value: '+20%', label: '마켓 업로드 전환율 목표' },
          { value: 'D-3', label: '배포 직전 이슈, 일정 지연 없이 런칭' },
          { value: '2차', label: '고객사 승인 → 2차 계약 · MOU 체결' },
        ],
      },
      { type: 'fullbleed', image: { src: '/images/project/cover_1.png', alt: 'SmileMe 화면 구성', caption: 'App · Market · My Page · Order' } },
      {
        type: 'orbit',
        label: 'Roadmap',
        title: '1차 개발 — 핵심 기능 구현',
        body: '바누바 SDK 뷰티 카메라와 AI 감정 분석을 접목해, 전문 툴 없이도 이모티콘을 만들고 마켓에 올릴 수 있게 했습니다. 2차 개발에서는 굿즈 상품과 결제 · 배송까지 확장했습니다.',
        logo: `${SM}/logo.webp`,
        items: ['뷰티 카메라 · Banuba SDK', 'AI 감정 분석', '7가지 감정 표현 추천', '마켓 업로드', '굿즈 상품', 'PG 결제 (다날)', '배송 시스템'],
      },
      {
        type: 'split',
        label: 'Problem',
        title: '인수인계 없는 착수,\n업로드 직전의 이탈',
        body: '인수인계 문서 없이 프로젝트를 넘겨받아 요구사항 정리부터 시작했습니다. 베트남 사내 개발팀과 번역가를 거친 간접 소통, 잦은 기능 변경 요청으로 일정 리스크가 컸고, 베타 운영 중에는 제작 후 저장 · 캡처만 하고 떠나는 사용자가 많았습니다.',
        points: [
          '인수인계 문서 부재 · 인계자 없음',
          '요구사항 변경으로 일정 지연 위험',
          '제작 완료 → 업로드까지 평균 1분 이상 이탈',
          '제작 후 피드백 부족으로 활동 동기 저하',
        ],
      },
      {
        type: 'positioning',
        label: 'Market',
        title: '연 500억 원 이모티콘 시장,\n누구나 만들 수 있는 플랫폼은 없었다',
        left: '일회성 재미',
        right: '지속 가능한 수익 창출',
        dots: [
          { name: 'Foodie', side: 'left' },
          { name: '스노우', side: 'left' },
          { name: '카카오', side: 'left' },
          { name: '스마일미', side: 'right', highlight: true },
        ],
        notes: [
          '카카오 이모티콘 메이커 — 전문 작가 중심, 일반인 진입 어려움',
          '라인 크리에이터스 — 복잡한 승인 과정, 높은 기술적 요구사항',
          '시장 공백 — 누구나 쉽게 제작 가능한 직관적 플랫폼 부재',
        ],
      },
      {
        type: 'flow',
        label: 'Strategy',
        title: '진입 장벽은 낮추고,\n수익화와 피드백 경로는 선명하게',
        steps: [
          { tag: '01', title: 'AI 감정 분석 개선', desc: '메인에 ‘AI 이모티콘 추천받기’를 강조 배치하고, 표정 대신 감정 상태를 인식하도록 알고리즘을 개선. 추천 결과 정교화와 즐겨찾기 추가.' },
          { tag: '02', title: '사용자 여정 재설계', desc: 'Figma로 제작 플로우를 시각화해 단계별 가이드를 제공하고, 템플릿 기반 제작 방식과 튜토리얼로 진입장벽을 완화.' },
          { tag: '03', title: '협업 프로세스 정립', desc: 'Jira · Figma · Notion 표준 워크플로우를 만들고, 시차와 문화 차이를 고려해 베트남 개발팀과 주간 스크럼을 운영.' },
        ],
      },
      {
        type: 'docs',
        label: 'Execution',
        title: 'Jira로 쪼개고, Figma로 정의하고,\n스테이징 서버로 검증하다',
        note: '*대외비 문서는 싣지 않고, 작업 구조를 3D 이미지로 형상화했습니다.',
        images: [
          { src: `${SM}/viz-sprint.webp`, alt: '스프린트 칸반 보드를 형상화한 3D 이미지', caption: 'WBS 기반 스프린트 · Jira 이슈 관리' },
          { src: `${SM}/viz-screens.webp`, alt: 'Figma 화면 정의를 형상화한 3D 이미지', caption: 'Figma 화면 정의 → 오류 감소' },
          { src: `${SM}/viz-servers.webp`, alt: '개발 · 스테이징 · 운영 서버를 형상화한 3D 이미지', caption: '개발 · 스테이징 · 운영 서버 → QA 효율화' },
        ],
      },
      {
        type: 'flow',
        label: 'Issue Response',
        title: '배포 D-3, iOS 카메라가 멈췄다',
        steps: [
          { tag: '05/01', title: '이슈 발견 · 긴급 회의', desc: 'iOS 앱 실행 시 특정 카메라 기능 미동작. Jira 등록 후 PM 주도 긴급 회의 소집.' },
          { tag: '05/02', title: '원인 파악 · 수정', desc: 'SDK 버전 호환 문제 → 최신 SDK 적용 및 빌드.' },
          { tag: '05/03', title: '스테이징 검증', desc: '스테이징 서버 배포 및 테스트, QA 재테스트.' },
          { tag: '05/04', title: '핫픽스 배포', desc: 'QA 재테스트 2회 → 이슈 0건. 배포 일정 지연 없이 정상 런칭.' },
        ],
      },
      {
        type: 'compare',
        label: 'Result',
        before: '인계 문서 부재 · 구두/간접 전달 · 배포 전 검증 환경 없음',
        after: 'Jira 에픽/스토리 구조화 · Figma 화면 정의 · 스테이징 서버 QA',
        result: 'MVP 일정 내 런칭 → 고객사 승인 → 2차 계약 확정 → MOU 체결',
      },
      {
        type: 'quote',
        text: '기능 중심이 아닌 사용자 여정 중심으로 팀의 협업 방식을 바꾼 것이 성공의 핵심이었습니다.',
        by: 'SmileMe 회고',
      },
    ],
  },

  /* ── PROJECT 02 · 밀당365 ─────────────────────────────── */
  'mildang365-blood-sugar-management-platform': {
    layout: 'split',
    theme: { accent: '#2A8CB4', accentSoft: '#E8F4F9', bg: '#EEF5F8', fg: '#0a0a0a' },
    hero: {
      no: 'PROJECT 02',
      kicker: '혈당 관리 및 뉴스레터 앱',
      title: '밀당365',
      summary: '40대+ 건강 앱의 낮은 지속률 문제를 알림 · 이벤트 설계로 해결한 혈당 관리 앱',
      roles: ['기획', '설계', 'QAQC', '런칭', '유지보수'],
      highlights: ['누적 다운로드 1만 회', 'MAU 1천 명'],
      logo: `${MD}/logo.webp`,
      visual: { kind: 'float', image: { src: `${MD}/iso.webp`, alt: '밀당365 화면 구성' } },
      gallery: [
        { src: `${MD}/iso.webp`, alt: '밀당365 화면 구성', caption: 'Doctor 한 줄 · 혈당 기록 · 알림 · 뉴스레터' },
        { src: `${MD}/graph.webp`, alt: '혈당 기록 그래프 화면', caption: '혈당 기록 — 하루 흐름을 그래프로' },
        { src: `${MD}/alarm-calendar.webp`, alt: '약 복용 알림 날짜 설정 화면', caption: '맞춤 알림 — 날짜 · 시간 · 반복' },
        { src: `${MD}/article.webp`, alt: '건강 정보 아티클 화면', caption: '헬스조선 건강 정보' },
      ],
    },
    sections: [
      {
        type: 'statement',
        label: 'Overview',
        text: '건강 앱은 루틴이 생기지 않으면 금방 잊힌다. 사용자가 매일 다시 여는 이유를 알림과 이벤트로 설계했습니다.',
      },
      {
        type: 'facts',
        items: [
          { value: '1만+', label: '누적 다운로드' },
          { value: '1천+', label: 'MAU' },
          { value: '20%', label: '이벤트 참여율 목표 설정' },
          { value: '3', label: '핵심 기능 — 닥터 한 줄 · 혈당 기록 · 뉴스레터' },
        ],
      },
      {
        type: 'iso',
        label: 'Screens',
        title: '헬스조선이 전하는\n검증된 건강 정보와 혈당 기록',
        screens: [
          { src: `${MD}/splash.webp`, alt: '스플래시' },
          { src: `${MD}/graph.webp`, alt: '혈당 일기 그래프' },
          { src: `${MD}/event.webp`, alt: '이벤트' },
          { src: `${MD}/login.webp`, alt: '로그인' },
          { src: `${MD}/alarm-time.webp`, alt: '약 복용 알람 시간 설정' },
          { src: `${MD}/article.webp`, alt: '뉴스레터 상세' },
          { src: `${MD}/alarm-calendar.webp`, alt: '약 복용 알람 날짜 설정' },
          { src: `${MD}/settings.webp`, alt: '설정' },
          { src: `${MD}/alarm-empty.webp`, alt: '알람 없음' },
        ],
      },
      {
        type: 'split',
        label: 'Problem',
        title: '앱을 다시 열\n계기가 없었다',
        body: '기존 사용자 이탈 구간을 분석해, 알림 기능 부재로 약 복용 · 식사 리마인드가 실패하는 문제를 도출했습니다. 복약 관리는 사용자의 기억에만 의존했고, 콘텐츠는 산재되어 있었습니다.',
        points: [
          '건강 앱 특성상 루틴 형성이 어렵고 초기 이탈률 높음',
          '40대 이상 타겟 → 가독성 · 이벤트 참여 유도 필요',
          '복약 중인 사용자 비중이 높지만 복용 시간 알림 기능 없음',
          '콘텐츠가 산재되어 체류 시간이 짧고 재방문 동기 약함',
        ],
        phones: [{ src: `${MD}/alarm-empty.webp`, alt: '현재 알람이 없습니다' }],
      },
      {
        type: 'notify',
        label: 'Solution 01',
        title: '내가 정한 시간에,\n앱이 먼저 말을 건다',
        body: '약 복용 · 식사 시간에 맞춰 사용자가 직접 알림을 설정하면 앱 재방문율이 오를 것이라는 가설로, 타이머 기반 알림을 설계했습니다.',
        points: ['아침 · 저녁 · 직접 입력 알림 시간', '리마인더 빈도 · 요일별 설정 옵션'],
        phone: { src: `${MD}/alarm-time.webp`, alt: '약 복용 알람 설정' },
        popup: { app: '밀당365', title: '약 복용 알림', text: '오늘 14:00 · 매일 반복' },
      },
      {
        type: 'longscroll',
        label: 'Solution 02',
        title: '매일 한 줄,\n다시 열 이유',
        body: '매일 ‘닥터 한 줄’ 건강 팁을 푸시로 보내 자연스럽게 앱으로 들어오게 하고, 콘텐츠를 누르면 연관 콘텐츠를 추천해 체류 시간을 늘렸습니다.',
        points: ['푸시 알림으로 매일 한 문장 콘텐츠 전송', '연관 콘텐츠 추천 → 체류 시간 증가', '건강 관련 미션 이벤트로 진입 동기 부여'],
        screen: { src: `${MD}/newsletter.webp`, alt: '뉴스레터 목록' },
      },
      {
        type: 'reel',
        label: 'Flow',
        title: '알림 설정부터 기록까지',
        screens: [
          { src: `${MD}/alarm-empty.webp`, alt: '알람 없음', caption: '알람 비어 있음' },
          { src: `${MD}/alarm-time.webp`, alt: '시간 설정', caption: '시간 설정' },
          { src: `${MD}/alarm-calendar.webp`, alt: '날짜 설정', caption: '날짜 설정' },
          { src: `${MD}/graph.webp`, alt: '혈당 일기', caption: '혈당 일기' },
          { src: `${MD}/event.webp`, alt: '이벤트', caption: '미션 이벤트' },
          { src: `${MD}/article.webp`, alt: '뉴스레터 상세', caption: '뉴스레터' },
          { src: `${MD}/settings.webp`, alt: '설정', caption: '설정 · 푸시 알림' },
        ],
      },
      {
        type: 'flow',
        label: 'Process',
        title: '데이터로 찾고,\n데이터로 확인하다',
        steps: [
          { tag: 'STEP 1', title: '데이터 분석', desc: 'Google Analytics 세션 분석, 이벤트 클릭 히트맵 확인, 이탈 구간 도출.' },
          { tag: 'STEP 2', title: '기능 설계', desc: '개인화 알림 로직 기획, 참여율 목표 20% 설정, 스토리보드 및 디자인 설계.' },
          { tag: 'STEP 3', title: '개발 & QA', desc: '스프린트 운영으로 개발 협업 효율화, 테스트 케이스 작성, 이슈 발생 시 Jira 태스크 작성.' },
          { tag: 'STEP 4', title: '배포 & 모니터링', desc: 'GA 이벤트 로그 기반 참여율 변화 모니터링, 핵심 지표 주간 추적.' },
        ],
      },
      {
        type: 'docs',
        label: 'Deliverables',
        title: '스토리보드와 테스트 케이스',
        note: '*대외비 문서는 싣지 않고, 작업 구조를 3D 이미지로 형상화했습니다.',
        images: [
          { src: `${MD}/viz-storyboard.webp`, alt: '스토리보드를 형상화한 3D 이미지', caption: '스토리보드 (UI 설계) + 디자인' },
          { src: `${MD}/alarm-set.webp`, alt: '알림 설정 화면 설계', caption: '약 복용 알림 화면 설계' },
          { src: `${MD}/viz-testcase.webp`, alt: '테스트 케이스 체크리스트를 형상화한 3D 이미지', caption: '테스트 케이스' },
        ],
      },
      { type: 'fullbleed', image: { src: '/images/project/cover_3.png', alt: '밀당365 화면 구성', caption: 'Doctor 한 줄 · 혈당 기록 · 뉴스레터' } },
      {
        type: 'quote',
        text: '행동을 유도하는 UX 설계는 단순한 화면 구성 이상의 의미를 가진다는 것을, 사용 빈도와 참여도로 확인했습니다.',
        by: '밀당365 회고',
      },
    ],
  },

  /* ── PROJECT 03 · ReMaker ─────────────────────────────── */
  'remaker-luxury-repair-marketplace': {
    layout: 'dark',
    theme: { accent: '#FF4A00', accentSoft: '#FFF0E8', bg: '#111111', fg: '#ffffff' },
    hero: {
      no: 'PROJECT 03',
      kicker: '명품 리폼 및 수선 중개 앱',
      title: 'ReMaker',
      summary: '견적 무응답으로 인한 이탈 문제를 카카오 알림톡 연동으로 개선한 명품 수선 중개 앱',
      roles: ['기획', '설계', 'QAQC', '유지보수'],
      highlights: ['카카오 알림톡 연동', '배송 상태 기능 추가', '누적 다운로드 2천 회'],
      logo: `${RM}/logo.webp`,
      visual: {
        kind: 'duo',
        back: { src: `${RM}/detail.webp`, alt: '리메이커 마스터 상세' },
        front: { src: `${RM}/home.webp`, alt: '리메이커 홈' },
      },
    },
    sections: [
      { type: 'tape', text: 'REMAKER' },
      {
        type: 'statement',
        label: 'Overview',
        text: '마스터의 견적이 도착해도 사용자는 알지 못했다. 알림 하나로 끊어진 의뢰 흐름을 다시 이었습니다.',
      },
      {
        type: 'facts',
        items: [
          { value: '2천+', label: '누적 다운로드' },
          { value: '3개월', label: '기능 개발 & QA 완료 목표' },
          { value: '2', label: '신규 알림 — 견적 도착 · 배송 시작' },
          { value: 'CS↓', label: '배송 위치 반복 문의 감소' },
        ],
      },
      {
        type: 'funnel',
        label: 'Problem',
        title: '의뢰는 들어오는데,\n결제까지 오지 않았다',
        steps: ['수선 요청 작성', '기술자 제안 도착', '사용자 제안 확인', '의뢰 확정 및 결제'],
        badge: '계속 감소',
        pains: ['의뢰 진행 중 알림 미제공', '택배 진행 상태 확인 불가'],
        effects: ['의뢰 취소율 · 이탈률 증가', '소통 지연', 'CS 부담 가중'],
      },
      {
        type: 'notify',
        label: 'Solution',
        title: '견적이 입력되는 순간,\n카카오 알림톡으로',
        body: '“견적 입력 즉시 알림을 제공하면 재의뢰율이 증가할 것이다.” 카카오 알림톡 API를 연동해, 앱에 접속하지 않아도 주요 진행 상황을 확인할 수 있게 했습니다.',
        points: ['마스터 견적 입력 시 소비자에게 즉시 알림', '마스터 택배 발송 시 배송 시작 알림', '상호작용 버튼별 알림톡 내용 설계'],
        phone: { src: `${RM}/complete.webp`, alt: '요청서 전송 완료' },
        popup: { image: { src: `${RM}/kakao.webp`, alt: '카카오 알림톡 — 요청서 도착' } },
      },
      { type: 'fullbleed', image: { src: '/images/project/cover_2.png', alt: '리메이커 화면 구성', caption: 'Reform · Repair · Dye · Cleaning' } },
      {
        type: 'flow',
        label: 'Process',
        title: '3개월 안에 설계 · 개발 · QA',
        steps: [
          { tag: '01', title: 'Jira 이슈 관리 + 스프린트', desc: 'WBS를 스프린트로 세분화하고 앱 · 웹(어드민) · 서버 개발 일정을 조율. 에픽 · 태스크 작성, 개발 중 이슈는 Jira에 등록해 관련 작업과 연동.' },
          { tag: '02', title: '카카오 알림톡 API 설계', desc: '상호작용 버튼에 따라 알림톡 내용을 설정하고, 서버 개발자와 API를 함께 확인.' },
          { tag: '03', title: '테스트 케이스 · 배포', desc: '개발 서버 테스트 → 운영 서버 업로드 → 운영 테스트 후 구글/애플 스토어 업로드, 업데이트 내용 작성.' },
        ],
      },
      {
        type: 'docs',
        label: 'Deliverables',
        title: 'Jira 이슈와 테스트 케이스',
        note: '*대외비 문서는 싣지 않고, 작업 구조를 3D 이미지로 형상화했습니다.',
        images: [
          { src: `${RM}/viz-sprint.webp`, alt: 'Jira 이슈 · 스프린트 보드를 형상화한 3D 이미지', caption: 'Jira 기반 이슈 관리 + 스프린트' },
          { src: `${RM}/viz-alimtalk.webp`, alt: '알림톡 테스트를 형상화한 3D 이미지', caption: '알림톡 테스트 케이스' },
        ],
      },
      {
        type: 'quote',
        text: '무형의 전문 서비스에서 사용자의 경험은 대부분 비물리적인 커뮤니케이션에서 만들어집니다. UX = 알림 경험.',
        by: 'ReMaker 인사이트',
      },
    ],
  },
}

export function getShowcase(slug: string): Showcase | undefined {
  return showcases[slug]
}
