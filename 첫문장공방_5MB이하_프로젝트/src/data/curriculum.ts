export interface CoreSkill {
  id: string;
  name: string;
  reason: string;
  training: string;
  category: '표현 기초' | '서사 설계' | '사유와 완성';
}

export interface CertificationItem {
  id: string;
  name: string;
  content: string;
  benefit: string;
  priority: '우선 추천' | '선택 학습';
  note?: string;
}

export interface AtoZStep {
  letter: string;
  english: string;
  korean: string;
  description: string;
  mission: string;
  stageId: number;
}

export interface StageGroup {
  id: number;
  title: string;
  range: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
}

export interface StudyField {
  id: string;
  name: string;
  detail: string;
  application: string;
}

export interface WritingDrill {
  id: string;
  number: number;
  title: string;
  instruction: string;
  example: string;
  placeholder: string;
  rubricChecklist: string[];
  minChars: number;
}

export interface DebutPath {
  id: string;
  career: string;
  preparation: string;
  channels: string;
}

export interface RoadmapPhase {
  id: string;
  period: string;
  title: string;
  description: string;
  goal: string;
}

export interface RoutineBlock {
  id: string;
  label: string;
  minutes: number;
  description: string;
  tip: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  phase: string;
}

export interface FinalOutcome {
  id: string;
  title: string;
  description: string;
}

export interface WriterBadge {
  id: string;
  name: string;
  conditionLabel: string;
  description: string;
  iconKey:
    | 'seed'
    | 'compass'
    | 'eye'
    | 'feather'
    | 'book'
    | 'clock'
    | 'check'
    | 'trophy'
    | 'heart'
    | 'sparkles'
    | 'target'
    | 'award';
}

export interface WriterRank {
  level: number;
  title: string;
  minXp: number;
  description: string;
}

export const WRITER_RANKS: WriterRank[] = [
  {
    level: 1,
    title: '문장의 씨앗',
    minXp: 0,
    description: '첫 문장을 꿈꾸며 읽기와 관찰을 시작하는 새싹 작가입니다.',
  },
  {
    level: 2,
    title: '관찰하는 기록가',
    minXp: 200,
    description: '일상의 디테일을 메모하고 어휘와 문장을 다듬는 단계입니다.',
  },
  {
    level: 3,
    title: '이야기 설계자',
    minXp: 500,
    description: '입체적인 인물과 갈등, 논리적인 플롯을 조립할 수 있습니다.',
  },
  {
    level: 4,
    title: '초고 완주자',
    minXp: 900,
    description: '완벽주의를 넘어 끝까지 이야기를 써 내려가고 퇴고하는 창작자입니다.',
  },
  {
    level: 5,
    title: '신예 소설가',
    minXp: 1400,
    description: '고유한 문체와 포트폴리오를 갖추고 세상에 작품을 선보일 준비가 되었습니다.',
  },
];

