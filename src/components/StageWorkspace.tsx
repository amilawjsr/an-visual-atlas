import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GitBranch,
  History,
  Lightbulb,
  RefreshCw,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { STAGES } from '../data/stages';
import { StageDefinition, TopicBranch, UserProgress } from '../types';
import { StageInteractiveDiagram } from './InteractiveDiagrams';

interface StageWorkspaceProps {
  stage: StageDefinition;
  initialBranchId?: string;
  progress: UserProgress;
  onSelectStage: (stageId: string) => void;
  onMarkBranchExplored: (branchId: string) => void;
  onLaunchQuiz: (opts: {
    mode: 'stage-gate' | 'branch-drill' | 'stage-drill' | 'fresh-mastery' | 'overall-exam' | 'spaced-recall';
    stageId?: string;
    branchId?: string;
    count: number;
    title: string;
    nextStageId?: string;
  }) => void;
}

export const StageWorkspace: React.FC<StageWorkspaceProps> = ({
  stage,
  initialBranchId,
  progress,
  onSelectStage,
  onMarkBranchExplored,
  onLaunchQuiz,
}) => {
  const [activeBranch, setActiveBranch] = useState<TopicBranch | null>(null);
  const [hideMnemonic, setHideMnemonic] = useState(false);

  useEffect(() => {
    if (initialBranchId) {
      const found = stage.branches.find((b) => b.id === initialBranchId);
      if (found) {
        setActiveBranch(found);
        onMarkBranchExplored(found.id);
      }
    } else {
      setActiveBranch(null);
    }
  }, [stage.id, initialBranchId]);

  const openBranch = (branch: TopicBranch) => {
    setActiveBranch(branch);
    onMarkBranchExplored(branch.id);
  };

  const prevStage = STAGES[stage.index - 1];
  const nextStage = STAGES[stage.index + 1];
  const stageScore = progress.stageScores[stage.id];
  const isCompleted = progress.completedStages.includes(stage.id);

  return (
    <div className="space-y-6">
      {/* Stage Stepper Ribbon */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
        {STAGES.map((s) => {
          const active = s.id === stage.id;
          const done = progress.completedStages.includes(s.id);
          return (
            <button
              key={s.id}
              onClick={() => onSelectStage(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap border transition-all cursor-pointer flex items-center gap-1.5 ${
                active
                  ? 'bg-cyan-500/20 border-cyan-400 text-white font-semibold shadow-[0_0_16px_rgba(34,211,238,0.18)]'
                  : done
                  ? 'bg-emerald-950/35 border-emerald-500/35 text-emerald-200 hover:border-emerald-400'
                  : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-600'
              }`}
            >
              {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              {s.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Stage Hero Header */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-[#0e172a] to-slate-900 border border-slate-800 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-mono text-xs font-bold">
              STAGE {stage.index} OF {STAGES.length - 1} · DAY {stage.dayNumber}
            </span>
            {stage.specs.map((sp) => (
              <span key={sp} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px] border border-slate-700">
                {sp}
              </span>
            ))}
            {isCompleted && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-xs flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Gate Passed ({stageScore?.bestPct ?? 100}%)
              </span>
            )}
          </div>
          <button
            onClick={() =>
              onLaunchQuiz({
                mode: 'fresh-mastery',
                stageId: stage.id,
                count: 10,
                title: `Fresh Unseen Mastery Drill — ${stage.shortTitle}`,
              })
            }
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-200 border border-cyan-500/35 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Fresh Quiz Set (10 Qs)
          </button>
        </div>

        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
          {stage.title}
        </h1>
        <p className="text-sm text-slate-300 mt-1.5">{stage.tagline}</p>

        {/* First Principles 3-Card Story Arc */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
          <div className="p-4 rounded-xl bg-slate-950/75 border border-slate-800">
            <div className="text-[11px] font-mono uppercase text-cyan-300 mb-1">1. First-Principles Question</div>
            <p className="text-xs text-slate-200 leading-relaxed">{stage.firstPrinciplesHook}</p>
          </div>
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/25">
            <div className="text-[11px] font-mono uppercase text-rose-300 mb-1">2. Why Old Ways Broke</div>
            <p className="text-xs text-slate-200 leading-relaxed">{stage.problemBefore}</p>
          </div>
          <div className="p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/30">
            <div className="text-[11px] font-mono uppercase text-emerald-300 mb-1">3. The Architectural Breakthrough</div>
            <p className="text-xs text-slate-100 leading-relaxed">{stage.breakthroughIdea}</p>
          </div>
        </div>
      </div>

      {/* Bespoke Interactive Visual Diagram Lab */}
      <div className="rounded-2xl bg-[#0c1324] border border-slate-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h2 className="font-display font-bold text-lg text-white">Interactive Visual Laboratory (Dual Coding)</h2>
          </div>
          <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">Click nodes, toggle states &amp; experiment</span>
        </div>
        <StageInteractiveDiagram diagramId={stage.diagramId} />
      </div>

      {/* Memory Palace, Feynman Analogy & Active-Recall Mnemonic Card */}
      <div className="rounded-2xl bg-gradient-to-r from-violet-950/35 via-slate-900/90 to-amber-950/25 border border-violet-500/30 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-violet-300" />
            <h2 className="font-display font-bold text-base text-white">
              3-Day Retention Anchor · {stage.memoryAnchor.palaceRoom}
            </h2>
          </div>
          <button
            onClick={() => setHideMnemonic(!hideMnemonic)}
            className="px-3 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-xs text-violet-200 border border-violet-500/30 flex items-center gap-1.5 cursor-pointer"
          >
            {hideMnemonic ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {hideMnemonic ? 'Reveal Mnemonic Answer' : 'Self-Test Blur (Active Recall)'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
            <div className="text-[10px] font-mono uppercase text-violet-300 mb-1">🏛️ Method of Loci (Spatial Visual)</div>
            <p className="text-slate-200 leading-relaxed">{stage.memoryAnchor.palaceVisual}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
            <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">💡 Feynman First-Principles Analogy</div>
            <p className="text-slate-200 leading-relaxed">{stage.memoryAnchor.feynmanAnalogy}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
            <div className="text-[10px] font-mono uppercase text-cyan-300 mb-1">🔑 Mnemonic Peg Code</div>
            <div className="font-mono font-bold text-sm text-cyan-200 mb-1.5">{stage.memoryAnchor.mnemonicCode}</div>
            <p className={`text-slate-200 leading-relaxed transition-all ${hideMnemonic ? 'blur-sm select-none' : ''}`}>
              {stage.memoryAnchor.mnemonicExpansion}
            </p>
          </div>
        </div>
      </div>

      {/* Deep-Dive Topic Branches Grid */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-cyan-400" />
              Branch Out &amp; Go Deeper ({stage.branches.length} Deep-Dive Topics)
            </h2>
            <p className="text-xs text-slate-400">
              Click any branch for exact spec definitions, origin history, formulas/Turtle code, analogies &amp; instant branch quizzes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {stage.branches.map((branch, idx) => {
            const explored = progress.exploredBranches.includes(branch.id);
            const mastered = progress.masteredBranches.includes(branch.id);
            const bScore = progress.branchScores[branch.id];
            return (
              <div
                key={branch.id}
                onClick={() => openBranch(branch)}
                className={`group p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  mastered
                    ? 'bg-emerald-950/20 border-emerald-500/40 hover:border-emerald-400'
                    : explored
                    ? 'bg-slate-900/90 border-cyan-500/40 hover:border-cyan-400'
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                      Branch {stage.index}.{idx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {bScore && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">
                          Best {bScore.bestPct}%
                        </span>
                      )}
                      {mastered ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : explored ? (
                        <span className="text-[10px] font-mono text-cyan-300">Explored</span>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-500">New</span>
                      )}
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-sm text-white group-hover:text-cyan-200 transition-colors">
                    {branch.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">{branch.subtitle}</p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="font-mono text-slate-500 truncate max-w-[190px]">{branch.specRefs.join(' · ')}</span>
                  <span className="text-cyan-300 font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Dive In <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Guided Progression & Interleaved Recall Gate Bar */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-cyan-950/35 to-indigo-950/40 border border-cyan-500/35 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase text-cyan-300 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" /> Step-by-Step Mastery Checkpoint
          </div>
          <h3 className="font-display font-bold text-base text-white mt-0.5">
            {nextStage
              ? `Ready for ${nextStage.shortTitle}? Take the Mastery + Past-Stage Recall Gate!`
              : 'You reached the Final Stage! Take the Comprehensive 10-Spec Mastery Exam!'}
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            {stage.index > 0
              ? `Includes follow-up mastery questions on Stage ${stage.index} PLUS interleaved Spaced Recall questions from Stages 0–${stage.index - 1} to lock in your 3-day memory!`
              : 'Complete 6 first-principles follow-up questions on Stage 0 to seal your foundation and advance to Stage 1.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {prevStage && (
            <button
              onClick={() => onSelectStage(prevStage.id)}
              className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Prev Stage
            </button>
          )}
          <button
            onClick={() =>
              nextStage
                ? onLaunchQuiz({
                    mode: 'stage-gate',
                    stageId: stage.id,
                    count: 6,
                    title: `Stage ${stage.index} Mastery & Past-Area Recall Gate`,
                    nextStageId: nextStage.id,
                  })
                : onLaunchQuiz({
                    mode: 'overall-exam',
                    count: 20,
                    title: 'Final 10-Spec Autonomous Networks Synthesis Exam (20 Qs)',
                  })
            }
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer shadow-[0_0_24px_rgba(34,211,238,0.25)]"
          >
            {nextStage ? (
              <>
                Master &amp; Advance to Stage {nextStage.index} <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                Launch Final Mastery Exam <Zap className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Deep-Dive Topic Branch Modal Drawer */}
      {activeBranch && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
          onClick={() => setActiveBranch(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#0b1120] border-l border-slate-700 h-full overflow-y-auto p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {activeBranch.specRefs.map((r) => (
                    <span key={r} className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-300 border border-cyan-500/30">
                      {r}
                    </span>
                  ))}
                </div>
                <h2 className="font-display font-bold text-xl text-white">{activeBranch.title}</h2>
                <p className="text-xs text-slate-400 mt-1">{activeBranch.subtitle}</p>
              </div>
              <button
                onClick={() => setActiveBranch(null)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* First Principles + Why It Exists */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-[10px] font-mono uppercase text-cyan-300 mb-1">First-Principles Insight</div>
                <p className="text-xs text-slate-200 leading-relaxed">{activeBranch.firstPrinciples}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Why It Exists</div>
                <p className="text-xs text-slate-200 leading-relaxed">{activeBranch.whyItExists}</p>
              </div>
            </div>

            {/* Origin & History Timeline */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="text-xs font-mono uppercase text-amber-300 mb-3 flex items-center gap-1.5">
                <History className="w-4 h-4" /> Where It Comes From (Origin &amp; Standards History)
              </div>
              <div className="space-y-2.5 border-l-2 border-amber-500/40 pl-3.5">
                {activeBranch.originHistory.map((h, i) => (
                  <div key={i} className="text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-amber-300">{h.year}</span>
                      <span className="text-slate-400">·</span>
                      <span className="font-semibold text-white">{h.actor}</span>
                    </div>
                    <p className="text-slate-300 mt-0.5">{h.event}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Exact Specification Takeaways */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-xs font-mono uppercase text-cyan-300 mb-2.5">Exact Specification Corner-to-Corner Takeaways</div>
              <ul className="space-y-2 text-xs text-slate-200">
                {activeBranch.keyTakeaways.map((tk, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{tk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Optional Comparison Table */}
            {activeBranch.comparisonTable && (
              <div className="rounded-xl border border-slate-700/80 overflow-hidden bg-slate-950/70">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-900 text-cyan-300 font-mono text-[11px]">
                      <tr>
                        {activeBranch.comparisonTable.headers.map((h) => (
                          <th key={h} className="py-2 px-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {activeBranch.comparisonTable.rows.map((r) => (
                        <tr key={r.label}>
                          <td className="py-2 px-3 font-semibold text-white whitespace-nowrap">{r.label}</td>
                          {r.values.map((v, i) => (
                            <td key={i} className="py-2 px-3 text-slate-300">{v}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Optional Code / Formula */}
            {activeBranch.codeOrFormula && (
              <div className="rounded-xl bg-slate-950 border border-cyan-500/30 overflow-hidden">
                <div className="px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-300 font-semibold">{activeBranch.codeOrFormula.title}</span>
                  <span className="text-[10px] font-mono uppercase text-slate-400">{activeBranch.codeOrFormula.language}</span>
                </div>
                <pre className="p-3.5 text-[11px] font-mono text-slate-200 overflow-x-auto leading-relaxed">
                  {activeBranch.codeOrFormula.content}
                </pre>
              </div>
            )}

            {/* Feynman Analogy & Mnemonic */}
            <div className="p-4 rounded-xl bg-violet-950/35 border border-violet-500/35 space-y-2.5 text-xs">
              <div>
                <div className="text-[10px] font-mono uppercase text-amber-300 flex items-center gap-1 mb-1">
                  <Lightbulb className="w-3.5 h-3.5" /> Feynman Mental Model
                </div>
                <p className="text-slate-100 leading-relaxed">{activeBranch.feynmanAnalogy}</p>
              </div>
              {activeBranch.mnemonicHook && (
                <div className="pt-2 border-t border-violet-500/20">
                  <div className="text-[10px] font-mono uppercase text-cyan-300 mb-0.5">Instant Memory Hook</div>
                  <div className="font-mono font-bold text-cyan-200">{activeBranch.mnemonicHook}</div>
                </div>
              )}
            </div>

            {/* Branch Quiz Action */}
            <div className="flex flex-wrap gap-3 pt-2 pb-6">
              <button
                onClick={() => {
                  const b = activeBranch;
                  setActiveBranch(null);
                  onLaunchQuiz({
                    mode: 'branch-drill',
                    stageId: stage.id,
                    branchId: b.id,
                    count: 5,
                    title: `Deep-Dive Branch Quiz: ${b.title}`,
                  });
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4" /> Take Branch Mastery Quiz (5 Qs)
              </button>
              <button
                onClick={() => setActiveBranch(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
