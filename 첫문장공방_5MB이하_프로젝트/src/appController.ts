import {
  A_TO_Z_STEPS,
  CERTIFICATIONS,
  CHECKLIST_ITEMS,
  CORE_SKILLS,
  DEBUT_PATHS,
  FINAL_OUTCOMES,
  ROADMAP_PHASES,
  ROUTINE_BLOCKS,
  STAGE_GROUPS,
  STUDY_FIELDS,
  WRITER_BADGES,
  WRITER_RANKS,
  WRITING_DRILLS,
  type CoreSkill,
  type WriterBadge,
  type WriterRank,
} from './data/curriculum';
import {
  COMPETENCY_GUIDES,
  ENNEAGRAM_CORE,
  ENNEAGRAM_NODES,
  ENNEAGRAM_WRITER_MISSIONS,
  INTEREST_SCORES,
  PERSONA_QUIZ_QUESTIONS,
  PROMPT_SPARK_SLOTS,
  RECOMMENDED_JOBS,
  SEMESTER_TASKS,
  STUDENT_PROFILE,
  type EnneagramNodeDetail,
} from './data/reportData';

interface SparkEntry {
  id: string;
  comboLabel: string;
  text: string;
  createdAt: string;
}

interface ProgressState {
  completedLetters: string[];
  letterNotes: Record<string, string>;
  skillRatings: Record<string, number>;
  studiedFields: string[];
  checkedCerts: string[];
  drillSubmissions: Record<string, string>;
  completedDrills: string[];
  completedRoadmap: string[];
  completedRoutineBlocks: string[];
  routineSessionsCompleted: number;
  checklistDone: string[];
  completedEnneagramMissions: string[];
  enneagramMissionNotes: Record<string, string>;
  completedCompetencies: string[];
  completedSemesterTasks: string[];
  sparkHistory: SparkEntry[];
  personaQuizResult: '9w8' | '9w1' | '9' | null;
}

const STORAGE_KEY = 'munjang_academy_progress_v2';