export const CORE_SKILLS: CoreSkill[] = [
  {
    id: 'vocab',
    name: '어휘력',
    reason: '생각과 감정을 정확하게 표현하기 위해',
    training: '어휘 공부, 다양한 작품 읽기',
    category: '표현 기초',
  },
  {
    id: 'sentence',
    name: '문장력',
    reason: '자연스럽고 몰입감 있는 문장을 쓰기 위해',
    training: '문장 쓰기, 퇴고, 표현 연습',
    category: '표현 기초',
  },
  {
    id: 'reading',
    name: '독해력',
    reason: '작품의 의미와 구조를 이해하기 위해',
    training: '문학 작품 분석',
    category: '표현 기초',
  },
  {
    id: 'observation',
    name: '관찰력',
    reason: '현실적인 인물과 사건을 만들기 위해',
    training: '일상 관찰, 기록',
    category: '표현 기초',
  },
  {
    id: 'imagination',
    name: '상상력',
    reason: '독창적인 이야기를 만들기 위해',
    training: '소재 확장, 가상 상황 설정',
    category: '서사 설계',
  },
  {
    id: 'structure',
    name: '구성력',
    reason: '사건을 논리적이고 흥미롭게 연결하기 위해',
    training: '플롯 구성, 복선 설계',
    category: '서사 설계',
  },
  {
    id: 'description',
    name: '묘사력',
    reason: '장면과 분위기를 생생하게 전달하기 위해',
    training: '인물·공간·감정 묘사',
    category: '서사 설계',
  },
  {
    id: 'psychology',
    name: '심리 이해력',
    reason: '입체적인 등장인물을 만들기 위해',
    training: '심리학 공부, 인물 분석',
    category: '서사 설계',
  },
  {
    id: 'philosophy',
    name: '철학적 사고력',
    reason: '작품에 깊이 있는 주제를 담기 위해',
    training: '철학·사회학·인문학 독서',
    category: '사유와 완성',
  },
  {
    id: 'creativity',
    name: '창의력',
    reason: '자신만의 작품 세계를 만들기 위해',
    training: '새로운 관점으로 이야기 구상',
    category: '사유와 완성',
  },
  {
    id: 'critical',
    name: '비판적 사고력',
    reason: '사회와 인간을 다각도로 이해하기 위해',
    training: '논평, 토론, 비평문 작성',
    category: '사유와 완성',
  },
  {
    id: 'revision',
    name: '자기 수정 능력',
    reason: '작품의 완성도를 높이기 위해',
    training: '합평, 피드백, 반복 퇴고',
    category: '사유와 완성',
  },
  {
    id: 'persistence',
    name: '지속력',
    reason: '장편과 단편을 끝까지 완성하기 위해',
    training: '정기적인 집필 습관 형성',
    category: '사유와 완성',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'kbs-korean',
    name: 'KBS한국어능력시험',
    content: '어휘 · 문법 · 읽기 · 국어문화',
    benefit: '한국어 표현력과 독해력 향상',
    priority: '우선 추천',
    note: '한국어 기초가 부족하다면 가장 먼저 학습하기 좋은 공인 자격 시험입니다.',
  },
  {
    id: 'practical-writing',
    name: '한국실용글쓰기검정',
    content: '글의 구성 · 논리적 사고 · 글쓰기 원리',
    benefit: '문장 구성과 글의 전달력 향상',
    priority: '선택 학습',
    note: '생각을 정확하고 설득력 있는 문단으로 배치하는 훈련에 도움이 됩니다.',
  },
  {
    id: 'reading-instructor',
    name: '독서지도사',
    content: '독서 이해 · 독서교육 · 독서토론',
    benefit: '독서 분석 능력과 교육 분야 확장',
    priority: '선택 학습',
    note: '발급 기관에 따라 자격의 성격과 공신력이 다르므로 사전 확인이 필요합니다.',
  },
  {
    id: 'essay-instructor',
    name: '논술지도 관련 민간자격',
    content: '논증 · 비판적 사고 · 논리적 글쓰기',
    benefit: '생각을 체계적으로 정리하는 능력',
    priority: '선택 학습',
    note: '발급 기관별 커리큘럼과 공신력을 확인한 뒤 필요에 따라 선택하세요.',
  },
];

export const STAGE_GROUPS: StageGroup[] = [
  {
    id: 1,
    title: '1단계. 기초 능력 형성',
    range: 'A–F',
    subtitle: '문학과 글쓰기를 이해하고 매일 쓰는 기초 체력을 다지는 단계',
    imageUrl: '/src/assets/images/bright_books_flowers_1797587488886.jpg',
    imageAlt: '햇살 아래 놓인 다채로운 문학 도서와 라벤더, 파스텔 책갈피',
  },
  {
    id: 2,
    title: '2단계. 이야기 설계 능력 개발',
    range: 'G–L',
    subtitle: '장르를 파악하고 매력적인 인물과 논리적인 서사를 조립하는 단계',
    imageUrl: '/src/assets/images/bright_story_cards_1797587487666.jpg',
    imageAlt: '밝은 원목 책상 위에 펼쳐진 파스텔 플롯 카드와 서사 스케치 노트',
  },
  {
    id: 3,
    title: '3단계. 실제 소설 집필',
    range: 'M–R',
    subtitle: '주제와 시점을 정하고 초고를 끝까지 완주한 뒤 반복 퇴고하는 단계',
    imageUrl: '/src/assets/images/bright_writer_atelier_1797587486309.jpg',
    imageAlt: '정원 창가 햇살 아래 만년필로 노트에 초고를 써 내려가는 모습',
  },
  {
    id: 4,
    title: '4단계. 작품 발표 준비',
    range: 'S–V',
    subtitle: '피드백을 통해 고유한 문체를 빚고 독자 앞에 설 준비를 하는 단계',
    imageUrl: '/src/assets/images/bright_bookstore_sunlight_1797587489905.jpg',
    imageAlt: '햇살이 가득 들어오는 밝은 독립 서점의 신간 소설 서가',
  },
  {
    id: 5,
    title: '5단계. 전문 작가 활동',
    range: 'W–Z',
    subtitle: '포트폴리오를 구축해 등단·출판에 도전하고 꾸준히 쓰는 단계',
    imageUrl: '/src/assets/images/bright_writer_atelier_1797587486309.jpg',
    imageAlt: '꽃과 햇살이 어우러진 작가의 밝은 창가 작업실',
  },
];

