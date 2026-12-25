import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Brain,
  Compass,
  Database,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { STAGES } from './data/stages';
import { generateAdaptiveQuiz, getBankStats } from './data/quizEngine';
import { QuizQuestion, UserProgress } from './types';
import { ExplorationAtlas } from './components/ExplorationAtlas';
import { StageWorkspace } from './components/StageWorkspace';
import { QuestionBankExplorer } from './components/QuestionBankExplorer';
import { MemoryPalaceView } from './components/MemoryPalaceView';
import { QuizEngineModal } from './components/QuizEngineModal';

const STORAGE_KEY = 'an_visual_atlas_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  exploredStages: ['stage-0'],
  completedStages: [],
  exploredBranches: [],
  masteredBranches: [],
  answeredQuestionIds: [],
  correctQuestionIds: [],
  missedQuestionIds: [],
  stageScores: {},
  branchScores: {},
  quizHistory: [],
  currentStageId: 'stage-0',
  streakDays: 1,
};

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

type ActiveTab = 'atlas' | 'journey' | 'bank' | 'palace';

interface ActiveQuizSession {
  title: string;
  mode: 'stage-gate' | 'branch-drill' | 'stage-drill' | 'fresh-mastery' | 'overall-exam' | 'spaced-recall';
  stageId?: string;
  branchId?: string;
  nextStageId?: string;
  count: number;
  questions: QuizQuestion[];
  recallCount: number;
}