const DEFAULT_STATE: ProgressState = {
  completedLetters: [],
  letterNotes: {},
  skillRatings: {},
  studiedFields: [],
  checkedCerts: [],
  drillSubmissions: {},
  completedDrills: [],
  completedRoadmap: [],
  completedRoutineBlocks: [],
  routineSessionsCompleted: 0,
  checklistDone: [],
  completedEnneagramMissions: [],
  enneagramMissionNotes: {},
  completedCompetencies: [],
  completedSemesterTasks: [],
  sparkHistory: [],
  personaQuizResult: null,
};

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadState(): ProgressState {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) || localStorage.getItem('munjang_academy_progress_v1');
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState(state: ProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

function computeMetrics(state: ProgressState) {
  const xpFromLetters = state.completedLetters.length * 30;
  const xpFromDrills = state.completedDrills.length * 60;
  const xpFromChecklist = state.checklistDone.length * 25;
  const xpFromRoutine =
    state.completedRoutineBlocks.length * 25 + state.routineSessionsCompleted * 40;
  const xpFromFields = state.studiedFields.length * 15;
  const xpFromRoadmap = state.completedRoadmap.length * 35;
  const xpFromEnneagram = state.completedEnneagramMissions.reduce((acc, id) => {
    const found = ENNEAGRAM_WRITER_MISSIONS.find((m) => m.id === id);
    return acc + (found ? found.xpReward : 40);
  }, 0);
  const xpFromCompetencies = state.completedCompetencies.length * 25;
  const xpFromSemester = state.completedSemesterTasks.length * 25;
  const xpFromSparks = state.sparkHistory.length * 50;
  const xpFromQuiz = state.personaQuizResult ? 45 : 0;

  const totalXp =
    xpFromLetters +
    xpFromDrills +
    xpFromChecklist +
    xpFromRoutine +
    xpFromFields +
    xpFromRoadmap +
    xpFromEnneagram +
    xpFromCompetencies +
    xpFromSemester +
    xpFromSparks +
    xpFromQuiz;

  let currentRank: WriterRank = WRITER_RANKS[0];
  let nextRank: WriterRank | null = WRITER_RANKS[1];
  for (let i = WRITER_RANKS.length - 1; i >= 0; i--) {
    if (totalXp >= WRITER_RANKS[i].minXp) {
      currentRank = WRITER_RANKS[i];
      nextRank = WRITER_RANKS[i + 1] ?? null;
      break;
    }
  }

  const levelProgressPercent = nextRank
    ? Math.min(
        100,
        Math.round(((totalXp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100)
      )
    : 100;

  const stage1Letters = A_TO_Z_STEPS.filter((s) => s.stageId === 1).map((s) => s.letter);
  const stage2Letters = A_TO_Z_STEPS.filter((s) => s.stageId === 2).map((s) => s.letter);

  const unlockedBadgeIds: string[] = [];
  if (state.completedLetters.length >= 1) unlockedBadgeIds.push('badge-first-step');
  if (stage1Letters.every((l) => state.completedLetters.includes(l))) {
    unlockedBadgeIds.push('badge-foundation');
  }
  if (stage2Letters.every((l) => state.completedLetters.includes(l))) {
    unlockedBadgeIds.push('badge-architect');
  }
  if (state.completedDrills.length >= 2) unlockedBadgeIds.push('badge-first-drill');
  if (state.completedDrills.length >= 5) unlockedBadgeIds.push('badge-all-drills');
  if (
    state.routineSessionsCompleted >= 1 ||
    state.completedRoutineBlocks.length >= ROUTINE_BLOCKS.length
  ) {
    unlockedBadgeIds.push('badge-routine-hour');
  }
  if (state.checklistDone.length >= 12) unlockedBadgeIds.push('badge-checklist-master');
  if (state.completedLetters.length >= 26) unlockedBadgeIds.push('badge-zenith');
  if (state.completedEnneagramMissions.length >= 1) unlockedBadgeIds.push('badge-peacemaker');
  if (state.sparkHistory.length >= 1) unlockedBadgeIds.push('badge-spark-writer');
  if (state.personaQuizResult !== null) unlockedBadgeIds.push('badge-persona-finder');
  if (state.completedSemesterTasks.length >= SEMESTER_TASKS.length) {
    unlockedBadgeIds.push('badge-semester-ready');
  }

  const unlockedBadges = WRITER_BADGES.filter((b) => unlockedBadgeIds.includes(b.id));

  return {
    totalXp,
    currentRank,
    nextRank,
    levelProgressPercent,
    unlockedBadgeIds,
    unlockedBadges,
  };
}

function getBadgeEmojiGlyph(key: WriterBadge['iconKey']): string {
  const paths: Record<WriterBadge['iconKey'], string> = {
    seed: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    feather: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  };
  return paths[key];
}

export function initWriterPlatform() {
  let state = loadState();
  let activeSection: 'overview' | 'enneagram' | 'academy' | 'practice' | 'career' = 'overview';
  let selectedNodeId: EnneagramNodeDetail['id'] = '9';
  let academySubTab: 'az' | 'skills' = 'az';
  let selectedStageId = 1;
  let selectedLetter = 'A';
  let skillCategoryFilter: '전체' | CoreSkill['category'] = '전체';
  let careerSubTab: 'report' | 'novelist' = 'report';

  // Practice mini-games & timer state
  let drawnPrompt = {
    genre: PROMPT_SPARK_SLOTS.genres[0],
    character: PROMPT_SPARK_SLOTS.characters[0],
    constraint: PROMPT_SPARK_SLOTS.constraints[0],
  };
  let sparkDraft = '';
  let sparkNotice = '';
  const quizAnswers: Record<string, '9w8' | '9w1' | '9'> = {};

  let activeBlockIdx = 0;
  let secondsLeft = ROUTINE_BLOCKS[0].minutes * 60;
  let isRunning = false;
  let timerHandle: number | null = null;

  let selectedDrillId = WRITING_DRILLS[0].id;
  const checkedRubrics: Record<string, boolean> = {};
  let drillNotice = '';
  let confirmReset = false;

  const updateAndSave = (mutator: (prev: ProgressState) => ProgressState) => {
    state = mutator(state);
    saveState(state);
    renderOverviewStats();
  };

  const navigateTo = (target: typeof activeSection) => {
    activeSection = target;
    document.querySelectorAll<HTMLElement>('.view-panel').forEach((panel) => {
      panel.classList.toggle('hidden', panel.id !== `view-${target}`);
    });
    document.querySelectorAll<HTMLButtonElement>('.nav-link').forEach((btn) => {
      const active = btn.dataset.navTarget === target;
      btn.className = `nav-link py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
        active
          ? 'border-emerald-700 text-slate-900 font-semibold'
          : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-emerald-300'
      }`;
    });
    document.querySelectorAll<HTMLButtonElement>('.nav-link-mobile').forEach((btn) => {
      const active = btn.dataset.navTarget === target;
      btn.className = `nav-link-mobile py-1.5 text-xs whitespace-nowrap shrink-0 border-b-2 ${
        active
          ? 'border-emerald-700 text-slate-900 font-semibold'
          : 'border-transparent text-slate-600 font-medium'
      }`;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.querySelectorAll<HTMLButtonElement>('[data-nav-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.navTarget as typeof activeSection;
      if (target) navigateTo(target);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-scroll-manual]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (activeSection !== 'overview') {
        navigateTo('overview');
      }
      window.setTimeout(() => {
        document.getElementById('user-manual')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-scroll-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.scrollTarget;
      if (!targetId) return;
      if (activeSection !== 'overview') {
        navigateTo('overview');
      }
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-faq-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const faqId = btn.dataset.faqToggle;
      if (!faqId) return;
      const answer = document.getElementById(faqId);
      const icon = document.querySelector(`[data-faq-icon="${faqId}"]`);
      if (!answer) return;
      const willOpen = answer.classList.contains('hidden');
      answer.classList.toggle('hidden', !willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (icon) icon.textContent = willOpen ? '−' : '+';
    });
  });

  function renderOverviewStats() {
    const metrics = computeMetrics(state);
    const elLevel = document.getElementById('stat-level');
    const elTitle = document.getElementById('stat-rank-title');
    const elDesc = document.getElementById('stat-rank-desc');
    const elXp = document.getElementById('stat-xp');
    const elBar = document.getElementById('stat-xp-bar');
    const elNext = document.getElementById('stat-xp-next');
    const elQuests = document.getElementById('stat-quests');
    const elBadgesCount = document.getElementById('stat-badges-count');
    const elLatestBadge = document.getElementById('stat-latest-badge');

    if (elLevel) elLevel.textContent = `Lv.${metrics.currentRank.level}`;
    if (elTitle) elTitle.textContent = metrics.currentRank.title;
    if (elDesc) elDesc.textContent = metrics.currentRank.description;
    if (elXp) elXp.textContent = `${metrics.totalXp.toLocaleString()} XP`;
    if (elBar) elBar.style.width = `${metrics.levelProgressPercent}%`;
    if (elNext) {
      elNext.textContent = metrics.nextRank
        ? `다음 '${metrics.nextRank.title}'까지 ${Math.max(0, metrics.nextRank.minXp - metrics.totalXp)} XP`
        : '최고 등급 달성';
    }
    if (elQuests) {
      elQuests.textContent = `${state.completedLetters.length}/26 · ${state.completedEnneagramMissions.length}/3`;
    }
    if (elBadgesCount) {
      elBadgesCount.textContent = `${metrics.unlockedBadges.length} / ${WRITER_BADGES.length}`;
    }
    if (elLatestBadge) {
      elLatestBadge.textContent =
        metrics.unlockedBadges.length > 0
          ? metrics.unlockedBadges[metrics.unlockedBadges.length - 1].name
          : '첫 배지에 도전하세요';
    }

    const elRankSummary = document.getElementById('overview-rank-summary');
    if (elRankSummary) {
      elRankSummary.textContent = `현재 Lv.${metrics.currentRank.level} · ${metrics.currentRank.title} · ${metrics.totalXp.toLocaleString()} XP`;
    }

    const elRankTable = document.getElementById('overview-rank-table');
    if (elRankTable) {
      elRankTable.innerHTML = WRITER_RANKS.map((r) => {
        const isCurrent = metrics.currentRank.level === r.level;
        const reached = metrics.currentRank.level > r.level;
        const isNext = metrics.nextRank?.level === r.level;
        const statusText = isCurrent
          ? '현재 등급'
          : reached
            ? '달성 완료'
            : isNext
              ? '다음 목표'
              : '도전 대기';
        const cardClass = isCurrent
          ? 'bg-emerald-50/75 border-emerald-700'
          : reached
            ? 'bg-white border-emerald-200'
            : 'bg-slate-50/70 border-slate-200';
        const statusClass = isCurrent
          ? 'text-emerald-800 font-semibold'
          : reached
            ? 'text-emerald-700 font-medium'
            : isNext
              ? 'text-violet-700 font-semibold'
              : 'text-slate-400';

        return `<div class="rounded-xl border p-4 flex flex-col justify-between space-y-3 ${cardClass}">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs font-mono tabular-nums">
              <span class="${isCurrent ? 'text-emerald-800 font-bold' : 'text-slate-600 font-semibold'}">Lv.${r.level}</span>
              <span class="text-slate-500">${r.minXp.toLocaleString()} XP+</span>
            </div>
            <p class="text-sm font-bold text-slate-900">${r.title}</p>
            <p class="text-xs text-slate-600 leading-relaxed">${r.description}</p>
          </div>
          <div class="pt-2 border-t border-slate-200/70 flex items-center justify-between text-xs">
            <span class="${statusClass}">${statusText}</span>
            <span class="font-mono tabular-nums text-slate-400">${r.minXp === 0 ? '시작' : `${r.minXp.toLocaleString()} XP`}</span>
          </div>
        </div>`;
      }).join('');
    }
  }

  // --- VIEW 2: ENNEAGRAM ---
  function renderEnneagram() {
    const NODE_COORDS: Record<EnneagramNodeDetail['id'], { x: number; y: number }> = {
      '9': { x: 180, y: 36 },
      '9w1': { x: 274, y: 68 },
      '3': { x: 304, y: 252 },
      '6': { x: 56, y: 252 },
      '9w8': { x: 86, y: 68 },
    };
    const COLOR_MAP: Record<string, { bg: string; border: string; text: string; hex: string }> = {
      emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-800', hex: '#059669' },
      rose: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-800', hex: '#E11D48' },
      violet: { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-800', hex: '#7C3AED' },
      amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', hex: '#D97706' },
      sky: { bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-800', hex: '#0284C7' },
    };

    const svg = document.getElementById('ennea-svg');
    if (svg) {
      const staticPts = [
        { label: '2', x: 321, y: 155 },
        { label: '4', x: 229, y: 315 },
        { label: '5', x: 131, y: 315 },
        { label: '7', x: 39, y: 155 },
      ]
        .map(
          (pt) =>
            `<circle cx="${pt.x}" cy="${pt.y}" r="14" fill="#F8FAFC" stroke="#CBD5E1"/><text x="${pt.x}" y="${pt.y + 4}" text-anchor="middle" font-size="11" fill="#94A3B8" font-weight="600">${pt.label}</text>`
        )
        .join('');

      const activeNodes = ENNEAGRAM_NODES.map((node) => {
        const pos = NODE_COORDS[node.id];
        const isSelected = node.id === selectedNodeId;
        const hex = COLOR_MAP[node.accentColor].hex;
        return `<g data-ennea-node="${node.id}" class="cursor-pointer">
          <circle cx="${pos.x}" cy="${pos.y}" r="${isSelected ? 26 : 21}" fill="${isSelected ? hex : '#FFFFFF'}" stroke="${hex}" stroke-width="${isSelected ? 3 : 2}"/>
          <text x="${pos.x}" y="${pos.y + 5}" text-anchor="middle" font-size="${node.number.length > 1 ? 12 : 15}" font-weight="700" fill="${isSelected ? '#FFFFFF' : hex}">${node.number}</text>
        </g>`;
      }).join('');

      svg.innerHTML = `
        <circle cx="180" cy="180" r="144" fill="none" stroke="#E2E8F0" stroke-width="2"/>
        <polygon points="180,36 304,252 56,252" fill="rgba(16,185,129,0.05)" stroke="#059669" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="180" y1="36" x2="86" y2="68" stroke="#E11D48" stroke-width="2.5"/>
        <line x1="180" y1="36" x2="274" y2="68" stroke="#7C3AED" stroke-width="2.5"/>
        <text x="255" y="148" font-size="11" fill="#D97706" font-weight="600">성장 → 3</text>
        <text x="58" y="148" font-size="11" fill="#0284C7" font-weight="600">스트레스 → 6</text>
        ${staticPts}
        ${activeNodes}
      `;
      svg.querySelectorAll<SVGGElement>('[data-ennea-node]').forEach((g) => {
        g.addEventListener('click', () => {
          selectedNodeId = g.dataset.enneaNode as EnneagramNodeDetail['id'];
          renderEnneagram();
        });
      });
    }

    const btnContainer = document.getElementById('ennea-node-buttons');
    if (btnContainer) {
      btnContainer.innerHTML = ENNEAGRAM_NODES.map((node) => {
        const active = node.id === selectedNodeId;
        return `<button type="button" data-ennea-btn="${node.id}" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
          active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
        }">${node.number} · ${node.title}</button>`;
      }).join('');
      btnContainer.querySelectorAll<HTMLButtonElement>('[data-ennea-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedNodeId = btn.dataset.enneaBtn as EnneagramNodeDetail['id'];
          renderEnneagram();
        });
      });
    }

    const detail = document.getElementById('ennea-node-detail');
    const selected = ENNEAGRAM_NODES.find((n) => n.id === selectedNodeId) ?? ENNEAGRAM_NODES[0];
    const c = COLOR_MAP[selected.accentColor];
    if (detail) {
      detail.innerHTML = `
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <p class="text-xs font-semibold ${c.text}">${selected.roleLabel}</p>
              <h4 class="mt-1 text-2xl font-bold text-slate-900">${selected.number}. ${selected.title} (${selected.english})</h4>
            </div>
            <span class="text-xs font-medium text-slate-500">${selected.keywords.join(' · ')}</span>
          </div>
          <p class="text-base text-slate-700 leading-relaxed">${selected.summary}</p>
          <div class="${c.bg} border ${c.border} rounded-xl p-5 space-y-2">
            <p class="text-xs font-bold ${c.text}">작가 창작에서 발현되는 강점</p>
            <p class="text-sm text-slate-800 leading-relaxed">${selected.writerStrength}</p>
          </div>
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
            <p class="text-xs font-bold text-slate-700">집필 실전 조언</p>
            <p class="text-sm text-slate-700 leading-relaxed">${selected.writerTip}</p>
          </div>
        </div>
      `;
    }

    const evEl = document.getElementById('ennea-evidence');
    const stEl = document.getElementById('ennea-story');
    if (evEl) evEl.textContent = ENNEAGRAM_CORE.evidenceSummary;
    if (stEl) stEl.textContent = ENNEAGRAM_CORE.narrativeStory;

    const advEl = document.getElementById('ennea-advice-grid');
    if (advEl) {
      advEl.innerHTML = `
        <div class="bg-white border border-emerald-200 rounded-2xl p-6 space-y-2.5">
          <p class="text-xs font-bold text-emerald-700">성장의 방향 (3번 성취가 흡수)</p>
          <p class="text-sm text-slate-700 leading-relaxed">${ENNEAGRAM_CORE.growthAdvice.direction}</p>
        </div>
        <div class="bg-white border border-amber-200 rounded-2xl p-6 space-y-2.5">
          <p class="text-xs font-bold text-amber-700">스트레스 신호</p>
          <p class="text-sm text-slate-700 leading-relaxed">${ENNEAGRAM_CORE.growthAdvice.stressSignal}</p>
        </div>
        <div class="bg-white border border-violet-200 rounded-2xl p-6 space-y-2.5">
          <p class="text-xs font-bold text-violet-700">실천 과제</p>
          <p class="text-sm text-slate-700 leading-relaxed">${ENNEAGRAM_CORE.growthAdvice.semesterQuest}</p>
        </div>
      `;
    }

    const scnEl = document.getElementById('ennea-scenes-grid');
    if (scnEl) {
      scnEl.innerHTML = ENNEAGRAM_CORE.scenes
        .map(
          (s) =>
            `<div class="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-2"><h4 class="text-base font-bold text-slate-900">${s.title}</h4><p class="text-sm text-slate-600 leading-relaxed">${s.description}</p></div>`
        )
        .join('');
    }

    const mHeading = document.getElementById('ennea-missions-heading');
    if (mHeading) {
      mHeading.textContent = `중재자 작가 성장 퀘스트 (${state.completedEnneagramMissions.length} / ${ENNEAGRAM_WRITER_MISSIONS.length} 완료)`;
    }
    const mGrid = document.getElementById('ennea-missions-grid');
    if (mGrid) {
      mGrid.innerHTML = ENNEAGRAM_WRITER_MISSIONS.map((m) => {
        const done = state.completedEnneagramMissions.includes(m.id);
        const note = escapeHtml(state.enneagramMissionNotes[m.id] || '');
        return `
          <div class="rounded-2xl border p-6 flex flex-col justify-between space-y-4 ${
            done ? 'bg-emerald-50/40 border-emerald-300' : 'bg-white border-slate-200'
          }">
            <div class="space-y-3">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-violet-700">${m.badgeTag}</span>
                <span class="font-mono tabular-nums font-semibold text-emerald-700">+${m.xpReward} XP</span>
              </div>
              <h4 class="text-base font-bold text-slate-900">${m.title}</h4>
              <p class="text-xs text-slate-600 leading-relaxed">${m.description}</p>
              <textarea data-mission-note="${m.id}" rows="4" placeholder="${escapeHtml(m.promptPlaceholder)}" class="w-full rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 resize-y">${note}</textarea>
            </div>
            <button type="button" data-mission-toggle="${m.id}" class="w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors ${
              done ? 'bg-emerald-700 text-white hover:bg-emerald-800' : 'bg-violet-700 text-white hover:bg-violet-800'
            }">${done ? '✓ 퀘스트 완료됨 (클릭 시 해제)' : `퀘스트 완료 (+${m.xpReward} XP)`}</button>
          </div>
        `;
      }).join('');

      mGrid.querySelectorAll<HTMLTextAreaElement>('[data-mission-note]').forEach((ta) => {
        ta.addEventListener('input', () => {
          const id = ta.dataset.missionNote!;
          updateAndSave((prev) => ({
            ...prev,
            enneagramMissionNotes: { ...prev.enneagramMissionNotes, [id]: ta.value },
          }));
        });
      });

      mGrid.querySelectorAll<HTMLButtonElement>('[data-mission-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.missionToggle!;
          updateAndSave((prev) => {
            const exists = prev.completedEnneagramMissions.includes(id);
            return {
              ...prev,
              completedEnneagramMissions: exists
                ? prev.completedEnneagramMissions.filter((x) => x !== id)
                : [...prev.completedEnneagramMissions, id],
            };
          });
          renderEnneagram();
          renderCareer();
        });
      });
    }
  }

  // --- VIEW 3: WRITER ACADEMY ---
  const tabAzBtn = document.getElementById('academy-tab-az');
  const tabSkillsBtn = document.getElementById('academy-tab-skills');
  const panelAz = document.getElementById('academy-panel-az');
  const panelSkills = document.getElementById('academy-panel-skills');

  const switchAcademyTab = (tab: 'az' | 'skills') => {
    academySubTab = tab;
    if (tabAzBtn && tabSkillsBtn && panelAz && panelSkills) {
      tabAzBtn.className = `px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
        tab === 'az' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:text-slate-900'
      }`;
      tabSkillsBtn.className = `px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
        tab === 'skills' ? 'bg-violet-700 text-white' : 'text-slate-600 hover:text-slate-900'
      }`;
      panelAz.classList.toggle('hidden', tab !== 'az');
      panelSkills.classList.toggle('hidden', tab !== 'skills');
    }
  };
  tabAzBtn?.addEventListener('click', () => switchAcademyTab('az'));
  tabSkillsBtn?.addEventListener('click', () => switchAcademyTab('skills'));

  function renderAcademy() {
    if (tabAzBtn) tabAzBtn.textContent = `A–Z 26단계 (${state.completedLetters.length}/26)`;

    const stageTabs = document.getElementById('az-stage-tabs');
    if (stageTabs) {
      stageTabs.innerHTML = STAGE_GROUPS.map((stage) => {
        const letters = A_TO_Z_STEPS.filter((s) => s.stageId === stage.id).map((s) => s.letter);
        const doneCount = letters.filter((l) => state.completedLetters.includes(l)).length;
        const active = stage.id === selectedStageId;
        return `<button type="button" data-stage-id="${stage.id}" class="px-3 py-2.5 rounded-lg text-left transition-colors ${
          active ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
        }">
          <div class="flex items-center justify-between text-xs font-mono tabular-nums">
            <span class="${active ? 'text-emerald-700 font-semibold' : 'text-slate-500'}">${stage.range}</span>
            <span class="text-slate-500">${doneCount}/${letters.length}</span>
          </div>
          <p class="mt-1 text-sm font-semibold truncate">${stage.title}</p>
        </button>`;
      }).join('');

      stageTabs.querySelectorAll<HTMLButtonElement>('[data-stage-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedStageId = Number(btn.dataset.stageId);
          const first = A_TO_Z_STEPS.find((s) => s.stageId === selectedStageId);
          if (first) selectedLetter = first.letter;
          renderAcademy();
        });
      });
    }

    const activeStage = STAGE_GROUPS.find((s) => s.id === selectedStageId) ?? STAGE_GROUPS[0];
    const banner = document.getElementById('az-stage-banner');
    if (banner) {
      banner.innerHTML = `
        <div class="sm:col-span-5 h-48 sm:h-auto bg-slate-100">
          <img src="${activeStage.imageUrl}" alt="${escapeHtml(activeStage.imageAlt)}" referrerpolicy="no-referrer" class="w-full h-full object-cover" />
        </div>
        <div class="sm:col-span-7 p-6 flex flex-col justify-center space-y-2">
          <p class="text-xs font-mono text-emerald-700 font-semibold">${activeStage.range} · 단계 가이드</p>
          <h3 class="text-xl font-bold text-slate-900">${activeStage.title}</h3>
          <p class="text-sm text-slate-600 leading-relaxed">${activeStage.subtitle}</p>
        </div>
      `;
    }

    const cardsEl = document.getElementById('az-letter-cards');
    const stageSteps = A_TO_Z_STEPS.filter((s) => s.stageId === selectedStageId);
    if (cardsEl) {
      cardsEl.innerHTML = stageSteps
        .map((step) => {
          const isSelected = step.letter === selectedLetter;
          const isDone = state.completedLetters.includes(step.letter);
          return `<button type="button" data-letter-pick="${step.letter}" class="p-4 rounded-xl border text-left transition-colors flex flex-col justify-between min-h-[112px] ${
            isSelected ? 'bg-emerald-50/80 border-emerald-600 text-slate-900' : 'bg-white border-slate-200 hover:border-slate-300 text-slate-900'
          }">
            <div class="flex items-center justify-between w-full">
              <span class="font-serif text-2xl font-bold ${isSelected ? 'text-emerald-700' : 'text-slate-900'}">${step.letter}</span>
              <span class="text-xs font-semibold ${isDone ? 'text-emerald-700' : 'text-slate-400'}">${isDone ? '✓ 완료' : '미완료'}</span>
            </div>
            <div class="mt-3">
              <p class="text-xs text-slate-500 font-medium truncate">${step.english}</p>
              <p class="text-sm font-bold text-slate-900 truncate">${step.korean}</p>
            </div>
          </button>`;
        })
        .join('');

      cardsEl.querySelectorAll<HTMLButtonElement>('[data-letter-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLetter = btn.dataset.letterPick!;
          renderAcademy();
        });
      });
    }

    const ribbon = document.getElementById('az-quick-ribbon');
    if (ribbon) {
      ribbon.innerHTML = A_TO_Z_STEPS.map((step) => {
        const isDone = state.completedLetters.includes(step.letter);
        const isSelected = step.letter === selectedLetter;
        return `<button type="button" data-ribbon-letter="${step.letter}" data-ribbon-stage="${step.stageId}" title="${step.letter}. ${step.korean}" class="w-8 h-8 rounded-md text-xs font-mono font-semibold transition-colors ${
          isSelected
            ? 'bg-emerald-700 text-white'
            : isDone
            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
        }">${step.letter}</button>`;
      }).join('');

      ribbon.querySelectorAll<HTMLButtonElement>('[data-ribbon-letter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLetter = btn.dataset.ribbonLetter!;
          selectedStageId = Number(btn.dataset.ribbonStage);
          renderAcademy();
        });
      });
    }

    const activeStep = A_TO_Z_STEPS.find((s) => s.letter === selectedLetter) ?? A_TO_Z_STEPS[0];
    const isLetterDone = state.completedLetters.includes(activeStep.letter);
    const savedNote = escapeHtml(state.letterNotes[activeStep.letter] || '');
    const questDetail = document.getElementById('az-quest-detail');
    if (questDetail) {
      questDetail.innerHTML = `
        <div class="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <p class="text-xs font-mono text-slate-500">${activeStep.stageId}단계 · Quest ${activeStep.letter}</p>
            <h3 class="mt-1 text-2xl font-bold text-slate-900">${activeStep.letter}. ${activeStep.english} — ${activeStep.korean}</h3>
          </div>
          <span class="text-xs font-semibold px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 ${
            isLetterDone ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-600'
          }">${isLetterDone ? '달성 완료 (+30 XP)' : '도전 중'}</span>
        </div>
        <div class="space-y-2">
          <h4 class="text-xs font-semibold text-slate-500">단계 핵심 내용</h4>
          <p class="text-base text-slate-800 leading-relaxed">${activeStep.description}</p>
        </div>
        <div class="bg-amber-50/70 border border-amber-200/80 rounded-xl p-4 space-y-2">
          <div class="text-xs font-semibold text-amber-800">실천 미니 미션</div>
          <p class="text-sm text-slate-800 leading-relaxed">${activeStep.mission}</p>
        </div>
        <div class="space-y-2">
          <label for="az-note-input" class="block text-xs font-semibold text-slate-700">나의 기록 메모</label>
          <textarea id="az-note-input" rows="4" placeholder="미션을 수행하며 떠오른 생각, 좋아하는 작가, 관찰 메모를 자유롭게 적어보세요." class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 resize-y">${savedNote}</textarea>
          <p id="az-note-status" class="text-xs text-slate-500">작성한 메모는 자동 저장됩니다.</p>
        </div>
        <div class="pt-2 border-t border-slate-100">
          <button type="button" id="az-toggle-done-btn" class="w-full py-3 px-4 rounded-xl text-sm font-semibold transition-colors ${
            isLetterDone ? 'bg-emerald-700 text-white hover:bg-emerald-800' : 'bg-violet-700 text-white hover:bg-violet-800'
          }">${isLetterDone ? '✓ 완료됨 (클릭하여 해제)' : `${activeStep.letter}단계 퀘스트 완료 (+30 XP)`}</button>
        </div>
      `;

      const noteInput = document.getElementById('az-note-input') as HTMLTextAreaElement | null;
      const noteStatus = document.getElementById('az-note-status');
      noteInput?.addEventListener('input', () => {
        updateAndSave((prev) => ({
          ...prev,
          letterNotes: { ...prev.letterNotes, [activeStep.letter]: noteInput.value },
        }));
        if (noteStatus) noteStatus.textContent = '메모가 저장되었습니다.';
      });

      document.getElementById('az-toggle-done-btn')?.addEventListener('click', () => {
        updateAndSave((prev) => {
          const exists = prev.completedLetters.includes(activeStep.letter);
          return {
            ...prev,
            completedLetters: exists
              ? prev.completedLetters.filter((l) => l !== activeStep.letter)
              : [...prev.completedLetters, activeStep.letter],
          };
        });
        renderAcademy();
        renderCareer();
      });
    }

    // Skills, Certs, Fields Panel
    if (panelSkills) {
      const filteredSkills =
        skillCategoryFilter === '전체'
          ? CORE_SKILLS
          : CORE_SKILLS.filter((s) => s.category === skillCategoryFilter);
      const ratedVals = Object.values(state.skillRatings).filter((v) => v > 0);
      const avgRating =
        ratedVals.length > 0
          ? (ratedVals.reduce((a, b) => a + b, 0) / ratedVals.length).toFixed(1)
          : '0.0';

      panelSkills.innerHTML = `
        <div class="space-y-6">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p class="text-xs font-medium text-slate-500">01 · 소설가가 되기 위해 필요한 핵심 능력</p>
              <h2 class="mt-1 text-2xl lg:text-3xl font-bold text-slate-900">13가지 작가 핵심 역량과 자기 진단</h2>
            </div>
            <div class="flex items-center gap-4 text-sm text-slate-600 font-mono tabular-nums">
              <span>진단 완료 ${ratedVals.length}/13</span>
              <span aria-hidden="true">·</span>
              <span>평균 숙련도 ${avgRating} / 5.0</span>
            </div>
          </div>
          <div class="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            ${(['전체', '표현 기초', '서사 설계', '사유와 완성'] as const)
              .map(
                (cat) =>
                  `<button type="button" data-skill-cat="${cat}" class="px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    skillCategoryFilter === cat ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }">${cat}</button>`
              )
              .join('')}
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                    <th class="py-3.5 px-5 whitespace-nowrap">핵심 능력</th>
                    <th class="py-3.5 px-5">필요한 이유</th>
                    <th class="py-3.5 px-5">구체적인 훈련</th>
                    <th class="py-3.5 px-5 whitespace-nowrap text-right">나의 현재 수준 (1–5)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  ${filteredSkills
                    .map((sk) => {
                      const rating = state.skillRatings[sk.id] || 0;
                      return `<tr class="hover:bg-slate-50/60">
                        <td class="py-4 px-5 whitespace-nowrap"><p class="font-bold text-slate-900">${sk.name}</p><p class="text-xs text-slate-500 mt-0.5">${sk.category}</p></td>
                        <td class="py-4 px-5 text-slate-700">${sk.reason}</td>
                        <td class="py-4 px-5 text-slate-600">${sk.training}</td>
                        <td class="py-4 px-5 text-right whitespace-nowrap">
                          <div class="inline-flex items-center gap-1">
                            ${[1, 2, 3, 4, 5]
                              .map(
                                (lv) =>
                                  `<button type="button" data-rate-skill="${sk.id}" data-rate-val="${lv}" class="w-7 h-7 rounded-md font-mono text-xs font-semibold tabular-nums ${
                                    rating >= lv ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                  }">${lv}</button>`
                              )
                              .join('')}
                          </div>
                        </td>
                      </tr>`;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <div class="border-b border-slate-200 pb-5">
            <p class="text-xs font-medium text-slate-500">02 · 소설가에게 도움이 되는 자격증</p>
            <h2 class="mt-1 text-2xl lg:text-3xl font-bold text-slate-900">자격증 취득 가이드 및 추천 우선순위</h2>
          </div>
          <div class="bg-slate-100/80 border border-slate-200 rounded-2xl p-6 text-sm text-slate-700 leading-relaxed">
            소설가는 국가자격증이 필수가 아닙니다. 한국어 기초가 부족하다면 <strong class="font-semibold text-slate-900">KBS한국어능력시험</strong>을 먼저 공부하고, 이후에는 <strong class="font-semibold text-slate-900">소설 창작 훈련에 집중</strong>하는 것을 추천합니다.
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${CERTIFICATIONS.map((cert) => {
              const checked = state.checkedCerts.includes(cert.id);
              return `<div class="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between gap-3">
                    <span class="text-xs font-medium text-emerald-700">${cert.priority}</span>
                    <button type="button" data-toggle-cert="${cert.id}" class="px-3 py-1.5 rounded-lg text-xs font-semibold ${
                      checked ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }">${checked ? '관심 목록에 담김' : '학습 계획에 담기'}</button>
                  </div>
                  <h3 class="text-lg font-bold text-slate-900">${cert.name}</h3>
                  <p class="text-sm text-slate-600"><strong class="text-slate-800">학습 내용:</strong> ${cert.content}</p>
                  <p class="text-sm text-slate-600"><strong class="text-slate-800">도움 되는 점:</strong> ${cert.benefit}</p>
                </div>
                ${cert.note ? `<p class="text-xs text-slate-500 pt-3 border-t border-slate-100">${cert.note}</p>` : ''}
              </div>`;
            }).join('')}
          </div>
        </div>

        <div class="space-y-6">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p class="text-xs font-medium text-slate-500">03 · 반드시 공부하면 좋은 분야</p>
              <h2 class="mt-1 text-2xl lg:text-3xl font-bold text-slate-900">작품의 깊이를 더하는 8가지 인문 · 창작 학문</h2>
            </div>
            <p class="text-xs font-mono tabular-nums text-slate-500">탐구 완료 ${state.studiedFields.length} / 8 (+15 XP)</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${STUDY_FIELDS.map((f) => {
              const studied = state.studiedFields.includes(f.id);
              return `<div class="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                  <h3 class="text-base font-bold text-slate-900">${f.name}</h3>
                  <p class="text-xs text-slate-500">${f.detail}</p>
                  <p class="text-sm text-slate-700 pt-1">${f.application}</p>
                </div>
                <button type="button" data-toggle-field="${f.id}" class="w-full py-2 px-3 rounded-lg text-xs font-semibold ${
                  studied ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }">${studied ? '✓ 학습 체크됨 (+15 XP)' : '공부 완료 표시'}</button>
              </div>`;
            }).join('')}
          </div>
        </div>
      `;

      panelSkills.querySelectorAll<HTMLButtonElement>('[data-skill-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          skillCategoryFilter = btn.dataset.skillCat as typeof skillCategoryFilter;
          renderAcademy();
        });
      });
      panelSkills.querySelectorAll<HTMLButtonElement>('[data-rate-skill]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.rateSkill!;
          const val = Number(btn.dataset.rateVal);
          updateAndSave((prev) => ({
            ...prev,
            skillRatings: { ...prev.skillRatings, [id]: val },
          }));
          renderAcademy();
        });
      });
      panelSkills.querySelectorAll<HTMLButtonElement>('[data-toggle-cert]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggleCert!;
          updateAndSave((prev) => ({
            ...prev,
            checkedCerts: prev.checkedCerts.includes(id)
              ? prev.checkedCerts.filter((x) => x !== id)
              : [...prev.checkedCerts, id],
          }));
          renderAcademy();
        });
      });
      panelSkills.querySelectorAll<HTMLButtonElement>('[data-toggle-field]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggleField!;
          updateAndSave((prev) => ({
            ...prev,
            studiedFields: prev.studiedFields.includes(id)
              ? prev.studiedFields.filter((x) => x !== id)
              : [...prev.studiedFields, id],
          }));
          renderAcademy();
        });
      });
    }
  }

  // --- VIEW 4: PRACTICE & MINI-GAMES ---
  function formatTimer(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderPractice() {
    const comboEl = document.getElementById('spark-combo-count');
    if (comboEl) comboEl.textContent = `즉흥 창작 콤보 ${state.sparkHistory.length}회 달성`;

    // Game 1: Spark Roulette
    const sparkBox = document.getElementById('spark-game-container');
    if (sparkBox) {
      sparkBox.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-xs font-semibold text-violet-700">GAME 01 · 랜덤 글감 뽑기</p>
            <h3 class="text-lg font-bold text-slate-900">즉흥 스토리 카드 조합하기 (+50 XP)</h3>
          </div>
          <button type="button" id="draw-prompt-btn" class="px-4 py-2 text-xs font-semibold text-white bg-violet-700 rounded-xl hover:bg-violet-800 transition-colors whitespace-nowrap shrink-0">새 글감 뽑기</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div class="bg-white border border-violet-200/80 rounded-xl p-4 space-y-1"><p class="text-xs font-semibold text-violet-700">장르</p><p class="text-sm font-bold text-slate-900">${drawnPrompt.genre}</p></div>
          <div class="bg-white border border-emerald-200/80 rounded-xl p-4 space-y-1"><p class="text-xs font-semibold text-emerald-700">주인공 설정</p><p class="text-sm font-bold text-slate-900">${drawnPrompt.character}</p></div>
          <div class="bg-white border border-amber-200/80 rounded-xl p-4 space-y-1"><p class="text-xs font-semibold text-amber-700">미션 조건</p><p class="text-sm font-bold text-slate-900">${drawnPrompt.constraint}</p></div>
        </div>
        <div class="space-y-2">
          <textarea id="spark-draft-input" rows="4" placeholder="뽑힌 세 가지 카드를 연결해 3~5문장의 첫 장면을 바로 써 보세요 (최소 15자 이상)." class="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-600 resize-y">${escapeHtml(sparkDraft)}</textarea>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span id="spark-char-status" class="text-xs text-slate-500">${sparkNotice || `현재 ${sparkDraft.trim().length}자 작성됨`}</span>
            <button type="button" id="submit-spark-btn" ${sparkDraft.trim().length < 15 ? 'disabled' : ''} class="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0">스토리 카드 완성 (+50 XP)</button>
          </div>
        </div>
        ${
          state.sparkHistory.length > 0
            ? `<div class="pt-3 border-t border-violet-100 space-y-2"><p class="text-xs font-semibold text-slate-600">최근 완성한 즉흥 문장</p><div class="space-y-2 max-h-36 overflow-y-auto pr-1">${state.sparkHistory
                .slice(0, 3)
                .map(
                  (e) =>
                    `<div class="bg-white border border-slate-200 rounded-lg p-3 text-xs space-y-1"><div class="flex items-center justify-between text-slate-500"><span class="font-semibold text-violet-700">${escapeHtml(e.comboLabel)}</span><span>${escapeHtml(e.createdAt)}</span></div><p class="text-slate-700 line-clamp-2">${escapeHtml(e.text)}</p></div>`
                )
                .join('')}</div></div>`
            : ''
        }
      `;

      document.getElementById('draw-prompt-btn')?.addEventListener('click', () => {
        const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
        drawnPrompt = {
          genre: pick(PROMPT_SPARK_SLOTS.genres),
          character: pick(PROMPT_SPARK_SLOTS.characters),
          constraint: pick(PROMPT_SPARK_SLOTS.constraints),
        };
        sparkNotice = '';
        renderPractice();
      });

      const sparkTa = document.getElementById('spark-draft-input') as HTMLTextAreaElement | null;
      const submitSparkBtn = document.getElementById('submit-spark-btn') as HTMLButtonElement | null;
      const sparkStatus = document.getElementById('spark-char-status');
      sparkTa?.addEventListener('input', () => {
        sparkDraft = sparkTa.value;
        if (submitSparkBtn) submitSparkBtn.disabled = sparkDraft.trim().length < 15;
        if (sparkStatus) sparkStatus.textContent = `현재 ${sparkDraft.trim().length}자 작성됨`;
      });

      submitSparkBtn?.addEventListener('click', () => {
        if (sparkDraft.trim().length < 15) return;
        const entry: SparkEntry = {
          id: `spark-${Date.now()}`,
          comboLabel: `${drawnPrompt.genre} · ${drawnPrompt.character}`,
          text: sparkDraft.trim(),
          createdAt: new Date().toLocaleDateString('ko-KR'),
        };
        updateAndSave((prev) => ({
          ...prev,
          sparkHistory: [entry, ...prev.sparkHistory].slice(0, 12),
        }));
        sparkDraft = '';
        sparkNotice = '오늘의 즉흥 창작 카드가 완료되었습니다 (+50 XP).';
        renderPractice();
        renderCareer();
      });
    }

    // Game 2: Persona Balance Quiz
    const quizBox = document.getElementById('persona-quiz-container');
    const RESULT_MAP = {
      '9w8': {
        title: '대담한 서사 개척자 (9w8 도전가 날개)',
        subtitle: '온화한 시선 속에 묵직한 추진력과 갈등 돌파력을 품은 스타일',
        advice: '팀 활동에서도 주저하지 말고 아이디어를 제안하고, 작품에서는 사회적 질문이나 선 굵은 사건을 과감히 밀어붙여 보세요.',
      },
      '9w1': {
        title: '치밀한 문장 장인 (9w1 개혁가 날개)',
        subtitle: '조화로운 감수성에 정확한 어휘와 정교한 구조미를 더하는 스타일',
        advice: '단어 선택과 복선 설계가 뛰어난 강점을 살리되, 초고 단계에서는 스스로에게 조금 너그러워져도 좋습니다.',
      },
      '9': {
        title: '다정한 공감 스토리텔러 (순수 9번 중재자)',
        subtitle: '모든 인물의 내면을 편견 없이 품고 독자의 마음을 어루만지는 스타일',
        advice: '섬세한 감정 묘사가 큰 무기입니다. 하루 1시간 루틴을 통해 자신의 목소리를 또렷하게 세우는 연습을 더해 보세요.',
      },
    };
    const allAnswered = PERSONA_QUIZ_QUESTIONS.every((q) => Boolean(quizAnswers[q.id]));
    if (quizBox) {
      quizBox.innerHTML = `
        <div class="space-y-1">
          <p class="text-xs font-semibold text-emerald-700">GAME 02 · 작가 성향 밸런스 퀴즈 (+45 XP)</p>
          <h3 class="text-lg font-bold text-slate-900">오늘 나의 창작 날개는 9w8 vs 9w1?</h3>
        </div>
        <div class="space-y-4">
          ${PERSONA_QUIZ_QUESTIONS.map(
            (q, idx) => `<div class="space-y-2">
              <p class="text-xs font-semibold text-slate-800">Q${idx + 1}. ${q.question}</p>
              <div class="space-y-1.5">
                ${q.options
                  .map((opt) => {
                    const sel = quizAnswers[q.id] === opt.trait;
                    return `<button type="button" data-quiz-q="${q.id}" data-quiz-trait="${opt.trait}" class="w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors ${
                      sel ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold' : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }">${opt.label}</button>`;
                  })
                  .join('')}
              </div>
            </div>`
          ).join('')}
        </div>
        <button type="button" id="complete-quiz-btn" ${!allAnswered ? 'disabled' : ''} class="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">${state.personaQuizResult ? '성향 결과 다시 계산하기' : '나의 작가 날개 확인하기 (+45 XP)'}</button>
        ${
          state.personaQuizResult
            ? `<div class="bg-gradient-to-br from-emerald-50 to-amber-50 border border-emerald-200 rounded-xl p-4 space-y-1.5">
                <p class="text-xs font-bold text-emerald-800">${RESULT_MAP[state.personaQuizResult].title}</p>
                <p class="text-xs font-medium text-slate-700">${RESULT_MAP[state.personaQuizResult].subtitle}</p>
                <p class="text-xs text-slate-600 leading-relaxed pt-1">${RESULT_MAP[state.personaQuizResult].advice}</p>
              </div>`
            : ''
        }
      `;

      quizBox.querySelectorAll<HTMLButtonElement>('[data-quiz-q]').forEach((btn) => {
        btn.addEventListener('click', () => {
          quizAnswers[btn.dataset.quizQ!] = btn.dataset.quizTrait as '9w8' | '9w1' | '9';
          renderPractice();
        });
      });

      document.getElementById('complete-quiz-btn')?.addEventListener('click', () => {
        const counts = { '9w8': 0, '9w1': 0, '9': 0 };
        Object.values(quizAnswers).forEach((t) => (counts[t] += 1));
        let winner: '9w8' | '9w1' | '9' = '9';
        if (counts['9w8'] >= counts['9w1'] && counts['9w8'] >= counts['9']) winner = '9w8';
        else if (counts['9w1'] >= counts['9w8'] && counts['9w1'] >= counts['9']) winner = '9w1';
        updateAndSave((prev) => ({ ...prev, personaQuizResult: winner }));
        renderPractice();
        renderCareer();
      });
    }

    // Routine Timer
    const routineSec = document.getElementById('routine-timer-section');
    const activeBlock = ROUTINE_BLOCKS[activeBlockIdx];
    const isBlockDone = state.completedRoutineBlocks.includes(activeBlock.id);
    const allRoutineDone = ROUTINE_BLOCKS.every((b) => state.completedRoutineBlocks.includes(b.id));
    const completedMinutes = state.completedRoutineBlocks.reduce((acc, id) => {
      const f = ROUTINE_BLOCKS.find((b) => b.id === id);
      return acc + (f ? f.minutes : 0);
    }, 0);

    if (routineSec) {
      routineSec.innerHTML = `
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p class="text-xs font-medium text-emerald-700">02 · 하루 1시간 실천 루틴 타이머</p>
            <h2 class="mt-1 text-2xl lg:text-3xl font-bold text-slate-900">매일 60분, 작가의 근육을 키우는 집필 루틴</h2>
          </div>
          <div class="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-600">
            <span>오늘 완료 ${state.completedRoutineBlocks.length} / 4</span>
            <span aria-hidden="true">·</span>
            <span>누적 60분 완주 ${state.routineSessionsCompleted}회</span>
          </div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div class="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-7 flex flex-col justify-between space-y-6">
            <div class="space-y-2">
              <p class="text-xs font-mono text-emerald-700 font-semibold">BLOCK 0${activeBlockIdx + 1} · ${activeBlock.minutes}분 집중</p>
              <h3 class="text-2xl font-bold text-slate-900">${activeBlock.label}</h3>
              <p class="text-sm text-slate-600 leading-relaxed">${activeBlock.description}</p>
            </div>
            <div class="py-6 border-y border-slate-100 flex flex-col items-center justify-center">
              <span id="routine-clock-display" class="font-mono tabular-nums text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900">${formatTimer(secondsLeft)}</span>
              <p class="mt-3 text-xs text-slate-500 text-center max-w-xs">${activeBlock.tip}</p>
            </div>
            <div class="space-y-3">
              <div class="flex items-center gap-2">
                <button type="button" id="routine-toggle-btn" class="flex-1 py-2.5 px-4 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors">${isRunning ? '일시정지' : '타이머 시작'}</button>
                <button type="button" id="routine-reset-btn" class="px-3.5 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors">초기화</button>
              </div>
              <button type="button" id="routine-complete-btn" ${isBlockDone ? 'disabled' : ''} class="w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors ${
                isBlockDone ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
              }">${isBlockDone ? '✓ 이 블록 완료됨 (+25 XP)' : '이 블록 완료 기록하기 (+25 XP)'}</button>
            </div>
          </div>
          <div class="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-bold text-slate-900">1시간 구성 (총 60분)</h3>
              ${allRoutineDone ? '<button type="button" id="routine-new-day-btn" class="text-xs font-semibold text-emerald-700 hover:underline">새 루틴 다시 시작하기</button>' : ''}
            </div>
            <div class="divide-y divide-slate-100">
              ${ROUTINE_BLOCKS.map((b, idx) => {
                const sel = idx === activeBlockIdx;
                const done = state.completedRoutineBlocks.includes(b.id);
                return `<button type="button" data-block-idx="${idx}" class="w-full py-4 px-4 text-left flex items-center justify-between gap-4 rounded-xl transition-colors ${sel ? 'bg-emerald-50/50' : 'hover:bg-slate-50/70'}">
                  <div class="space-y-1 min-w-0">
                    <div class="flex items-center gap-2 text-xs text-slate-500 font-mono tabular-nums"><span>0${idx + 1}</span><span>·</span><span>${b.minutes}분</span></div>
                    <p class="text-base font-bold text-slate-900 truncate">${b.label}</p>
                    <p class="text-xs text-slate-600 line-clamp-1">${b.description}</p>
                  </div>
                  <span class="shrink-0 text-xs font-semibold ${done ? 'text-emerald-700' : sel ? 'text-emerald-700' : 'text-slate-400'}">${done ? '✓ 완료' : sel ? '선택됨' : '대기'}</span>
                </button>`;
              }).join('')}
            </div>
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between text-xs text-slate-600">
              <span>4개 블록을 모두 완료하면 보너스 경험치 +40 XP가 지급됩니다.</span>
              <span class="font-mono tabular-nums font-semibold text-slate-900">${completedMinutes} / 60분</span>
            </div>
          </div>
        </div>
      `;

      const markBlockComplete = (blockId: string) => {
        updateAndSave((prev) => {
          if (prev.completedRoutineBlocks.includes(blockId)) return prev;
          const nextBlocks = [...prev.completedRoutineBlocks, blockId];
          const allDoneNow = ROUTINE_BLOCKS.every((b) => nextBlocks.includes(b.id));
          return {
            ...prev,
            completedRoutineBlocks: nextBlocks,
            routineSessionsCompleted: allDoneNow
              ? prev.routineSessionsCompleted + 1
              : prev.routineSessionsCompleted,
          };
        });
      };

      document.getElementById('routine-toggle-btn')?.addEventListener('click', () => {
        isRunning = !isRunning;
        if (isRunning) {
          timerHandle = window.setInterval(() => {
            if (secondsLeft <= 1) {
              if (timerHandle) window.clearInterval(timerHandle);
              timerHandle = null;
              isRunning = false;
              secondsLeft = 0;
              markBlockComplete(ROUTINE_BLOCKS[activeBlockIdx].id);
              renderPractice();
              renderCareer();
            } else {
              secondsLeft -= 1;
              const disp = document.getElementById('routine-clock-display');
              if (disp) disp.textContent = formatTimer(secondsLeft);
            }
          }, 1000);
        } else if (timerHandle) {
          window.clearInterval(timerHandle);
          timerHandle = null;
        }
        renderPractice();
      });

      document.getElementById('routine-reset-btn')?.addEventListener('click', () => {
        if (timerHandle) window.clearInterval(timerHandle);
        timerHandle = null;
        isRunning = false;
        secondsLeft = ROUTINE_BLOCKS[activeBlockIdx].minutes * 60;
        renderPractice();
      });

      document.getElementById('routine-complete-btn')?.addEventListener('click', () => {
        if (timerHandle) window.clearInterval(timerHandle);
        timerHandle = null;
        isRunning = false;
        markBlockComplete(activeBlock.id);
        renderPractice();
        renderCareer();
      });

      document.getElementById('routine-new-day-btn')?.addEventListener('click', () => {
        updateAndSave((prev) => ({ ...prev, completedRoutineBlocks: [] }));
        renderPractice();
      });

      routineSec.querySelectorAll<HTMLButtonElement>('[data-block-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (timerHandle) window.clearInterval(timerHandle);
          timerHandle = null;
          isRunning = false;
          activeBlockIdx = Number(btn.dataset.blockIdx);
          secondsLeft = ROUTINE_BLOCKS[activeBlockIdx].minutes * 60;
          renderPractice();
        });
      });
    }

    // 5 Writing Drills
    const drillsSec = document.getElementById('writing-drills-section');
    const activeDrill = WRITING_DRILLS.find((d) => d.id === selectedDrillId) ?? WRITING_DRILLS[0];
    const currentDrillText = state.drillSubmissions[activeDrill.id] || '';
    const charCount = currentDrillText.replace(/\s/g, '').length;

    if (drillsSec) {
      drillsSec.innerHTML = `
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p class="text-xs font-medium text-emerald-700">03 · 구체적인 글쓰기 훈련 방법</p>
            <h2 class="mt-1 text-2xl lg:text-3xl font-bold text-slate-900">5대 실전 글쓰기 훈련 작업실</h2>
          </div>
          <p class="text-xs font-mono tabular-nums text-slate-500">훈련 완료 ${state.completedDrills.length} / 5 (+60 XP)</p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 p-1.5 bg-slate-100 rounded-xl">
          ${WRITING_DRILLS.map((d) => {
            const act = d.id === activeDrill.id;
            const done = state.completedDrills.includes(d.id);
            return `<button type="button" data-drill-pick="${d.id}" class="px-3 py-2.5 rounded-lg text-left transition-colors ${act ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'}">
              <div class="flex items-center justify-between text-xs font-mono"><span>훈련 ${d.number}</span>${done ? '<span class="text-emerald-700">✓</span>' : ''}</div>
              <p class="mt-0.5 text-sm font-semibold truncate">${d.title}</p>
            </button>`;
          }).join('')}
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div class="space-y-2">
              <p class="text-xs font-mono text-violet-700 font-semibold">TRAINING 0${activeDrill.number}</p>
              <h3 class="text-xl font-bold text-slate-900">${activeDrill.title}</h3>
              <p class="text-sm text-slate-700 leading-relaxed">${activeDrill.instruction}</p>
            </div>
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
              <p class="text-xs font-semibold text-slate-500">연습 예시</p>
              <p class="text-sm text-slate-800 leading-relaxed">${activeDrill.example}</p>
            </div>
            <div class="space-y-3">
              <p class="text-xs font-semibold text-slate-700">자가 점검 루브릭</p>
              <div class="space-y-2">
                ${activeDrill.rubricChecklist
                  .map((item, idx) => {
                    const key = `${activeDrill.id}-${idx}`;
                    const chk = !!checkedRubrics[key];
                    return `<label class="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
                      <input type="checkbox" data-rubric-key="${key}" ${chk ? 'checked' : ''} class="mt-1 rounded border-slate-300 text-emerald-700"/>
                      <span class="${chk ? 'text-slate-400 line-through' : ''}">${item}</span>
                    </label>`;
                  })
                  .join('')}
              </div>
            </div>
          </div>
          <div class="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div class="flex items-center justify-between">
              <label for="drill-editor-input" class="text-sm font-bold text-slate-900">습작 노트</label>
              <span id="drill-char-count" class="text-xs font-mono tabular-nums text-slate-500">공백 제외 ${charCount}자 · 권장 ${activeDrill.minChars}자 이상</span>
            </div>
            <textarea id="drill-editor-input" rows="11" placeholder="${escapeHtml(activeDrill.placeholder)}" class="w-full rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-sm text-slate-900 leading-relaxed placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 resize-y">${escapeHtml(currentDrillText)}</textarea>
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <p id="drill-save-notice" class="text-xs text-slate-500">${drillNotice || '작성한 글은 브라우저에 안전하게 저장됩니다.'}</p>
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" id="drill-save-temp" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">임시 저장</button>
                <button type="button" id="drill-save-done" ${charCount < 15 ? 'disabled' : ''} class="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">${state.completedDrills.includes(activeDrill.id) ? '훈련 기록 업데이트' : '훈련 완료 및 저장 (+60 XP)'}</button>
              </div>
            </div>
          </div>
        </div>
      `;

      drillsSec.querySelectorAll<HTMLButtonElement>('[data-drill-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedDrillId = btn.dataset.drillPick!;
          drillNotice = '';
          renderPractice();
        });
      });

      drillsSec.querySelectorAll<HTMLInputElement>('[data-rubric-key]').forEach((cb) => {
        cb.addEventListener('change', () => {
          checkedRubrics[cb.dataset.rubricKey!] = cb.checked;
          renderPractice();
        });
      });

      const drillTa = document.getElementById('drill-editor-input') as HTMLTextAreaElement | null;
      const drillCountEl = document.getElementById('drill-char-count');
      const doneBtn = document.getElementById('drill-save-done') as HTMLButtonElement | null;
      drillTa?.addEventListener('input', () => {
        const len = drillTa.value.replace(/\s/g, '').length;
        if (drillCountEl) drillCountEl.textContent = `공백 제외 ${len}자 · 권장 ${activeDrill.minChars}자 이상`;
        if (doneBtn) doneBtn.disabled = len < 15;
      });

      document.getElementById('drill-save-temp')?.addEventListener('click', () => {
        const txt = drillTa?.value || '';
        updateAndSave((prev) => ({
          ...prev,
          drillSubmissions: { ...prev.drillSubmissions, [activeDrill.id]: txt },
        }));
        drillNotice = '작성한 초안이 임시 저장되었습니다.';
        renderPractice();
      });

      doneBtn?.addEventListener('click', () => {
        const txt = drillTa?.value || '';
        updateAndSave((prev) => ({
          ...prev,
          drillSubmissions: { ...prev.drillSubmissions, [activeDrill.id]: txt },
          completedDrills: prev.completedDrills.includes(activeDrill.id)
            ? prev.completedDrills
            : [...prev.completedDrills, activeDrill.id],
        }));
        drillNotice = '훈련이 완료 처리되었습니다 (+60 XP 반영).';
        renderPractice();
        renderCareer();
      });
    }
  }

  // --- VIEW 5: CAREER & ROADMAP ---
  const careerReportBtn = document.getElementById('career-tab-report');
  const careerNovelistBtn = document.getElementById('career-tab-novelist');
  const careerReportPanel = document.getElementById('career-panel-report');
  const careerNovelistPanel = document.getElementById('career-panel-novelist');

  const switchCareerTab = (tab: 'report' | 'novelist') => {
    careerSubTab = tab;
    if (careerReportBtn && careerNovelistBtn && careerReportPanel && careerNovelistPanel) {
      careerReportBtn.className = `px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
        tab === 'report' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:text-slate-900'
      }`;
      careerNovelistBtn.className = `px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
        tab === 'novelist' ? 'bg-violet-700 text-white' : 'text-slate-600 hover:text-slate-900'
      }`;
      careerReportPanel.classList.toggle('hidden', tab !== 'report');
      careerNovelistPanel.classList.toggle('hidden', tab !== 'novelist');
    }
  };
  careerReportBtn?.addEventListener('click', () => switchCareerTab('report'));
  careerNovelistBtn?.addEventListener('click', () => switchCareerTab('novelist'));

  function renderCareer() {
    const metrics = computeMetrics(state);

    if (careerReportPanel) {
      careerReportPanel.innerHTML = `
        <div class="space-y-6">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p class="text-xs font-medium text-emerald-700">직업흥미 ${STUDENT_PROFILE.interestCode}</p>
              <h3 class="mt-1 text-2xl font-bold text-slate-900">어떤 활동에 끌리는지 한눈에 보기</h3>
            </div>
            <p class="text-xs text-slate-500">국내 기준 점수가 없는 단축형이라 상대적 높낮이로 읽습니다.</p>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div class="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              ${INTEREST_SCORES.map((item) => {
                const pct = Math.round((item.score / item.maxScore) * 100);
                return `<div class="space-y-1.5">
                  <div class="flex items-center justify-between text-sm">
                    <div class="flex items-center gap-2">
                      <span class="font-bold ${item.isTop ? 'text-emerald-800' : 'text-slate-700'}">${item.label} (${item.code})</span>
                      <span class="text-xs text-slate-500">${item.description}</span>
                    </div>
                    <span class="font-mono tabular-nums text-xs font-semibold text-slate-900">${item.score}/${item.maxScore}</span>
                  </div>
                  <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full rounded-full ${item.isTop ? 'bg-gradient-to-r from-emerald-600 to-teal-500' : 'bg-slate-400'}" style="width:${pct}%"></div>
                  </div>
                </div>`;
              }).join('')}
            </div>
            <div class="lg:col-span-5 bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 space-y-4">
              <p class="text-xs font-semibold text-emerald-800">4. 성향 연계 진로 방향</p>
              <h4 class="text-lg font-bold text-slate-900">${STUDENT_PROFILE.majorTheme}</h4>
              <p class="text-sm text-slate-700 leading-relaxed">문학과 디지털 콘텐츠 창작에 관심을 둔 9번 중재자 유형은 평화롭고 조화로운 창작·협업 환경에서 강점을 발휘합니다. 특히 예술형(9/12)과 진취형(7/12)의 조합은 글쓰기와 기획 모두에 뛰어난 잠재력을 보여줍니다.</p>
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <div class="border-b border-slate-200 pb-4">
            <p class="text-xs font-medium text-emerald-700">추천 직무 01 – 03</p>
            <h3 class="mt-1 text-2xl font-bold text-slate-900">작가 · 방송작가 · 문화재보존원 직무 가이드</h3>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
            ${RECOMMENDED_JOBS.map(
              (job) => `<div class="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div class="space-y-4">
                  <div class="flex items-center justify-between text-xs"><span class="font-mono font-bold text-emerald-700">${job.rank}</span><span class="font-medium text-slate-500">${job.badgeLabel}</span></div>
                  <div><h4 class="text-xl font-bold text-slate-900">${job.title}</h4><p class="mt-1.5 text-sm text-slate-600 leading-relaxed">${job.summary}</p></div>
                  <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1"><p class="text-xs font-semibold text-slate-700">추천 근거</p><p class="text-xs text-slate-600 leading-relaxed">${job.reason}</p></div>
                  <div class="bg-amber-50/80 border border-amber-200/80 rounded-xl p-4 space-y-1"><p class="text-xs font-semibold text-amber-800">이런 경우라면 권하지 않아요</p><p class="text-xs text-slate-700 leading-relaxed">${job.caution}</p></div>
                </div>
                <div class="pt-3 border-t border-slate-100 space-y-2.5">
                  <p class="text-xs font-semibold text-emerald-700">${job.fitLabel}</p>
                  <div class="flex flex-wrap gap-1.5">
                    ${job.jobLinks.map((l) => `<a href="${l.url}" target="_blank" rel="noreferrer" class="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200">${l.label} ↗</a>`).join('')}
                    <a href="${job.videoUrl}" target="_blank" rel="noreferrer" class="px-2.5 py-1 text-xs font-medium text-rose-800 bg-rose-50 rounded-md hover:bg-rose-100">현직자 영상 ↗</a>
                  </div>
                </div>
              </div>`
            ).join('')}
          </div>
        </div>

        <div class="space-y-6">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p class="text-xs font-medium text-emerald-700">5. 역량 개발 가이드</p>
              <h3 class="mt-1 text-2xl font-bold text-slate-900">먼저 쌓으면 좋은 4가지 핵심 역량</h3>
            </div>
            <p class="text-xs font-mono tabular-nums text-slate-500">학습 시작 체크 ${state.completedCompetencies.length} / 4 (+25 XP)</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${COMPETENCY_GUIDES.map((comp) => {
              const done = state.completedCompetencies.includes(comp.id);
              return `<div class="rounded-2xl border p-6 flex flex-col justify-between space-y-5 ${done ? 'bg-emerald-50/40 border-emerald-300' : 'bg-white border-slate-200'}">
                <div class="space-y-3">
                  <div class="flex items-center justify-between text-xs"><span class="text-slate-500">${comp.sourceLabel} · ${comp.goal}</span><span class="font-semibold ${comp.priority === '우선순위 높음' ? 'text-rose-700' : 'text-amber-700'}">${comp.priority}</span></div>
                  <h4 class="text-xl font-bold text-slate-900">${comp.title}</h4>
                  <p class="text-sm text-slate-600 leading-relaxed">${comp.description}</p>
                  <div class="space-y-2 pt-2">
                    <div class="flex flex-wrap items-center gap-1.5 text-xs"><span class="font-semibold text-slate-500 mr-1">강의</span>${comp.courses.map((c) => `<a href="${c.url}" target="_blank" rel="noreferrer" class="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md hover:bg-slate-200">${c.label} ↗</a>`).join('')}</div>
                    <div class="flex flex-wrap items-center gap-1.5 text-xs"><span class="font-semibold text-slate-500 mr-1">도서</span>${comp.books.map((b) => `<a href="${b.url}" target="_blank" rel="noreferrer" class="px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-md hover:bg-emerald-100">${b.label} ↗</a>`).join('')}</div>
                  </div>
                </div>
                <button type="button" data-toggle-comp="${comp.id}" class="w-full py-2.5 px-4 rounded-xl text-xs font-semibold ${done ? 'bg-emerald-700 text-white hover:bg-emerald-800' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}">${done ? '✓ 학습 완료 체크됨 (+25 XP)' : '이 역량 학습 시작 체크 (+25 XP)'}</button>
              </div>`;
            }).join('')}
          </div>
        </div>

        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p class="text-xs font-medium text-emerald-700">담 · 실행 계획</p>
              <h3 class="mt-1 text-2xl font-bold text-slate-900">이번 주 · 이번 학기 할 일 (${state.completedSemesterTasks.length} / ${SEMESTER_TASKS.length})</h3>
            </div>
            <button type="button" id="copy-semester-btn" class="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0">할 일 복사</button>
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
            ${SEMESTER_TASKS.map((t) => {
              const done = state.completedSemesterTasks.includes(t.id);
              return `<button type="button" data-toggle-sem="${t.id}" class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70">
                <div class="flex items-center gap-3.5 min-w-0">
                  <span class="w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${done ? 'bg-emerald-700 border-emerald-700 text-white' : 'bg-white border-slate-300 text-transparent'}">✓</span>
                  <span class="text-sm font-medium ${done ? 'text-slate-400 line-through' : 'text-slate-900'}">${t.text}</span>
                </div>
                <span class="text-xs font-mono tabular-nums text-slate-500 shrink-0">${done ? '완료 +25 XP' : '대기'}</span>
              </button>`;
            }).join('')}
          </div>
        </div>
      `;

      careerReportPanel.querySelectorAll<HTMLButtonElement>('[data-toggle-comp]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggleComp!;
          updateAndSave((prev) => ({
            ...prev,
            completedCompetencies: prev.completedCompetencies.includes(id)
              ? prev.completedCompetencies.filter((x) => x !== id)
              : [...prev.completedCompetencies, id],
          }));
          renderCareer();
        });
      });

      careerReportPanel.querySelectorAll<HTMLButtonElement>('[data-toggle-sem]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggleSem!;
          updateAndSave((prev) => ({
            ...prev,
            completedSemesterTasks: prev.completedSemesterTasks.includes(id)
              ? prev.completedSemesterTasks.filter((x) => x !== id)
              : [...prev.completedSemesterTasks, id],
          }));
          renderCareer();
        });
      });

      document.getElementById('copy-semester-btn')?.addEventListener('click', async () => {
        const lines = [
          `[예비 작가 실행 계획: ${state.completedSemesterTasks.length}/${SEMESTER_TASKS.length}]`,
          ...SEMESTER_TASKS.map((t) => `${state.completedSemesterTasks.includes(t.id) ? '[x]' : '[ ]'} ${t.text}`),
        ].join('\n');
        try {
          await navigator.clipboard.writeText(lines);
          const b = document.getElementById('copy-semester-btn');
          if (b) {
            b.textContent = '복사됨';
            window.setTimeout(() => (b.textContent = '할 일 복사'), 2000);
          }
        } catch {
          // Ignore
        }
      });
    }

    if (careerNovelistPanel) {
      careerNovelistPanel.innerHTML = `
        <div class="space-y-6">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p class="text-xs font-medium text-slate-500">01 · 소설가 준비 1년 로드맵</p>
              <h2 class="mt-1 text-2xl lg:text-3xl font-bold text-slate-900">기초부터 첫 투고까지, 12개월 성장 마일스톤</h2>
            </div>
            <p class="text-xs font-mono tabular-nums text-slate-500">마일스톤 달성 ${state.completedRoadmap.length} / 5 (+35 XP)</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
            ${ROADMAP_PHASES.map((p, idx) => {
              const done = state.completedRoadmap.includes(p.id);
              return `<div class="rounded-2xl border p-5 flex flex-col justify-between space-y-5 ${done ? 'bg-emerald-50/40 border-emerald-300' : 'bg-white border-slate-200'}">
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between text-xs font-mono tabular-nums"><span class="font-semibold text-emerald-700">${p.period}</span><span class="text-slate-400">0${idx + 1}</span></div>
                  <h3 class="text-base font-bold text-slate-900">${p.title}</h3>
                  <p class="text-xs text-slate-600 leading-relaxed">${p.description}</p>
                </div>
                <div class="space-y-3 pt-3 border-t border-slate-100">
                  <div><p class="text-xs text-slate-400">핵심 목표</p><p class="text-xs font-semibold text-slate-900 mt-0.5">${p.goal}</p></div>
                  <button type="button" data-toggle-road="${p.id}" class="w-full py-2 px-3 rounded-lg text-xs font-semibold ${done ? 'bg-emerald-700 text-white hover:bg-emerald-800' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">${done ? '✓ 달성 완료' : '단계 완료'}</button>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>

        <div class="space-y-6">
          <div class="border-b border-slate-200 pb-5">
            <p class="text-xs font-medium text-slate-500">02 · 소설가 데뷔 방법 &amp; 최종 결과물</p>
            <h2 class="mt-1 text-2xl lg:text-3xl font-bold text-slate-900">문학상 · 공모전 · 출판 투고 · 온라인 연재 진로</h2>
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead><tr class="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600"><th class="py-3.5 px-5 whitespace-nowrap">진로</th><th class="py-3.5 px-5">준비 방법</th><th class="py-3.5 px-5">대표적인 경로</th></tr></thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  ${DEBUT_PATHS.map((d) => `<tr><td class="py-4 px-5 font-bold text-slate-900 whitespace-nowrap">${d.career}</td><td class="py-4 px-5 text-slate-700">${d.preparation}</td><td class="py-4 px-5 text-slate-600">${d.channels}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            ${FINAL_OUTCOMES.map((o, idx) => `<div class="bg-white border border-slate-200 rounded-2xl p-6 space-y-2"><p class="text-xs font-mono text-emerald-700 font-semibold">0${idx + 1}</p><h3 class="text-lg font-bold text-slate-900">${o.title}</h3><p class="text-sm text-slate-600 leading-relaxed">${o.description}</p></div>`).join('')}
          </div>
        </div>

        <div class="space-y-6">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p class="text-xs font-medium text-slate-500">03 · 작가 준비 체크리스트</p>
              <h2 class="mt-1 text-2xl lg:text-3xl font-bold text-slate-900">나의 소설가 준비 현황 (${state.checklistDone.length} / 12 완료)</h2>
            </div>
            <button type="button" id="copy-checklist-btn" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 whitespace-nowrap shrink-0">체크리스트 복사</button>
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100">
            ${CHECKLIST_ITEMS.map((item, idx) => {
              const done = state.checklistDone.includes(item.id);
              return `<button type="button" data-toggle-chk="${item.id}" class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70">
                <div class="flex items-center gap-4 min-w-0">
                  <span class="w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${done ? 'bg-emerald-700 border-emerald-700 text-white' : 'bg-white border-slate-300 text-transparent'}">✓</span>
                  <div class="min-w-0"><p class="text-sm font-medium ${done ? 'text-slate-400 line-through' : 'text-slate-900'}">${item.text}</p><p class="text-xs text-slate-500 mt-0.5">${String(idx + 1).padStart(2, '0')} · ${item.phase}</p></div>
                </div>
                <span class="text-xs font-mono tabular-nums text-slate-500 shrink-0">${done ? '완료 +25 XP' : '미완료'}</span>
              </button>`;
            }).join('')}
          </div>
        </div>

        <div class="space-y-6">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p class="text-xs font-medium text-slate-500">04 · 성취 배지와 작가 등급</p>
              <h2 class="mt-1 text-2xl lg:text-3xl font-bold text-slate-900">작가 공방 배지 보관함 (${metrics.unlockedBadgeIds.length} / ${WRITER_BADGES.length} 달성)</h2>
            </div>
            <p class="text-xs font-mono tabular-nums text-slate-500">누적 ${metrics.totalXp.toLocaleString()} XP · Lv.${metrics.currentRank.level}</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${WRITER_BADGES.map((b) => {
              const unlocked = metrics.unlockedBadgeIds.includes(b.id);
              return `<div class="rounded-2xl border p-5 flex flex-col justify-between space-y-4 ${unlocked ? 'bg-gradient-to-br from-emerald-50/70 via-white to-amber-50/50 border-emerald-300' : 'bg-slate-50/70 border-slate-200 text-slate-500'}">
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <div class="w-11 h-11 rounded-xl flex items-center justify-center ${unlocked ? 'bg-emerald-100 border border-emerald-200 text-emerald-700' : 'bg-slate-100 text-slate-400'}">
                      <svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${getBadgeEmojiGlyph(b.iconKey)}</svg>
                    </div>
                    <span class="text-xs font-semibold ${unlocked ? 'text-emerald-700' : 'text-slate-400'}">${unlocked ? '달성 완료' : '미달성'}</span>
                  </div>
                  <div><h3 class="text-base font-bold text-slate-900">${b.name}</h3><p class="text-xs text-slate-600 mt-1 leading-relaxed">${b.description}</p></div>
                </div>
                <p class="text-xs text-slate-500 pt-2 border-t border-slate-100">조건: ${b.conditionLabel}</p>
              </div>`;
            }).join('')}
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 class="text-base font-bold text-slate-900">작가 성장 등급표</h3>
            <div class="grid grid-cols-1 sm:grid-cols-5 gap-3">
              ${WRITER_RANKS.map((r) => {
                const isCurrent = metrics.currentRank.level === r.level;
                const reached = metrics.currentRank.level >= r.level;
                return `<div class="rounded-xl border p-4 space-y-1.5 ${isCurrent ? 'bg-emerald-50/70 border-emerald-700' : reached ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-200 opacity-75'}">
                  <div class="flex items-center justify-between text-xs font-mono tabular-nums"><span class="${isCurrent ? 'text-emerald-700 font-semibold' : 'text-slate-500'}">Lv.${r.level}</span><span class="text-slate-500">${r.minXp} XP+</span></div>
                  <p class="text-sm font-bold text-slate-900">${r.title}</p>
                  <p class="text-xs text-slate-600 leading-relaxed">${r.description}</p>
                </div>`;
              }).join('')}
            </div>
          </div>

          <div class="flex items-center justify-between bg-white border border-slate-200 rounded-xl p-4">
            <p class="text-xs text-slate-500">모든 학습 체크, 습작 노트, 경험치는 현재 브라우저에 저장됩니다.</p>
            ${
              !confirmReset
                ? '<button type="button" id="ask-reset-btn" class="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700">기록 초기화</button>'
                : '<div class="flex items-center gap-2"><button type="button" id="confirm-reset-btn" class="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">정말 초기화</button><button type="button" id="cancel-reset-btn" class="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200">취소</button></div>'
            }
          </div>
        </div>
      `;

      careerNovelistPanel.querySelectorAll<HTMLButtonElement>('[data-toggle-road]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggleRoad!;
          updateAndSave((prev) => ({
            ...prev,
            completedRoadmap: prev.completedRoadmap.includes(id)
              ? prev.completedRoadmap.filter((x) => x !== id)
              : [...prev.completedRoadmap, id],
          }));
          renderCareer();
        });
      });

      careerNovelistPanel.querySelectorAll<HTMLButtonElement>('[data-toggle-chk]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggleChk!;
          updateAndSave((prev) => ({
            ...prev,
            checklistDone: prev.checklistDone.includes(id)
              ? prev.checklistDone.filter((x) => x !== id)
              : [...prev.checklistDone, id],
          }));
          renderCareer();
        });
      });

      document.getElementById('copy-checklist-btn')?.addEventListener('click', async () => {
        const lines = [
          `[나의 소설가 준비 현황: ${state.checklistDone.length} / ${CHECKLIST_ITEMS.length} 완료]`,
          '',
          ...CHECKLIST_ITEMS.map((c) => `${state.checklistDone.includes(c.id) ? '[x]' : '[ ]'} ${c.text}`),
        ].join('\n');
        try {
          await navigator.clipboard.writeText(lines);
          const b = document.getElementById('copy-checklist-btn');
          if (b) {
            b.textContent = '클립보드에 복사됨';
            window.setTimeout(() => (b.textContent = '체크리스트 복사'), 2500);
          }
        } catch {
          // Ignore
        }
      });

      document.getElementById('ask-reset-btn')?.addEventListener('click', () => {
        confirmReset = true;
        renderCareer();
      });
      document.getElementById('cancel-reset-btn')?.addEventListener('click', () => {
        confirmReset = false;
        renderCareer();
      });
      document.getElementById('confirm-reset-btn')?.addEventListener('click', () => {
        confirmReset = false;
        state = { ...DEFAULT_STATE };
        try {
          localStorage.removeItem(STORAGE_KEY);
          localStorage.removeItem('munjang_academy_progress_v1');
        } catch {
          // Ignore
        }
        renderOverviewStats();
        renderEnneagram();
        renderAcademy();
        renderPractice();
        renderCareer();
      });
    }
  }

  // Initial render
  renderOverviewStats();
  renderEnneagram();
  renderAcademy();
  renderPractice();
  renderCareer();
}