export const A_TO_Z_STEPS: AtoZStep[] = [
  // Stage 1: A-F
  {
    letter: 'A',
    english: 'Aim',
    korean: '목표 설정',
    description: '자신이 쓰고 싶은 소설의 장르와 작품 세계를 탐색한다.',
    mission: '내가 쓰고 싶은 이야기 분위기 또는 좋아하는 작가 2명 적어보기',
    stageId: 1,
  },
  {
    letter: 'B',
    english: 'Books',
    korean: '독서',
    description: '한국문학, 세계문학, 현대소설, 고전문학을 폭넓게 읽는다.',
    mission: '이번 달 읽을 단편·장편 소설 1권의 제목과 인상 깊은 문장 기록하기',
    stageId: 1,
  },
  {
    letter: 'C',
    english: 'Curiosity',
    korean: '호기심과 관찰력',
    description: '사람의 행동, 대화, 사회 현상 등을 관찰하고 기록한다.',
    mission: '오늘 마주친 사람의 말투나 특이한 습관 1가지를 짧은 메모로 남기기',
    stageId: 1,
  },
  {
    letter: 'D',
    english: 'Discipline',
    korean: '집필 습관',
    description: '매일 일정한 시간을 정해 글을 쓰는 습관을 만든다.',
    mission: '내가 방해받지 않고 글 쓸 수 있는 하루 고정 시간대 정하기',
    stageId: 1,
  },
  {
    letter: 'E',
    english: 'Expression',
    korean: '표현력',
    description: '어휘, 문장 구조, 비유, 묘사, 대화문을 연습한다.',
    mission: '감정 단어("슬프다", "화난다")를 쓰지 않고 행동으로 감정을 묘사해 보기',
    stageId: 1,
  },
  {
    letter: 'F',
    english: 'Feeling',
    korean: '공감 능력',
    description: '사람의 감정과 행동 동기를 이해하고 인물에 적용한다.',
    mission: '뉴스나 책 속 인물이 왜 그런 선택을 했을지 상대 입장에서 생각해 보기',
    stageId: 1,
  },
  // Stage 2: G-L
  {
    letter: 'G',
    english: 'Genre',
    korean: '장르 이해',
    description: '순수문학, 추리, 판타지, SF, 로맨스 등 장르의 특징을 공부한다.',
    mission: '관심 있는 장르의 핵심 재미 요소 2가지 정리해 보기',
    stageId: 2,
  },
  {
    letter: 'H',
    english: 'Human',
    korean: '인물 창조',
    description: '등장인물의 성격, 과거, 목표, 욕망, 갈등을 설정한다.',
    mission: '주인공의 가장 큰 결점과 남에게 말 못 할 비밀 1가지 설정하기',
    stageId: 2,
  },
  {
    letter: 'I',
    english: 'Imagination',
    korean: '상상력',
    description: '평범한 소재를 새로운 사건과 이야기로 발전시킨다.',
    mission: '"만약 학교 사물함 안에서 10년 뒤의 편지가 나온다면?" 한 줄 발상 적어보기',
    stageId: 2,
  },
  {
    letter: 'J',
    english: 'Journey',
    korean: '인물의 변화',
    description: '사건을 경험하면서 인물이 어떻게 변화하는지 설계한다.',
    mission: '이야기 시작과 끝에서 주인공의 태도가 어떻게 달라지는지 요약하기',
    stageId: 2,
  },
  {
    letter: 'K',
    english: 'Knowledge',
    korean: '배경지식',
    description: '역사, 철학, 심리학, 사회학 등 작품에 필요한 지식을 습득한다.',
    mission: '내 이야기 배경(직업·시대·장소)을 살리기 위해 조사할 키워드 3개 적기',
    stageId: 2,
  },
  {
    letter: 'L',
    english: 'Logic',
    korean: '논리적 구성',
    description: '사건의 원인과 결과, 갈등, 복선, 결말을 연결한다.',
    mission: '결말의 반전이나 해소를 위해 앞부분에 심어둘 복선 1가지 구상하기',
    stageId: 2,
  },
  // Stage 3: M-R
  {
    letter: 'M',
    english: 'Message',
    korean: '주제 설정',
    description: '작품을 통해 표현하고 싶은 메시지와 질문을 결정한다.',
    mission: '독자가 마지막 장을 덮으며 떠올리길 바라는 질문 한 문장 적기',
    stageId: 3,
  },
  {
    letter: 'N',
    english: 'Narrative',
    korean: '서술 방식',
    description: '1인칭·3인칭 시점과 시간의 흐름, 서술 방식을 선택한다.',
    mission: '내 이야기에 가장 어울리는 시점(1인칭 주인공/관찰자, 3인칭 전지적/제한적) 고르기',
    stageId: 3,
  },
  {
    letter: 'O',
    english: 'Outline',
    korean: '줄거리 구성',
    description: '발단, 전개, 위기, 절정, 결말을 설계한다.',
    mission: '5단계 서사 구조(발단-전개-위기-절정-결말)를 각 1줄씩 스케치하기',
    stageId: 3,
  },
  {
    letter: 'P',
    english: 'Practice',
    korean: '초고 작성',
    description: '문장의 완벽함보다 작품을 끝까지 쓰는 데 집중한다.',
    mission: '고치고 싶은 유혹을 멈추고 오늘 목표 분량까지 초고 이어 쓰기',
    stageId: 3,
  },
  {
    letter: 'Q',
    english: 'Quality',
    korean: '작품 검토',
    description: '이야기의 완성도, 인물의 설득력, 사건의 개연성을 점검한다.',
    mission: '인물의 행동에 "왜 지금 이렇게 행동했지?"라고 스스로 질문해 보기',
    stageId: 3,
  },
  {
    letter: 'R',
    english: 'Revision',
    korean: '퇴고',
    description: '구조 수정부터 문장 교정까지 반복적으로 다듬는다.',
    mission: '소리 내어 읽어보며 호흡이 어색하거나 중복되는 단어 3개 고쳐보기',
    stageId: 3,
  },
  // Stage 4: S-V
  {
    letter: 'S',
    english: 'Sharing',
    korean: '작품 공유',
    description: '글쓰기 모임이나 독자에게 작품을 보여주고 피드백을 받는다.',
    mission: '합평이나 피드백에서 수용하고 싶은 객관적 시선 기록해 두기',
    stageId: 4,
  },
  {
    letter: 'T',
    english: 'Training',
    korean: '전문 교육',
    description: '문예창작 강의, 작법서, 문학 수업을 통해 부족한 기술을 보완한다.',
    mission: '지금 나에게 가장 보완이 필요한 작법서 주제(플롯/대화/묘사) 정하기',
    stageId: 4,
  },
  {
    letter: 'U',
    english: 'Unique Voice',
    korean: '독창적인 문체',
    description: '다른 작가를 모방하는 단계에서 벗어나 자신만의 표현 방식을 만든다.',
    mission: '내 문장의 강점(리듬감, 유머, 서정성 등)이 무엇인지 키워드로 정의하기',
    stageId: 4,
  },
  {
    letter: 'V',
    english: 'Visibility',
    korean: '작품 발표',
    description: '신춘문예, 문예지 신인상, 문학 공모전, 온라인 플랫폼 등에 작품을 제출한다.',
    mission: '내 작품 성격에 맞는 공모전이나 연재 플랫폼 1곳 마감일 확인하기',
    stageId: 4,
  },
  // Stage 5: W-Z
  {
    letter: 'W',
    english: 'Work Portfolio',
    korean: '작품 포트폴리오',
    description: '완성한 소설, 발표 이력, 대표작 등을 정리한다.',
    mission: '지금까지 완성한 단편·습작 파일과 시놉시스 목록 정리하기',
    stageId: 5,
  },
  {
    letter: 'X',
    english: 'eXposure',
    korean: '등단 · 출판',
    description: '문학상, 출판사 투고, 온라인 연재 등을 통해 정식 작가 활동에 도전한다.',
    mission: '출판사 투고 기획서나 신인상 응모 양식에 맞춰 원고 규격 점검하기',
    stageId: 5,
  },
  {
    letter: 'Y',
    english: 'Yield',
    korean: '지속적인 창작 활동',
    description: '새로운 작품을 집필하며 작품 수와 경험을 쌓는다.',
    mission: '다음에 쓸 새로운 단편이나 연재작의 핵심 아이디어 1줄 기록하기',
    stageId: 5,
  },
  {
    letter: 'Z',
    english: 'Zenith',
    korean: '작가로서의 성장',
    description: '자신만의 문학 세계를 발전시키고 독자와 소통하며 장기적으로 활동한다.',
    mission: '앞으로 독자에게 어떤 작가로 기억되고 싶은지 다짐 적기',
    stageId: 5,
  },
];

