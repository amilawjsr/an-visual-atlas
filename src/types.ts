export type SpecId =
  | 'IG1260'
  | 'IG1218'
  | 'IG1230'
  | 'IG1251'
  | 'IG1252'
  | 'IG1253'
  | 'IG1253A'
  | 'IG1253D'
  | 'TR290B'
  | 'TR292';

export type Difficulty = 'Foundation' | 'Architect' | 'Master';

export interface HistoryMilestone {
  year: string;
  actor: string;
  event: string;
}

export interface MemoryAnchor {
  palaceRoom: string;
  palaceVisual: string;
  feynmanAnalogy: string;
  mnemonicCode: string;
  mnemonicExpansion: string;
}

export interface BranchComparisonRow {
  label: string;
  values: string[];
}

export interface TopicBranch {
  id: string;
  stageId: string;
  title: string;
  subtitle: string;
  specRefs: string[];
  firstPrinciples: string;
  whyItExists: string;
  originHistory: HistoryMilestone[];
  keyTakeaways: string[];
  feynmanAnalogy: string;
  mnemonicHook?: string;
  codeOrFormula?: {
    title: string;
    language: 'turtle' | 'formula' | 'json' | 'flow';
    content: string;
  };
  comparisonTable?: {
    headers: string[];
    rows: BranchComparisonRow[];
  };
  visualDiagramType?: string;
}

export interface StageDefinition {
  id: string;
  index: number;
  dayNumber: 1 | 2 | 3;
  title: string;
  shortTitle: string;
  tagline: string;
  specs: SpecId[];
  color: string; // tailwind accent key: cyan, violet, emerald, amber, rose, sky, indigo, teal, orange, fuchsia
  mapPosition: { x: number; y: number }; // 0-1000 x 0-620 SVG atlas coords
  firstPrinciplesHook: string;
  problemBefore: string;
  breakthroughIdea: string;
  memoryAnchor: MemoryAnchor;
  diagramId:
    | 'origin-timeline'
    | 'three-layer-arch'
    | 'domain-ref-points'
    | 'closed-loop-ai'
    | 'levels-eval-sim'
    | 'intent-first-principles'
    | 'lifecycle-raci'
    | 'rdf-federation'
    | 'expectation-builder'
    | 'reporting-loop';
  branches: TopicBranch[];
}

export interface QuizQuestion {
  id: string;
  stageId: string;
  branchId?: string;
  specRef: string;
  difficulty: Difficulty;
  category: string;
  prompt: string;
  codeBlock?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  memoryTip: string;
}

export interface QuizSessionRecord {
  id: string;
  timestamp: number;
  mode: 'stage-gate' | 'branch-drill' | 'stage-drill' | 'fresh-mastery' | 'overall-exam' | 'spaced-recall';
  stageId?: string;
  branchId?: string;
  total: number;
  correct: number;
  scorePct: number;
}

export interface UserProgress {
  exploredStages: string[];
  completedStages: string[];
  exploredBranches: string[];
  masteredBranches: string[];
  answeredQuestionIds: string[];
  correctQuestionIds: string[];
  missedQuestionIds: string[];
  stageScores: Record<string, { bestPct: number; attempts: number; lastAnswered: number }>;
  branchScores: Record<string, { bestPct: number; attempts: number }>;
  quizHistory: QuizSessionRecord[];
  currentStageId: string;
  streakDays: number;
}
