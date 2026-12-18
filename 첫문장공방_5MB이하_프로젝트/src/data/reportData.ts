export interface StudentReportProfile {
  profileTitle: string;
  majorTheme: string;
  platformBrand: string;
  enneagramType: string;
  enneagramEnglish: string;
  interestCode: string;
  recommendedJobsSummary: string[];
  priorityCompetencies: string[];
}

export interface EnneagramNodeDetail {
  id: '9' | '9w8' | '9w1' | '3' | '6';
  number: string;
  roleLabel: string;
  title: string;
  english: string;
  keywords: string[];
  summary: string;
  writerStrength: string;
  writerTip: string;
  accentColor: string;
}

export interface EnneagramMission {
  id: string;
  title: string;
  badgeTag: string;
  description: string;
  promptPlaceholder: string;
  xpReward: number;
}

export interface InterestScore {
  code: string;
  label: string;
  score: number;
  maxScore: number;
  description: string;
  isTop: boolean;
}

export interface RecommendedJobDetail {
  rank: string;
  title: string;
  badgeLabel: string;
  summary: string;
  reason: string;
  caution: string;
  fitLabel: string;
  jobLinks: { label: string; url: string }[];
  videoUrl: string;
}

export interface CompetencyGuide {
  id: string;
  title: string;
  sourceLabel: string;
  priority: '우선순위 높음' | '우선순위 보통';
  description: string;
  goal: string;
  courses: { label: string; url: string }[];
  books: { label: string; url: string }[];
}

export interface SemesterTask {
  id: string;
  text: string;
}

export interface PromptSparkSlot {
  genres: string[];
  characters: string[];
  constraints: string[];
}

export interface PersonaQuizQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    trait: '9w8' | '9w1' | '9';
  }[];
}

export const STUDENT_PROFILE: StudentReportProfile = {
  profileTitle: '9번 중재자 · 작가 성향 프로필',
  majorTheme: '국어국문 · 디지털인문예술 기반',
  platformBrand: '나 · 일 · 담',
  enneagramType: '9. 중재자',
  enneagramEnglish: 'The Peacemaker',
  interestCode: 'A·E (예술형 · 진취형)',
  recommendedJobsSummary: ['작가', '방송작가', '문화재보존원'],
  priorityCompetencies: [
    '디지털 디자인',
    '커뮤니케이션 스킬',
    '데이터 리터러시',
    '사회혁신디자인',
  ],
};

export const ENNEAGRAM_CORE = {
  center: '본능 중심',
  coreDesire: '내면의 평화와 조화를 유지하는 것',
  coreFear: '단절되거나 갈등에 빠지는 것',
  keywords: ['평화', '조화', '수용', '인내', '안정'],
  evidenceSummary:
    '갈등 상황을 피하고 평화로운 상태를 선호하며, 주변 사람들과의 조화로운 관계를 중시하는 경향이 뚜렷합니다. 자신의 감정을 드러내기보다 안정적인 환경을 추구하는 특성이 중재자 유형과 맞닿아 있습니다.',
  narrativeStory:
    '9번 중재자 유형의 핵심 동기는 내면의 평화와 조화를 유지하는 것입니다. 타인의 감정을 잘 읽고 좋은 점을 발견해 긍정적인 피드백으로 분위기를 부드럽게 만드는 뛰어난 강점이 있습니다. 다만 부탁을 거절하거나 갈등을 마주하는 데 부담을 느낄 수 있어, 창작과 협업에서는 자신의 생각과 감정을 솔직하게 표현하는 연습이 큰 성장 열쇠가 됩니다.',
  growthAdvice: {
    direction:
      '갈등을 피하려는 경향이 지나치면 자신의 욕구와 감정을 억압할 수 있습니다. 3번 성취가의 목표 지향성과 자기 표현 능력을 흡수해, 원하는 주제를 명확히 정하고 작은 목표부터 실행해 보세요.',
    stressSignal:
      '스트레스가 쌓이면 무기력해지거나 평소보다 혼자 보내는 시간이 늘고 자극을 피하려 할 수 있습니다. 이런 신호가 보이면 감정을 가볍게 점검하고 믿을 수 있는 사람과 대화하는 시간을 가져보세요.',
    semesterQuest:
      '팀 프로젝트나 글쓰기 모임에서 내 아이디어를 먼저 한 가지씩 공유해 보고, 주기적으로 느끼는 감정이나 생각을 짧은 일기 형식으로 기록해 내면의 목소리에 귀 기울여 보세요.',
  },
  scenes: [
    {
      title: '수업과 과제에서',
      description:
        '질문이 생겨도 바로 말하기보다 주변 분위기를 먼저 살핀 뒤 조심스럽게 의견을 꺼내는 편입니다.',
    },
    {
      title: '사람들과 있을 때',
      description:
        '대화를 혼자 이끌기보다 다른 사람이 편하게 이야기할 수 있도록 배려하며 분위기를 부드럽게 만듭니다.',
    },
    {
      title: '힘들 때',
      description:
        '마감이 다가와 의견 차이가 생기면 갈등을 피하려다 내 의견을 충분히 반영하지 못해 아쉬움이 남기도 합니다.',
    },
  ],
};