export function App() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [tab, setTab] = useState<ActiveTab>('atlas');
  const [activeStageId, setActiveStageId] = useState<string>(progress.currentStageId || 'stage-0');
  const [initialBranchId, setInitialBranchId] = useState<string | undefined>(undefined);
  const [quizSession, setQuizSession] = useState<ActiveQuizSession | null>(null);

  const bankStats = getBankStats();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [tab]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const selectStage = (stageId: string, branchId?: string) => {
    setActiveStageId(stageId);
    setInitialBranchId(branchId);
    setTab('journey');
    setProgress((prev) => ({
      ...prev,
      currentStageId: stageId,
      exploredStages: prev.exploredStages.includes(stageId)
        ? prev.exploredStages
        : [...prev.exploredStages, stageId],
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markBranchExplored = (branchId: string) => {
    setProgress((prev) =>
      prev.exploredBranches.includes(branchId)
        ? prev
        : { ...prev, exploredBranches: [...prev.exploredBranches, branchId] }
    );
  };

  const launchQuiz = (opts: {
    mode: ActiveQuizSession['mode'];
    stageId?: string;
    branchId?: string;
    count: number;
    title: string;
    nextStageId?: string;
  }) => {
    const { questions, recallCount } = generateAdaptiveQuiz({
      mode: opts.mode,
      stageId: opts.stageId,
      branchId: opts.branchId,
      count: opts.count,
      answeredIds: progress.answeredQuestionIds,
      missedIds: progress.missedQuestionIds,
      exploredStageIds: progress.exploredStages,
      seed: Date.now() + Math.floor(Math.random() * 100000),
    });
    setQuizSession({ ...opts, questions, recallCount });
  };

  const recordAnswer = (questionId: string, correct: boolean) => {
    setProgress((prev) => {
      const answered = prev.answeredQuestionIds.includes(questionId)
        ? prev.answeredQuestionIds
        : [...prev.answeredQuestionIds, questionId];
      const correctIds = correct
        ? prev.correctQuestionIds.includes(questionId)
          ? prev.correctQuestionIds
          : [...prev.correctQuestionIds, questionId]
        : prev.correctQuestionIds;
      const missedIds = correct
        ? prev.missedQuestionIds.filter((id) => id !== questionId)
        : prev.missedQuestionIds.includes(questionId)
        ? prev.missedQuestionIds
        : [...prev.missedQuestionIds, questionId];
      return {
        ...prev,
        answeredQuestionIds: answered,
        correctQuestionIds: correctIds,
        missedQuestionIds: missedIds,
      };
    });
  };

  const completeQuizSession = (summary: {
    mode: ActiveQuizSession['mode'];
    stageId?: string;
    branchId?: string;
    total: number;
    correct: number;
    scorePct: number;
  }) => {
    setProgress((prev) => {
      const nextStageScores = { ...prev.stageScores };
      const nextCompleted = [...prev.completedStages];
      if (summary.stageId) {
        const cur = nextStageScores[summary.stageId];
        nextStageScores[summary.stageId] = {
          bestPct: Math.max(cur?.bestPct || 0, summary.scorePct),
          attempts: (cur?.attempts || 0) + 1,
          lastAnswered: Date.now(),
        };
        if (summary.scorePct >= 60 && !nextCompleted.includes(summary.stageId)) {
          nextCompleted.push(summary.stageId);
        }
      }

      const nextBranchScores = { ...prev.branchScores };
      const nextMasteredBranches = [...prev.masteredBranches];
      if (summary.branchId) {
        const curB = nextBranchScores[summary.branchId];
        nextBranchScores[summary.branchId] = {
          bestPct: Math.max(curB?.bestPct || 0, summary.scorePct),
          attempts: (curB?.attempts || 0) + 1,
        };
        if (summary.scorePct >= 80 && !nextMasteredBranches.includes(summary.branchId)) {
          nextMasteredBranches.push(summary.branchId);
        }
      }

      return {
        ...prev,
        stageScores: nextStageScores,
        completedStages: nextCompleted,
        branchScores: nextBranchScores,
        masteredBranches: nextMasteredBranches,
        quizHistory: [
          {
            id: `sess-${Date.now()}`,
            timestamp: Date.now(),
            ...summary,
          },
          ...prev.quizHistory.slice(0, 49),
        ],
      };
    });
  };

  const currentStage = STAGES.find((s) => s.id === activeStageId) || STAGES[0];
  const masteryPct = Math.round((progress.completedStages.length / STAGES.length) * 100);

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col">
      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#090d16]/90 backdrop-blur-md border-b border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div
            onClick={() => setTab('atlas')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.28)]">
              <Sparkles className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-white leading-none">
                AN Visual Atlas
              </div>
              <div className="text-[10px] font-mono text-cyan-300 mt-0.5">
                10 TM Forum Specs · {bankStats.total.toLocaleString()} Qs
              </div>
            </div>
          </div>

          <nav className="flex items-center gap-1 sm:gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'atlas' as const, label: 'Exploration Map', icon: Compass },
              { id: 'journey' as const, label: 'Visual Journey', icon: BookOpen },
              { id: 'bank' as const, label: '10K+ Quiz Bank', icon: Database },
              { id: 'palace' as const, label: '3-Day Palace', icon: Brain },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                    active
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono">
              <Trophy className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-slate-300">Mastery:</span>
              <span className="text-emerald-300 font-bold">{masteryPct}%</span>
            </div>
            <button
              title="Reset saved progress"
              onClick={() => {
                if (window.confirm('Reset all exploration & quiz progress?')) {
                  setProgress(DEFAULT_PROGRESS);
                  setActiveStageId('stage-0');
                }
              }}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-rose-300 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {tab === 'atlas' && (
          <ExplorationAtlas
            progress={progress}
            onSelectStage={selectStage}
            onLaunchQuiz={launchQuiz}
          />
        )}

        {tab === 'journey' && (
          <StageWorkspace
            stage={currentStage}
            initialBranchId={initialBranchId}
            progress={progress}
            onSelectStage={(sid) => selectStage(sid)}
            onMarkBranchExplored={markBranchExplored}
            onLaunchQuiz={launchQuiz}
          />
        )}

        {tab === 'bank' && (
          <QuestionBankExplorer
            progress={progress}
            onStartCustomQuiz={(questions, title) =>
              setQuizSession({
                title,
                mode: 'fresh-mastery',
                count: questions.length,
                questions,
                recallCount: 0,
              })
            }
          />
        )}

        {tab === 'palace' && (
          <MemoryPalaceView
            progress={progress}
            onSelectStage={(sid) => selectStage(sid)}
            onLaunchSpacedRecall={() =>
              launchQuiz({
                mode: 'spaced-recall',
                count: 10,
                title: 'Spaced Recall & Weak-Spot Review (10 Qs)',
              })
            }
          />
        )}
      </main>

      {/* Active Quiz Modal */}
      {quizSession && (
        <QuizEngineModal
          title={quizSession.title}
          mode={quizSession.mode}
          stageId={quizSession.stageId}
          branchId={quizSession.branchId}
          nextStageId={quizSession.nextStageId}
          questions={quizSession.questions}
          recallCount={quizSession.recallCount}
          onRecordAnswer={recordAnswer}
          onCompleteSession={completeQuizSession}
          onGenerateFresh={() =>
            launchQuiz({
              mode: quizSession.mode,
              stageId: quizSession.stageId,
              branchId: quizSession.branchId,
              count: quizSession.count,
              title: quizSession.title,
              nextStageId: quizSession.nextStageId,
            })
          }
          onAdvanceStage={(nextId) => selectStage(nextId)}
          onClose={() => setQuizSession(null)}
        />
      )}
    </div>
  );
}

export default App;