export const STUDY_FIELDS: StudyField[] = [
  {
    id: 'korean-linguistics',
    name: '국어학',
    detail: '문법, 어휘, 문장 구조',
    application: '정확하고 자연스러운 문장',
  },
  {
    id: 'literature',
    name: '문학',
    detail: '문학사, 문학이론, 작품 분석',
    application: '문학적 표현과 작품 해석',
  },
  {
    id: 'creative-writing',
    name: '문예창작',
    detail: '플롯, 시점, 갈등, 서술, 묘사',
    application: '소설 구성과 집필',
  },
  {
    id: 'psychology',
    name: '심리학',
    detail: '성격, 감정, 인지, 행동',
    application: '입체적인 등장인물',
  },
  {
    id: 'philosophy',
    name: '철학',
    detail: '윤리학, 실존주의, 인간의 본질',
    application: '주제 의식과 사유의 깊이',
  },
  {
    id: 'sociology',
    name: '사회학',
    detail: '인간관계, 사회구조, 문화',
    application: '현실적인 배경과 사회적 갈등',
  },
  {
    id: 'history',
    name: '역사학',
    detail: '시대별 사회와 문화',
    application: '시대적 배경과 인물 설정',
  },
  {
    id: 'criticism',
    name: '비평이론',
    detail: '작품 해석, 문학 비평 방법',
    application: '작품 분석과 자기 평가',
  },
];