export const ENNEAGRAM_NODES: EnneagramNodeDetail[] = [
  {
    id: '9',
    number: '9',
    roleLabel: '기본 유형 · 본능 중심',
    title: '중재자',
    english: 'The Peacemaker',
    keywords: ['평화', '조화', '수용', '인내', '안정'],
    summary:
      '갈등을 피하고 모두의 입장을 넓게 포용하며, 주변에 편안하고 안정적인 분위기를 만들어내는 유형입니다.',
    writerStrength:
      '다양한 등장인물의 입장을 편견 없이 이해하고 공감하는 능력이 탁월하여 입체적인 인물과 따뜻한 시선의 서사를 빚어냅니다.',
    writerTip:
      '갈등을 피하는 성향 때문에 소설 속 사건이 밋밋해지지 않도록, 의도적으로 인물을 곤란한 선택의 순간에 밀어 넣어 보세요.',
    accentColor: 'emerald',
  },
  {
    id: '9w8',
    number: '9w8',
    roleLabel: '날개 (Wing 8)',
    title: '도전가 날개',
    english: 'The Challenger Wing',
    keywords: ['주도성', '강인함', '정의'],
    summary:
      '9번의 온화함 속에 8번 도전가의 묵직한 추진력과 정의감, 솔직한 자기주장이 결합된 에너지입니다.',
    writerStrength:
      '사회적 부조리나 인간관계의 긴장감을 다루는 선 굵은 서사, 뚝심 있게 장편 초고를 밀어붙이는 지구력으로 발현됩니다.',
    writerTip:
      '아이디어가 떠올랐을 때 눈치를 보지 말고 9w8의 과감함으로 첫 문장을 단숨에 내질러 보세요.',
    accentColor: 'rose',
  },
  {
    id: '9w1',
    number: '9w1',
    roleLabel: '날개 (Wing 1)',
    title: '개혁가 날개',
    english: 'The Reformer Wing',
    keywords: ['원칙', '완벽주의', '정직'],
    summary:
      '9번의 수용적 태도에 1번 개혁가의 윤리 의식, 섬세한 디테일, 정돈된 완벽주의가 더해진 에너지입니다.',
    writerStrength:
      '정확한 어휘 선택, 치밀한 복선 회수, 문장 하나까지 정갈하게 다듬는 퇴고 작업에서 엄청난 완성도를 보여줍니다.',
    writerTip:
      '초고를 쓸 때만큼은 9w1의 완벽주의 검열을 잠시 꺼 두고, 퇴고 단계에서 이 날개를 마음껏 발휘하세요.',
    accentColor: 'violet',
  },
  {
    id: '3',
    number: '3',
    roleLabel: '성장 방향 (통합)',
    title: '성취가 방향',
    english: 'The Achiever',
    keywords: ['목표 지향', '자기 표현', '실행력'],
    summary:
      '건강하고 에너지가 충만할 때 3번 성취가의 목표 의식과 자기 표현 능력을 자연스럽게 흡수합니다.',
    writerStrength:
      '막연한 습작에 머무르지 않고 마감일을 정해 단편을 완결 짓고, 공모전이나 출판사 투고에 당당히 도전하는 힘입니다.',
    writerTip:
      '매주 작은 마감(예: 일요일 밤 1,500자 완성)을 정하고 성취감을 기록하면 성장 방향이 활성화됩니다.',
    accentColor: 'amber',
  },
  {
    id: '6',
    number: '6',
    roleLabel: '스트레스 방향 (분열)',
    title: '충성가 방향',
    english: 'The Loyalist',
    keywords: ['불안', '자기 의심', '회피 신호'],
    summary:
      '지치거나 스트레스가 누적되면 6번의 걱정과 자기 검열이 올라와 무기력해지거나 결정을 미루게 됩니다.',
    writerStrength:
      '위기 신호를 알아차리면 오히려 이야기의 개연성 점검과 리스크를 꼼꼼히 살피는 분석력으로 전환할 수 있습니다.',
    writerTip:
      '"내 글이 별로면 어쩌지"라는 불안이 올라올 땐 잠시 책상을 떠나 산책하고, 하루 15분 가벼운 독서부터 재개하세요.',
    accentColor: 'sky',
  },
];

