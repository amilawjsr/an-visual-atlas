import React, { useState } from 'react';
import { Brain, Calendar, CheckCircle2, Eye, Layers, RotateCw, Sparkles, ArrowRight } from 'lucide-react';
import { STAGES, THREE_DAY_PLAN } from '../data/stages';
import { UserProgress } from '../types';

interface MemoryPalaceViewProps {
  progress: UserProgress;
  onSelectStage: (stageId: string) => void;
  onLaunchSpacedRecall: () => void;
}

export const MemoryPalaceView: React.FC<MemoryPalaceViewProps> = ({
  progress,
  onSelectStage,
  onLaunchSpacedRecall,
}) => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) =>
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-violet-950/50 via-slate-900 to-cyan-950/40 border border-violet-500/35 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase text-violet-300 flex items-center gap-1.5">
              <Brain className="w-4 h-4" /> Evidence-Based Cognitive Architecture
            </div>
            <h1 className="font-display font-bold text-2xl text-white mt-1">
              The 10-Room Memory Palace &amp; 3-Day Mastery Protocol
            </h1>
            <p className="text-xs text-slate-300 mt-1.5 max-w-2xl">
              Combines the 5 highest-efficacy learning techniques from cognitive science: Method of Loci (spatial rooms), Dual Coding (interactive diagrams), Feynman Analogies, Chunking/Mnemonics, and Interleaved Spaced Retrieval — engineered so you can retain all 10 specifications top-to-bottom in 3 days.
            </p>
          </div>
          <button
            onClick={onLaunchSpacedRecall}
            className="px-4 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(139,92,246,0.3)]"
          >
            <Sparkles className="w-4 h-4" /> Launch Spaced Recall Review
          </button>
        </div>
      </div>

      {/* 3-Day Mastery Sprint Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {THREE_DAY_PLAN.map((plan) => {
          const stages = STAGES.filter((s) => plan.stageIds.includes(s.id));
          const done = plan.stageIds.filter((id) => progress.completedStages.includes(id)).length;
          return (
            <div key={plan.day} className="rounded-2xl bg-slate-900/85 border border-slate-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> DAY {plan.day}
                  </span>
                  <span className="text-xs font-mono text-emerald-300">{done}/{stages.length} mastered</span>
                </div>
                <h3 className="font-display font-bold text-base text-white">{plan.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{plan.subtitle}</p>
                <div className="mt-3 space-y-1.5">
                  {stages.map((s) => {
                    const ok = progress.completedStages.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        onClick={() => onSelectStage(s.id)}
                        className="w-full text-left px-3 py-2 rounded-lg bg-slate-950/70 hover:bg-slate-800 border border-slate-800 flex items-center justify-between text-xs cursor-pointer"
                      >
                        <span className="text-slate-200 font-medium">{s.shortTitle}</span>
                        {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <ArrowRight className="w-3.5 h-3.5 text-slate-500" />}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                <strong className="text-amber-300">Protocol:</strong> {plan.studyTip}
              </div>
            </div>
          );
        })}
      </div>

      {/* 10-Room Interactive Memory Palace Active-Recall Flashcards */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-violet-400" />
            10-Room Citadel Memory Palace (Click any room card to flip &amp; self-test!)
          </h2>
          <span className="text-xs font-mono text-slate-400">Active Recall Deck</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STAGES.map((stage) => {
            const flipped = !!flippedIds[stage.id];
            return (
              <div
                key={stage.id}
                onClick={() => toggleFlip(stage.id)}
                className={`rounded-2xl border p-5 cursor-pointer transition-all min-h-[195px] flex flex-col justify-between ${
                  flipped
                    ? 'bg-violet-950/35 border-violet-400/60'
                    : 'bg-slate-900/80 border-slate-800 hover:border-cyan-500/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-bold text-cyan-300">{stage.memoryAnchor.palaceRoom}</span>
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                    <RotateCw className="w-3 h-3" /> {flipped ? 'Answer' : 'Tap to Recall'}
                  </span>
                </div>

                {!flipped ? (
                  <div className="space-y-2.5">
                    <div className="font-mono text-sm font-bold text-amber-300 bg-amber-950/35 border border-amber-500/30 px-3 py-1.5 rounded-lg inline-block">
                      {stage.memoryAnchor.mnemonicCode}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-violet-300">Spatial Scene:</strong> {stage.memoryAnchor.palaceVisual}
                    </p>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" /> Try to expand the mnemonic &amp; analogy in your head before flipping!
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5 text-xs">
                    <div className="p-2.5 rounded-lg bg-black/30 border border-white/10">
                      <div className="text-[10px] font-mono uppercase text-cyan-300 mb-0.5">Expanded Mnemonic</div>
                      <div className="text-slate-100 font-medium">{stage.memoryAnchor.mnemonicExpansion}</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-black/30 border border-white/10">
                      <div className="text-[10px] font-mono uppercase text-amber-300 mb-0.5">Feynman Analogy</div>
                      <div className="text-slate-200">{stage.memoryAnchor.feynmanAnalogy}</div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectStage(stage.id);
                      }}
                      className="text-cyan-300 hover:text-cyan-200 font-semibold flex items-center gap-1"
                    >
                      Jump into Stage {stage.index} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