export const WRITING_DRILLS: WritingDrill[] = [
  {
    id: 'drill-sentence',
    number: 1,
    title: '문장력 연습',
    instruction: '같은 장면을 짧은 문장, 긴 문장, 감각적인 묘사로 각각 작성해 보세요.',
    example: '예: 비 오는 날의 버스 정류장을 세 가지 분위기로 표현하기 (긴장감 / 쓸쓸함 / 설렘).',
    placeholder: '[짧은 문장 버전]\n...\n\n[긴 호흡의 문장 버전]\n...\n\n[감각 묘사 버전]\n...',
    rubricChecklist: [
      '시각·청각·후각 등 오감 중 2가지 이상이 담겼는가?',
      '짧은 문장과 긴 문장의 리듬 차이가 뚜렷한가?',
      '직접적인 감정 단어 대신 장면으로 분위기를 전했는가?',
    ],
    minChars: 80,
  },
  {
    id: 'drill-character',
    number: 2,
    title: '인물 창조 연습',
    instruction: '한 명의 가상 인물을 만들고 성격, 성장 배경, 비밀, 욕망, 약점을 설정하세요.',
    example: '예: 거짓말을 싫어하지만 정작 자신의 과거를 숨기는 인물.',
    placeholder: '이름 / 나이:\n성격과 말투:\n성장 배경:\n가장 원하는 것(욕망):\n약점과 숨기는 비밀:',
    rubricChecklist: [
      '인물의 겉모습과 내면의 모순(입체성)이 드러나는가?',
      '인물이 움직이게 만드는 분명한 욕망이 있는가?',
      '사건 속에서 흔들릴 만한 약점이나 비밀이 설정되었는가?',
    ],
    minChars: 80,
  },
  {
    id: 'drill-plot',
    number: 3,
    title: '이야기 구성 연습',
    instruction: '하나의 소재를 정해 서로 다른 장르의 줄거리와 결말을 구상해 보세요.',
    example: '예: 오래된 편지 한 장을 소재로 추리소설과 성장소설의 줄거리를 각각 만들기.',
    placeholder: '[소재]:\n\n[버전 A - 추리/미스터리 줄거리와 결말]:\n\n[버전 B - 성장/일상 소설 줄거리와 결말]:',
    rubricChecklist: [
      '같은 소재에서 출발해 완전히 다른 갈등이 전개되는가?',
      '원인과 결과의 인과관계가 자연스럽게 이어지는가?',
      '결말이 앞선 사건과 논리적으로 맞물리는가?',
    ],
    minChars: 80,
  },
  {
    id: 'drill-analysis',
    number: 4,
    title: '문학 작품 분석',
    instruction: '최근에 읽은 소설의 주제, 인물, 갈등, 서술 방식, 결말의 의미를 정리하세요.',
    example: '예: 주인공이 마지막에 내린 선택이 왜 중요한지, 그 전후의 변화를 중심으로 분석하기.',
    placeholder: '작품 제목 / 작가:\n중심 갈등과 시점:\n주인공의 결정적 선택:\n결말이 남기는 질문과 주제:',
    rubricChecklist: [
      '단순 줄거리 요약을 넘어 인물의 선택 이유를 짚었는가?',
      '서술 시점(1인칭/3인칭)이 작품 분위기에 미친 효과를 파악했는가?',
      '작품이 던지는 핵심 주제 의식을 한 문장으로 정리했는가?',
    ],
    minChars: 80,
  },
  {
    id: 'drill-revision',
    number: 5,
    title: '퇴고 연습',
    instruction: '초고 문단을 붙여 넣고 불필요한 수식어, 어색한 대화, 개연성을 직접 수정해 보세요.',
    example: '목표: 초고 → 구조 수정 → 문장 수정 → 최종 교정 순서로 다듬기.',
    placeholder: '[고치기 전 문장]:\n\n[퇴고 후 문장]:\n\n[수정한 이유 (구조/어휘/호흡)]:',
    rubricChecklist: [
      '중복되는 조사나 습관적 부사("정말", "매우")를 덜어냈는가?',
      '대화문이 인물의 성격에 맞게 자연스럽게 읽히는가?',
      '장면 전환이나 사건의 연결에 어색한 비약이 없는가?',
    ],
    minChars: 60,
  },
];