export const ENNEAGRAM_WRITER_MISSIONS: EnneagramMission[] = [
  {
    id: 'ennea-conflict',
    title: '갈등 회피 깨기: 팽팽한 대화 한 장면 쓰기',
    badgeTag: '9번 극복 미션',
    description:
      '평화를 사랑하는 9번 중재자는 갈등을 피하려 합니다. 반대로 두 인물이 절대로 양보하지 않고 부딪치는 4줄 이상의 대화문을 직접 써 보세요.',
    promptPlaceholder:
      '예) "네가 그때 말했어야지." / "말했으면 우리가 지금처럼 웃고 있었을까?" ...',
    xpReward: 50,
  },
  {
    id: 'ennea-voice',
    title: '3번 성취가 흡수: 나의 창작 선언문 쓰기',
    badgeTag: '성장 방향 미션',
    description:
      '팀 활동이나 글쓰기에서 내 목소리를 분명하게 드러내는 연습입니다. 내가 꼭 완성하고 싶은 이야기 주제와 분량 목표를 1~2문장으로 선언하세요.',
    promptPlaceholder:
      '예) 나는 이번 분기 안에 관계와 소통의 온도를 다룬 단편소설 1편을 반드시 끝까지 완성한다.',
    xpReward: 40,
  },
  {
    id: 'ennea-diary',
    title: '내면 일기: 숨긴 감정 꺼내 묘사하기',
    badgeTag: '실천 과제 연동',
    description:
      '서운했거나 말하지 못하고 삼켰던 감정을 솔직하게 꺼내어, 문학적인 한 문단 일기로 기록해 보세요.',
    promptPlaceholder:
      '오늘 마음속에 고여 있던 감정은 무엇이었나요? 그 감정을 사물이나 날씨에 빗대어 적어보세요.',
    xpReward: 40,
  },
];

export const INTEREST_SCORES: InterestScore[] = [
  {
    code: 'A',
    label: '예술형',
    score: 9,
    maxScore: 12,
    description: '창작 · 표현 · 심미 활동 선호',
    isTop: true,
  },
  {
    code: 'E',
    label: '진취형',
    score: 7,
    maxScore: 12,
    description: '설득 · 주도 · 성취 선호',
    isTop: true,
  },
  {
    code: 'S',
    label: '사회형',
    score: 6,
    maxScore: 12,
    description: '공감 · 협력 · 관계 지향',
    isTop: false,
  },
  {
    code: 'C',
    label: '관습형',
    score: 6,
    maxScore: 12,
    description: '체계 · 기록 · 정돈 선호',
    isTop: false,
  },
  {
    code: 'I',
    label: '탐구형',
    score: 4,
    maxScore: 12,
    description: '분석 · 탐구 · 지적 호기심',
    isTop: false,
  },
  {
    code: 'R',
    label: '현실형',
    score: 3,
    maxScore: 12,
    description: '실용 · 현장 · 제작 활동',
    isTop: false,
  },
];

