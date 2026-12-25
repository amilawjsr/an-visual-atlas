import React, { useState } from 'react';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Lightbulb,
  RefreshCw,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { QuizQuestion } from '../types';
import { STAGES } from '../data/stages';

interface QuizEngineModalProps {
  title: string;
  mode: 'stage-gate' | 'branch-drill' | 'stage-drill' | 'fresh-mastery' | 'overall-exam' | 'spaced-recall';
  stageId?: string;
  branchId?: string;
  nextStageId?: string;
  questions: QuizQuestion[];
  recallCount: number;
  onRecordAnswer: (questionId: string, correct: boolean) => void;
  onCompleteSession: (summary: {
    mode: QuizEngineModalProps['mode'];
    stageId?: string;
    branchId?: string;
    total: number;
    correct: number;
    scorePct: number;
  }) => void;
  onGenerateFresh: () => void;
  onAdvanceStage?: (nextStageId: string) => void;
  onClose: () => void;
}

export const QuizEngineModal: React.FC<QuizEngineModalProps> = ({
  title,
  mode,
  stageId,
  branchId,
  nextStageId,
  questions,
  recallCount,
  onRecordAnswer,
  onCompleteSession,
  onGenerateFresh,
  onAdvanceStage,
  onClose,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[idx];
  if (!q) return null;

  const isRecallQuestion =
    mode === 'stage-gate' && stageId && q.stageId !== stageId;
  const qStage = STAGES.find((s) => s.id === q.stageId);

  const handleChoose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const ok = optIdx === q.correctIndex;
    if (ok) setCorrectCount((c) => c + 1);
    onRecordAnswer(q.id, ok);
  };

  const handleNext = () => {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
      setSelected(null);
    } else {
      const pct = Math.round((correctCount / questions.length) * 100);
      setFinished(true);
      onCompleteSession({
        mode,
        stageId,
        branchId,
        total: questions.length,
        correct: correctCount,
        scorePct: pct,
      });
    }
  };

  const scorePct = Math.round((correctCount / questions.length) * 100);
  const passed = scorePct >= 60;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0b1222] border border-slate-700 shadow-2xl">
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-950/70 sticky top-0 z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase text-cyan-300 font-bold">{title}</span>
              {recallCount > 0 && !finished && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-200 border border-violet-400/40">
                  +{recallCount} Spaced Recall Qs
                </span>
              )}
            </div>
            {!finished && (
              <div className="text-xs text-slate-400 mt-0.5">
                Question {idx + 1} of {questions.length} · Score so far: {correctCount}/{selected !== null ? idx + 1 : idx}
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        {!finished && (
          <div className="h-1 bg-slate-800 w-full">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${((idx + (selected !== null ? 1 : 0)) / questions.length) * 100}%` }}
            />
          </div>
        )}

        <div className="p-6">
          {!finished ? (
            <div className="space-y-5">
              {/* Metadata badges */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">{q.id}</span>
                <span className="px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-300 border border-cyan-500/30">{q.specRef}</span>
                <span
                  className={`px-2 py-0.5 rounded border ${
                    q.difficulty === 'Master'
                      ? 'bg-rose-950/60 text-rose-300 border-rose-500/40'
                      : q.difficulty === 'Architect'
                      ? 'bg-amber-950/60 text-amber-300 border-amber-500/40'
                      : 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                  }`}
                >
                  {q.difficulty}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-800/80 text-slate-300">{q.category}</span>
                {isRecallQuestion && (
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-500/25 text-violet-200 border border-violet-400/50 flex items-center gap-1 font-bold">
                    <Brain className="w-3 h-3" /> Spaced Recall: {qStage?.shortTitle}
                  </span>
                )}
              </div>

              {/* Prompt */}
              <h3 className="font-display font-semibold text-lg text-white leading-snug">
                {q.prompt}
              </h3>

              {/* Optional Code/Formula/Scenario Block */}
              {q.codeBlock && (
                <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-100 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                  {q.codeBlock}
                </pre>
              )}

              {/* Answer Options */}
              <div className="space-y-2.5">
                {q.options.map((opt, optIdx) => {
                  const isChosen = selected === optIdx;
                  const isCorrect = optIdx === q.correctIndex;
                  let cls =
                    'bg-slate-900/80 border-slate-700/80 text-slate-200 hover:border-cyan-400/60 hover:bg-slate-800/80';
                  if (selected !== null) {
                    if (isCorrect) {
                      cls = 'bg-emerald-950/50 border-emerald-400 text-emerald-100';
                    } else if (isChosen && !isCorrect) {
                      cls = 'bg-rose-950/50 border-rose-400 text-rose-100';
                    } else {
                      cls = 'bg-slate-900/40 border-slate-800 text-slate-500';
                    }
                  }
                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleChoose(optIdx)}
                      disabled={selected !== null}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                        selected === null ? 'cursor-pointer' : 'cursor-default'
                      } ${cls}`}
                    >
                      <span className="w-6 h-6 rounded-md bg-black/30 border border-white/10 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="text-sm leading-relaxed flex-1">{opt}</span>
                      {selected !== null && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />}
                      {selected !== null && isChosen && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>

              {/* Instant Deep Explanation & Memory Tip */}
              {selected !== null && (
                <div className="space-y-3 pt-2">
                  <div
                    className={`p-4 rounded-xl border text-xs leading-relaxed ${
                      selected === q.correctIndex
                        ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-100'
                        : 'bg-rose-950/30 border-rose-500/40 text-rose-100'
                    }`}
                  >
                    <div className="font-bold text-sm mb-1">
                      {selected === q.correctIndex ? '✓ Spot On!' : '✗ Not Quite — Lock This Into Memory:'}
                    </div>
                    <p className="text-slate-200">{q.explanation}</p>
                    <div className="mt-2.5 pt-2.5 border-t border-white/10 flex items-start gap-2 text-amber-200">
                      <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>Memory Hook:</strong> {q.memoryTip}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleNext}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer"
                    >
                      {idx + 1 < questions.length ? 'Next Question' : 'View Mastery Result'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Completion Summary Screen */
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-emerald-400/50">
                <Trophy className={`w-8 h-8 ${passed ? 'text-emerald-400' : 'text-amber-400'}`} />
              </div>
              <div>
                <div className="text-xs font-mono uppercase text-cyan-300">Session Complete</div>
                <h2 className="font-display font-bold text-3xl text-white mt-1">
                  {scorePct}% <span className="text-lg text-slate-400 font-normal">({correctCount} / {questions.length})</span>
                </h2>
                <p className="text-sm text-slate-300 mt-2 max-w-md mx-auto">
                  {scorePct >= 80
                    ? 'Mastery Achieved! Your long-term neural anchors for this domain are rock solid.'
                    : passed
                    ? 'Gate Passed! Ready to advance — generate another fresh set anytime to push above 85%.'
                    : 'Great active-recall warm-up! Review the memory hooks and fire a fresh generated set to lock it in.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                <button
                  onClick={() => {
                    setIdx(0);
                    setSelected(null);
                    setCorrectCount(0);
                    setFinished(false);
                    onGenerateFresh();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-200 border border-cyan-500/40 font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" /> Generate Brand-New Unseen Question Set
                </button>

                {nextStageId && onAdvanceStage && (
                  <button
                    onClick={() => {
                      onAdvanceStage(nextStageId);
                      onClose();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" /> Enter Next Stage <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium cursor-pointer"
                >
                  Return to Guide
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