export const DEBUT_PATHS: DebutPath[] = [
  {
    id: 'pure-lit',
    career: '순수문학 소설가',
    preparation: '단편 · 중편 · 장편소설 집필 및 합평',
    channels: '신춘문예, 문예지 신인상 (창비신인소설상, 문학동네소설상 등)',
  },
  {
    id: 'long-novel',
    career: '장편소설 작가',
    preparation: '완성 원고 또는 출판 기획서 준비',
    channels: '장편소설 공모전, 출판사 투고',
  },
  {
    id: 'genre-novel',
    career: '장르소설 작가',
    preparation: '장르 연구, 플롯 · 연재 구성 훈련',
    channels: '장르 공모전, 전문 플랫폼',
  },
  {
    id: 'web-novel',
    career: '웹소설 작가',
    preparation: '연재 주기, 회차별 전개, 독자 분석',
    channels: '웹소설 연재 플랫폼',
  },
  {
    id: 'indie-pub',
    career: '독립출판 작가',
    preparation: '원고 작성, 편집, 디자인, 제작',
    channels: '독립출판 및 직접 유통',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'month-1-2',
    period: '1~2개월',
    title: '국어 · 문학 기초 학습',
    description: '문법과 어휘, 독해력을 공부하고 다양한 단편소설을 읽는다.',
    goal: '작품 분석 노트 8편',
  },
  {
    id: 'month-3-4',
    period: '3~4개월',
    title: '소설 작법 학습',
    description: '인물 설정, 플롯, 시점, 갈등, 묘사, 대화문 작성법을 배운다.',
    goal: '짧은 이야기 4편 작성',
  },
  {
    id: 'month-5-6',
    period: '5~6개월',
    title: '첫 번째 소설 완성',
    description: '소재 선정부터 줄거리 구성, 초고 작성, 퇴고까지 전 과정을 경험한다.',
    goal: '단편소설 1편 완성',
  },
  {
    id: 'month-7-9',
    period: '7~9개월',
    title: '창작 능력 심화',
    description: '문예창작 강의를 듣거나 합평 모임에 참여해 작품을 개선한다.',
    goal: '추가 단편 1~2편 완성',
  },
  {
    id: 'month-10-12',
    period: '10~12개월',
    title: '작품 발표 준비',
    description: '완성 원고를 정리하고 적절한 공모전이나 출판 경로를 조사한다.',
    goal: '작품 포트폴리오 구축 및 투고 도전',
  },
];