export const RECOMMENDED_JOBS: RecommendedJobDetail[] = [
  {
    rank: '01',
    title: '작가',
    badgeLabel: '추천 직무',
    summary: '소설, 시, 에세이 등을 창작하여 독자에게 전달하는 직무입니다.',
    reason: '문학적 감수성과 예술형(9/12) 흥미가 잘 어우러져 창의적인 글쓰기에 적합합니다.',
    caution: '자신의 감정을 드러내는 것이 부담스러울 경우 어려움을 겪을 수 있습니다.',
    fitLabel: '창의성 · 조화 적합',
    jobLinks: [
      { label: '사람인', url: 'https://www.saramin.co.kr/zf_user/search?searchword=작가' },
      { label: '잡코리아', url: 'https://www.jobkorea.co.kr/Search/?stext=작가' },
      { label: '원티드', url: 'https://www.wanted.co.kr/search?query=작가' },
      { label: '링크드인', url: 'https://www.linkedin.com/jobs/search/?keywords=작가' },
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=소설가+브이로그+현직자',
  },
  {
    rank: '02',
    title: '방송작가',
    badgeLabel: '추천 직무',
    summary: 'TV 프로그램, 라디오 방송 등의 콘텐츠를 기획하고 작성하는 직무입니다.',
    reason:
      '디지털 콘텐츠 기획 감각과 사회형·예술형 흥미가 콘텐츠 제작에 큰 도움을 줍니다.',
    caution: '방송 환경의 빠른 변화에 적응하는 것이 어려울 수 있습니다.',
    fitLabel: '창의성 · 협력 적합',
    jobLinks: [
      { label: '사람인', url: 'https://www.saramin.co.kr/zf_user/search?searchword=방송작가' },
      { label: '잡코리아', url: 'https://www.jobkorea.co.kr/Search/?stext=방송작가' },
      { label: '원티드', url: 'https://www.wanted.co.kr/search?query=방송작가' },
      { label: '링크드인', url: 'https://www.linkedin.com/jobs/search/?keywords=방송작가' },
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=방송작가+하는일+브이로그',
  },
  {
    rank: '03',
    title: '문화재보존원',
    badgeLabel: '추천 직무',
    summary: '문화재를 보존하고 관리하는 직무입니다.',
    reason: '조화와 안정을 중시하는 9번 유형의 특성이 문화재 보존과 잘 맞아떨어집니다.',
    caution: '세부적인 관리 작업이 반복적일 경우 지루함을 느낄 수 있습니다.',
    fitLabel: '조화 · 안정 적합',
    jobLinks: [
      { label: '사람인', url: 'https://www.saramin.co.kr/zf_user/search?searchword=문화재보존원' },
      { label: '잡코리아', url: 'https://www.jobkorea.co.kr/Search/?stext=문화재보존원' },
      { label: '원티드', url: 'https://www.wanted.co.kr/search?query=문화재보존원' },
      { label: '링크드인', url: 'https://www.linkedin.com/jobs/search/?keywords=문화재보존원' },
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=문화재보존원+직업',
  },
];

export const COMPETENCY_GUIDES: CompetencyGuide[] = [
  {
    id: 'comp-design',
    title: '디지털 디자인',
    sourceLabel: '창작 확장 역량',
    priority: '우선순위 높음',
    description: '디지털 디자인 스킬은 예술형 흥미와 관련된 창의적 작업에 필수적입니다.',
    goal: '입문 → 실무',
    courses: [
      { label: '유튜브(무료)', url: 'https://www.youtube.com/results?search_query=디지털+디자인+기초' },
      { label: '인프런', url: 'https://www.inflearn.com/courses?s=디지털디자인' },
      { label: '클래스101', url: 'https://class101.net/ko/search?query=디지털디자인' },
      { label: 'Coursera', url: 'https://www.coursera.org/search?query=digital+design' },
    ],
    books: [
      { label: '교보문고', url: 'https://search.kyobobook.co.kr/search?keyword=디지털디자인' },
      { label: '알라딘', url: 'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchWord=디지털디자인' },
      { label: 'YES24', url: 'https://www.yes24.com/Product/Search?query=디지털디자인' },
    ],
  },
  {
    id: 'comp-comm',
    title: '커뮤니케이션 스킬',
    sourceLabel: '협업 핵심 역량',
    priority: '우선순위 높음',
    description: '효과적인 커뮤니케이션은 갈등을 풀고 팀워크와 설득력을 증진하는 데 중요합니다.',
    goal: '입문 → 실무',
    courses: [
      { label: '유튜브(무료)', url: 'https://www.youtube.com/results?search_query=커뮤니케이션+스킬' },
      { label: '인프런', url: 'https://www.inflearn.com/courses?s=커뮤니케이션' },
      { label: '클래스101', url: 'https://class101.net/ko/search?query=커뮤니케이션' },
      { label: 'Coursera', url: 'https://www.coursera.org/search?query=communication+skills' },
    ],
    books: [
      { label: '교보문고', url: 'https://search.kyobobook.co.kr/search?keyword=커뮤니케이션' },
      { label: '알라딘', url: 'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchWord=커뮤니케이션' },
      { label: 'YES24', url: 'https://www.yes24.com/Product/Search?query=커뮤니케이션' },
    ],
  },
  {
    id: 'comp-data',
    title: '데이터 리터러시',
    sourceLabel: '디지털 인문 역량',
    priority: '우선순위 보통',
    description: '디지털 인문 콘텐츠 분야에서 독자와 시장을 읽는 데이터 이해력은 큰 자산이 됩니다.',
    goal: '입문 → 실무',
    courses: [
      { label: '유튜브(무료)', url: 'https://www.youtube.com/results?search_query=데이터+리터러시' },
      { label: '인프런', url: 'https://www.inflearn.com/courses?s=데이터리터러시' },
      { label: '클래스101', url: 'https://class101.net/ko/search?query=데이터리터러시' },
      { label: 'Coursera', url: 'https://www.coursera.org/search?query=data+literacy' },
    ],
    books: [
      { label: '교보문고', url: 'https://search.kyobobook.co.kr/search?keyword=데이터리터러시' },
      { label: '알라딘', url: 'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchWord=데이터리터러시' },
      { label: 'YES24', url: 'https://www.yes24.com/Product/Search?query=데이터리터러시' },
    ],
  },
  {
    id: 'comp-social-design',
    title: '사회혁신디자인',
    sourceLabel: '가치 창작 역량',
    priority: '우선순위 보통',
    description: '사회적 가치를 창출하는 디자인 접근법은 중재자 유형의 공감 강점을 잘 살려줍니다.',
    goal: '입문 → 실무',
    courses: [
      { label: '유튜브(무료)', url: 'https://www.youtube.com/results?search_query=사회혁신디자인' },
      { label: '인프런', url: 'https://www.inflearn.com/courses?s=사회혁신' },
      { label: '클래스101', url: 'https://class101.net/ko/search?query=서비스디자인' },
      { label: 'Coursera', url: 'https://www.coursera.org/search?query=social+innovation+design' },
    ],
    books: [
      { label: '교보문고', url: 'https://search.kyobobook.co.kr/search?keyword=사회혁신디자인' },
      { label: '알라딘', url: 'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchWord=사회혁신디자인' },
      { label: 'YES24', url: 'https://www.yes24.com/Product/Search?query=사회혁신디자인' },
    ],
  },
];

export const SEMESTER_TASKS: SemesterTask[] = [
  { id: 'sem-1', text: '추천 직무(작가 / 방송작가 / 문화재보존원) 중 하나를 골라 나만의 진로 소개서 초안 써 보기' },
  { id: 'sem-2', text: '디지털 디자인 기초 강의나 도서 1개를 골라 학습 시작하기' },
  { id: 'sem-3', text: '커뮤니케이션 스킬 학습 시작하기 — 대화와 표현력 기르기' },
  { id: 'sem-4', text: '글쓰기·콘텐츠 창작과 연결되는 관심 분야 과목이나 스터디 표시해 두기' },
  { id: 'sem-5', text: '멘토·선배 또는 지도교수와 진로 방향 이야기 나누기' },
];

export const PROMPT_SPARK_SLOTS: PromptSparkSlot = {
  genres: [
    '일상 판타지',
    '심리 미스터리',
    '캠퍼스 성장소설',
    '디지털 인문 SF',
    '서정적 단편소설',
    '라디오 드라마 대본',
  ],
  characters: [
    '거절을 못해 비밀을 떠안은 대학생',
    '오래된 도서관 서고를 지키는 기록가',
    '속마음을 숨기다 결국 진심을 꺼낸 중재자',
    '발표 직전 사라진 완벽주의 팀장',
    '오래된 편지 한 장을 발견한 방송국 막내작가',
  ],
  constraints: [
    '감정 단어("슬프다", "화난다") 없이 행동으로만 묘사하기',
    '두 인물이 팽팽하게 맞서는 대화문 3줄 이상 넣기',
    '비 오는 창가나 버스 정류장의 소리로 시작하기',
    '결말에 9번 중재자가 스스로 내리는 단호한 선택 담기',
    '디지털 디자인이나 화면 속 텍스트를 소품으로 활용하기',
  ],
};

export const PERSONA_QUIZ_QUESTIONS: PersonaQuizQuestion[] = [
  {
    id: 'pq-1',
    question: '팀 프로젝트 마감 전날, 팀원들의 의견이 둘로 갈려 어색한 침묵이 흐를 때 나는?',
    options: [
      { label: '양쪽의 좋은 점을 빠르게 정리해 새로운 합의안을 먼저 제안한다', trait: '9w8' },
      { label: '과제 기준표와 논리적 완성도를 따져 가장 정확한 방향을 짚는다', trait: '9w1' },
      { label: '모두의 감정이 상하지 않도록 먼저 이야기를 충분히 들어준다', trait: '9' },
    ],
  },
  {
    id: 'pq-2',
    question: '새로운 단편소설 첫 문장을 쓸 때 가장 끌리는 방식은?',
    options: [
      { label: '독자의 시선을 단숨에 사로잡는 강렬한 사건이나 선언으로 시작한다', trait: '9w8' },
      { label: '정갈하고 오차 없는 단어와 감각적인 풍경 묘사로 차분히 문을 연다', trait: '9w1' },
      { label: '평범한 일상 속 인물의 따뜻한 온기와 공감이 느껴지는 장면으로 연다', trait: '9' },
    ],
  },
  {
    id: 'pq-3',
    question: '내 글에 대한 합평 피드백을 받았을 때 내 반응은?',
    options: [
      { label: '핵심만 수용하고 내가 쓰고 싶은 이야기의 뚝심을 지켜 밀고 나간다', trait: '9w8' },
      { label: '어색한 문장 지적을 하나하나 메모해 완벽해질 때까지 퇴고한다', trait: '9w1' },
      { label: '독자가 어디서 불편하거나 이해하기 어려웠는지 마음을 헤아려 본다', trait: '9' },
    ],
  },
  {
    id: 'pq-4',
    question: '문학적 서사와 디지털 감각을 결합한 작품을 만든다면?',
    options: [
      { label: '사회적 메시지를 던지는 인터랙티브 웹소설·스토리 프로젝트', trait: '9w8' },
      { label: '고전 문학 아카이브와 세련된 타이포그래피가 어우러진 전자책', trait: '9w1' },
      { label: '누구나 위로받는 다정한 오디오·라디오 드라마 형식의 이야기', trait: '9' },
    ],
  },
];