export const ROUTINE_BLOCKS: RoutineBlock[] = [
  {
    id: 'routine-reading',
    label: '독서 및 작품 분석',
    minutes: 15,
    description: '짧은 단편이나 좋아하는 작가의 한 장면을 읽고 문장과 시점을 분석합니다.',
    tip: '인상 깊은 문장 1개와 그 이유를 짧게 메모해 두세요.',
  },
  {
    id: 'routine-vocab',
    label: '어휘 · 문장 공부',
    minutes: 10,
    description: '낯선 어휘의 뜻을 찾고 묘사 문장이나 대화문 2~3줄을 연습합니다.',
    tip: '추상적 감정보다 구체적인 사물과 동작 단어를 익히세요.',
  },
  {
    id: 'routine-writing',
    label: '소설 집필',
    minutes: 30,
    description: '고치려는 마음을 잠시 멈추고 오늘 정한 장면이나 초고를 이어 씁니다.',
    tip: '완벽한 첫 문장을 기다리지 말고 일단 끝까지 쓰는 것이 중요합니다.',
  },
  {
    id: 'routine-revision',
    label: '퇴고 및 집필 기록',
    minutes: 5,
    description: '방금 쓴 글을 빠르게 훑어보고 내일 이어 쓸 포인트를 기록합니다.',
    tip: '다음 날 바로 집필을 시작할 수 있도록 마지막 줄 힌트를 남기세요.',
  },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'chk-1', text: '소설 장르와 작가 목표 정하기', phase: '기초 준비' },
  { id: 'chk-2', text: '국어 문법 · 어휘 기초 공부하기', phase: '기초 준비' },
  { id: 'chk-3', text: 'KBS한국어능력시험 공부 여부 결정하기', phase: '기초 준비' },
  { id: 'chk-4', text: '한국문학과 세계문학 꾸준히 읽기', phase: '기초 준비' },
  { id: 'chk-5', text: '문학 작품 분석 노트 작성하기', phase: '작법 학습' },
  { id: 'chk-6', text: '문예창작 작법서 공부하기', phase: '작법 학습' },
  { id: 'chk-7', text: '인물과 플롯 설정 연습하기', phase: '작법 학습' },
  { id: 'chk-8', text: '매일 일정 시간 글쓰기', phase: '실제 집필' },
  { id: 'chk-9', text: '단편소설 첫 작품 완성하기', phase: '실제 집필' },
  { id: 'chk-10', text: '합평을 통한 피드백과 퇴고 진행하기', phase: '발표 준비' },
  { id: 'chk-11', text: '대표 작품 2~3편 정리하기', phase: '발표 준비' },
  { id: 'chk-12', text: '문학 공모전 또는 출판사 투고 도전하기', phase: '데뷔 도전' },
];

export const FINAL_OUTCOMES: FinalOutcome[] = [
  {
    id: 'outcome-knowledge',
    title: '문학적 기초 지식',
    description: '국어 능력, 문학 작품에 대한 이해, 문예창작 기법과 인문학적 지식.',
  },
  {
    id: 'outcome-manuscript',
    title: '완성된 창작 작품',
    description: '자신의 문장력, 구성력, 상상력, 작품 세계를 보여주는 소설 원고.',
  },
  {
    id: 'outcome-experience',
    title: '작품 발표 경험',
    description: '공모전 응모, 문예지 투고, 출판사 투고, 온라인 연재 등 독자에게 작품을 선보인 경험.',
  },
];

export const WRITER_BADGES: WriterBadge[] = [
  {
    id: 'badge-first-step',
    name: '첫 문장의 시작',
    conditionLabel: 'A–Z 중 1개 이상 완료',
    description: '소설가의 여정을 향해 첫 발걸음을 내디뎠습니다.',
    iconKey: 'seed',
  },
  {
    id: 'badge-foundation',
    name: '기초 체력 완비',
    conditionLabel: '1단계 A–F 모두 완료',
    description: '목표 설정부터 독서, 관찰, 집필 습관의 기초를 다졌습니다.',
    iconKey: 'compass',
  },
  {
    id: 'badge-architect',
    name: '서사 설계자',
    conditionLabel: '2단계 G–L 모두 완료',
    description: '장르와 인물, 갈등과 논리적 복선을 설계할 수 있습니다.',
    iconKey: 'eye',
  },
  {
    id: 'badge-first-drill',
    name: '실전 펜촉',
    conditionLabel: '글쓰기 훈련 2개 이상 작성',
    description: '이론을 넘어 직접 문장과 인물을 써 내려갔습니다.',
    iconKey: 'feather',
  },
  {
    id: 'badge-all-drills',
    name: '다섯 가지 연마',
    conditionLabel: '5대 글쓰기 훈련 모두 완료',
    description: '문장·인물·구성·분석·퇴고의 5대 핵심 훈련을 완주했습니다.',
    iconKey: 'book',
  },
  {
    id: 'badge-routine-hour',
    name: '하루 1시간 완주',
    conditionLabel: '하루 루틴 4개 블록 모두 완료',
    description: '독서, 어휘, 집필, 퇴고로 이어지는 60분 루틴을 완수했습니다.',
    iconKey: 'clock',
  },
  {
    id: 'badge-checklist-master',
    name: '데뷔 준비 완료',
    conditionLabel: '체크리스트 12개 모두 완료',
    description: '기초부터 포트폴리오, 투고 준비까지 모든 항목을 점검했습니다.',
    iconKey: 'check',
  },
  {
    id: 'badge-zenith',
    name: 'A to Z 마스터',
    conditionLabel: 'A–Z 26단계 모두 완료',
    description: '초보에서 전문 작가로 향하는 26개의 과정을 모두 완주했습니다.',
    iconKey: 'trophy',
  },
  {
    id: 'badge-peacemaker',
    name: '9번 중재자 각성',
    conditionLabel: '중재자 작가 챌린지 1개 이상 완료',
    description: '평화를 사랑하는 9번의 강점을 살리면서도 내면의 목소리를 꺼냈습니다.',
    iconKey: 'heart',
  },
  {
    id: 'badge-spark-writer',
    name: '글감 룰렛 도전자',
    conditionLabel: '랜덤 글감 창작 게임 1회 이상 완료',
    description: '즉흥 글감 조합을 받아 짧은 서사를 빛나는 문장으로 엮어냈습니다.',
    iconKey: 'sparkles',
  },
  {
    id: 'badge-persona-finder',
    name: '날개 균형 탐험가',
    conditionLabel: '9w8 vs 9w1 작가 성향 테스트 완료',
    description: '나만의 날개 성향과 전공 시너지 창작 스타일을 발견했습니다.',
    iconKey: 'target',
  },
  {
    id: 'badge-semester-ready',
    name: '진로 실행가',
    conditionLabel: '이번 학기 할 일 5개 모두 체크',
    description: '이력서 초안, 역량 학습, 교수님 상담 준비까지 모두 마쳤습니다.',
    iconKey: 'award',
  },
];
