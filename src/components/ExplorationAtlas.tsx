import React, { useState } from 'react';
import {
  Compass,
  CheckCircle2,
  Sparkles,
  Trophy,
  RefreshCw,
  BookOpen,
  Zap,
  Target,
  MapPin,
  Brain,
  ArrowRight,
} from 'lucide-react';
import { STAGES, SPEC_CATALOG, THREE_DAY_PLAN } from '../data/stages';
import { StageDefinition, UserProgress } from '../types';
import { getBankStats } from '../data/quizEngine';

interface ExplorationAtlasProps {
  progress: UserProgress;
  onSelectStage: (stageId: string, branchId?: string) => void;
  onLaunchQuiz: (opts: {
    mode: 'stage-gate' | 'branch-drill' | 'stage-drill' | 'fresh-mastery' | 'overall-exam' | 'spaced-recall';
    stageId?: string;
    branchId?: string;
    count: number;
    title: string;
  }) => void;
}

const ACCENT_HEX: Record<string, string> = {
  cyan: '#22d3ee',
  sky: '#38bdf8',
  indigo: '#818cf8',
  emerald: '#34d399',
  amber: '#fbbf24',
  violet: '#a78bfa',
  rose: '#fb7185',
  teal: '#2dd4bf',
  orange: '#fb923c',
  fuchsia: '#e879f9',
};

export const ExplorationAtlas: React.FC<ExplorationAtlasProps> = ({
  progress,
  onSelectStage,
  onLaunchQuiz,
}) => {
  const [hoveredStageId, setHoveredStageId] = useState<string>(progress.currentStageId || 'stage-0');
  const bankStats = getBankStats();

  const totalBranches = STAGES.reduce((acc, s) => acc + s.branches.length, 0);
  const exploredStageCount = progress.exploredStages.length;
  const completedStageCount = progress.completedStages.length;
  const exploredBranchCount = progress.exploredBranches.length;
  const totalAnswered = progress.answeredQuestionIds.length;
  const accuracy =
    totalAnswered > 0
      ? Math.round((progress.correctQuestionIds.length / totalAnswered) * 100)
      : 0;

  const focusedStage: StageDefinition =
    STAGES.find((s) => s.id === hoveredStageId) || STAGES[0];

  const getStageStatus = (stage: StageDefinition) => {
    const scoreObj = progress.stageScores[stage.id];
    const isCompleted = progress.completedStages.includes(stage.id);
    const isExplored = progress.exploredStages.includes(stage.id);
    const branchesDone = stage.branches.filter((b) =>
      progress.exploredBranches.includes(b.id)
    ).length;

    if (isCompleted && (scoreObj?.bestPct ?? 0) >= 80) {
      return { state: 'mastered' as const, label: 'Mastered', branchesDone, bestPct: scoreObj?.bestPct ?? 100 };
    }
    if (isCompleted || (scoreObj && scoreObj.attempts > 0)) {
      return { state: 'quizzed' as const, label: 'In Progress', branchesDone, bestPct: scoreObj?.bestPct ?? 0 };
    }
    if (isExplored || branchesDone > 0) {
      return { state: 'explored' as const, label: 'Explored', branchesDone, bestPct: 0 };
    }
    return { state: 'unexplored' as const, label: 'Unexplored', branchesDone: 0, bestPct: 0 };
  };

  // Smooth SVG path connecting all 10 stages in journey order
  const pathPoints = STAGES.map((s) => `${s.mapPosition.x},${s.mapPosition.y}`).join(' L ');

  return (
    <div className="space-y-6">
      {/* Top Mastery HUD */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Stages Explored</span>
            <Compass className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white mt-1">
            {exploredStageCount} <span className="text-sm text-slate-500">/ {STAGES.length}</span>
          </div>
          <div className="text-[11px] text-emerald-400 mt-0.5">{completedStageCount} gates passed</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Deep Branches</span>
            <MapPin className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white mt-1">
            {exploredBranchCount} <span className="text-sm text-slate-500">/ {totalBranches}</span>
          </div>
          <div className="text-[11px] text-indigo-300 mt-0.5">
            {Math.round((exploredBranchCount / totalBranches) * 100)}% territory mapped
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Quiz Bank Tackled</span>
            <Target className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white mt-1">
            {totalAnswered.toLocaleString()}
          </div>
          <div className="text-[11px] text-amber-300 mt-0.5">
            of {bankStats.total.toLocaleString()} live questions
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Overall Accuracy</span>
            <Trophy className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white mt-1">{accuracy}%</div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {progress.quizHistory.length} completed quizzes
          </div>
        </div>

        <div className="col-span-2 lg:col-span-1 p-4 rounded-2xl bg-gradient-to-br from-cyan-950/60 to-indigo-950/60 border border-cyan-500/35 flex flex-col justify-between">
          <div className="text-xs font-mono text-cyan-300 uppercase">Instant Mastery Actions</div>
          <div className="flex flex-col gap-1.5 mt-2">
            <button
              onClick={() =>
                onLaunchQuiz({
                  mode: 'overall-exam',
                  count: 20,
                  title: 'Overall 10-Spec Mastery Exam (20 Qs)',
                })
              }
              className="w-full py-1.5 px-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Zap className="w-3.5 h-3.5" /> Overall Mock Exam
            </button>
            <button
              onClick={() =>
                onLaunchQuiz({
                  mode: 'spaced-recall',
                  count: 10,
                  title: 'Spaced Recall & Weak-Spot Drill (10 Qs)',
                })
              }
              className="w-full py-1.5 px-3 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-cyan-200 border border-cyan-500/30 font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Brain className="w-3.5 h-3.5" /> Spaced Recall Drill
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Visual Constellation Atlas */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 rounded-2xl bg-[#0c1222] border border-slate-800 p-4 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-cyan-400" />
                Autonomous Networks Exploration Atlas
              </h2>
              <p className="text-xs text-slate-400">
                Click any Stage island or orbiting Topic Branch to dive in, track mastery, or generate fresh quizzes.
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-mono">
              <span className="flex items-center gap-1.5 text-slate-400"><span className="w-2.5 h-2.5 rounded-full bg-slate-600" /> Unexplored</span>
              <span className="flex items-center gap-1.5 text-cyan-300"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Explored</span>
              <span className="flex items-center gap-1.5 text-amber-300"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Quizzed</span>
              <span className="flex items-center gap-1.5 text-emerald-300"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Mastered</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <svg viewBox="0 0 980 570" className="w-full min-w-[660px] h-auto select-none">
              <defs>
                <radialGradient id="atlasBg" cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="rgba(56,189,248,0.09)" />
                  <stop offset="100%" stopColor="rgba(9,13,22,0)" />
                </radialGradient>
                <filter id="glowNode" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle starfield & day-zone backdrops */}
              <rect x="0" y="0" width="980" height="570" fill="url(#atlasBg)" rx="16" />
              <rect x="28" y="34" width="660" height="205" rx="20" fill="rgba(14,165,233,0.04)" stroke="rgba(56,189,248,0.16)" strokeDasharray="5 5" />
              <text x="44" y="56" fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">DAY 1 · FOUNDATIONS, 3-LAYER ARCH, DOMAINS &amp; AI LOOPS</text>

              <rect x="704" y="34" width="248" height="475" rx="20" fill="rgba(167,139,250,0.05)" stroke="rgba(167,139,250,0.18)" strokeDasharray="5 5" />
              <text x="720" y="56" fill="#c4b5fd" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">DAY 2 · LEVELS &amp; INTENT</text>

              <rect x="28" y="295" width="655" height="245" rx="20" fill="rgba(232,121,249,0.04)" stroke="rgba(232,121,249,0.18)" strokeDasharray="5 5" />
              <text x="44" y="318" fill="#f0abfc" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">DAY 3 · RDF/TURTLE, MODEL FEDERATION, 8 EXPECTATIONS &amp; REPORTING</text>

              {/* Connecting First-Principles Main Path */}
              <path
                d={`M ${pathPoints}`}
                fill="none"
                stroke="#334155"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={`M ${pathPoints}`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeDasharray="7 7"
                className="animate-flow"
                opacity="0.7"
              />

              {/* Stage Islands + 5 Orbiting Branch Satellites each */}
              {STAGES.map((stage) => {
                const st = getStageStatus(stage);
                const hex = ACCENT_HEX[stage.color] || '#38bdf8';
                const ringColor =
                  st.state === 'mastered'
                    ? '#34d399'
                    : st.state === 'quizzed'
                    ? '#fbbf24'
                    : st.state === 'explored'
                    ? '#22d3ee'
                    : '#475569';
                const isSelected = focusedStage.id === stage.id;
                const { x, y } = stage.mapPosition;

                return (
                  <g key={stage.id}>
                    {/* Orbiting branch nodes */}
                    {stage.branches.map((branch, bIdx) => {
                      const angle = ((bIdx / stage.branches.length) * Math.PI * 2) - Math.PI / 2;
                      const bx = x + Math.cos(angle) * 52;
                      const by = y + Math.sin(angle) * 52;
                      const bExplored = progress.exploredBranches.includes(branch.id);
                      const bMastered = progress.masteredBranches.includes(branch.id);
                      return (
                        <g
                          key={branch.id}
                          onClick={() => onSelectStage(stage.id, branch.id)}
                          className="cursor-pointer"
                        >
                          <line x1={x} y1={y} x2={bx} y2={by} stroke={bExplored ? hex : '#334155'} strokeWidth="1.2" opacity="0.6" />
                          <circle
                            cx={bx}
                            cy={by}
                            r={bMastered ? 7 : 5.5}
                            fill={bMastered ? '#10b981' : bExplored ? hex : '#1e293b'}
                            stroke={bMastered ? '#a7f3d0' : bExplored ? '#f8fafc' : '#475569'}
                            strokeWidth="1.5"
                          >
                            <title>{branch.title} ({bMastered ? 'Mastered' : bExplored ? 'Explored' : 'Click to explore'})</title>
                          </circle>
                        </g>
                      );
                    })}

                    {/* Stage Core Node */}
                    <g
                      onMouseEnter={() => setHoveredStageId(stage.id)}
                      onClick={() => onSelectStage(stage.id)}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle cx={x} cy={y} r="34" fill="none" stroke={hex} strokeWidth="2" opacity="0.55" filter="url(#glowNode)" />
                      )}
                      <circle
                        cx={x}
                        cy={y}
                        r="26"
                        fill="#0f172a"
                        stroke={ringColor}
                        strokeWidth={isSelected ? 4 : 3}
                      />
                      <text x={x} y={y + 4} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800" fontFamily="Space Grotesk">
                        S{stage.index}
                      </text>
                      {/* Stage Label pill */}
                      <rect x={x - 66} y={y + 32} width="132" height="22" rx="6" fill="rgba(15,23,42,0.92)" stroke={isSelected ? hex : '#334155'} strokeWidth="1" />
                      <text x={x} y={y + 47} textAnchor="middle" fill={isSelected ? '#ffffff' : '#cbd5e1'} fontSize="10.5" fontWeight="600">
                        {stage.shortTitle}
                      </text>
                      {st.bestPct > 0 && (
                        <g>
                          <rect x={x + 14} y={y - 32} width="36" height="16" rx="8" fill={st.state === 'mastered' ? '#059669' : '#d97706'} />
                          <text x={x + 32} y={y - 21} textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
                            {st.bestPct}%
                          </text>
                        </g>
                      )}
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Focused Stage Inspector Panel */}
        <div className="rounded-2xl bg-slate-900/85 border border-slate-800 p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                Day {focusedStage.dayNumber} · Stage {focusedStage.index}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {bankStats.byStage[focusedStage.id] || 0} Qs in bank
              </span>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg text-white leading-snug">
                {focusedStage.title}
              </h3>
              <p className="text-xs text-slate-400 mt-1">{focusedStage.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {focusedStage.specs.map((sp) => (
                <span key={sp} className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">
                  {sp}
                </span>
              ))}
            </div>

            {/* Branches Checklist inside Focused Stage */}
            <div>
              <div className="text-[11px] font-mono uppercase text-slate-400 mb-2">
                Orbiting Deep-Dive Branches ({focusedStage.branches.filter((b) => progress.exploredBranches.includes(b.id)).length}/{focusedStage.branches.length})
              </div>
              <div className="space-y-1.5">
                {focusedStage.branches.map((b) => {
                  const exp = progress.exploredBranches.includes(b.id);
                  const mast = progress.masteredBranches.includes(b.id);
                  return (
                    <button
                      key={b.id}
                      onClick={() => onSelectStage(focusedStage.id, b.id)}
                      className="w-full text-left px-3 py-2 rounded-lg bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/40 flex items-center justify-between gap-2 transition-all cursor-pointer"
                    >
                      <span className="text-xs text-slate-200 truncate">{b.title}</span>
                      {mast ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : exp ? (
                        <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-5 pt-4 border-t border-slate-800">
            <button
              onClick={() => onSelectStage(focusedStage.id)}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <BookOpen className="w-4 h-4" /> Explore Stage {focusedStage.index}
            </button>
            <button
              onClick={() =>
                onLaunchQuiz({
                  mode: 'fresh-mastery',
                  stageId: focusedStage.id,
                  count: 10,
                  title: `Fresh Auto-Generated Drill — ${focusedStage.shortTitle}`,
                })
              }
              className="w-full py-2 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-200 border border-cyan-500/30 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Generate Fresh Unseen Quiz Set (10 Qs)
            </button>
          </div>
        </div>
      </div>

      {/* 3-Day Mastery Sprint Strip & 10-Spec Coverage Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-5">
          <h3 className="font-display font-bold text-base text-white mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" /> 3-Day Top-to-Bottom Mastery Roadmap
          </h3>
          <div className="space-y-3">
            {THREE_DAY_PLAN.map((day) => {
              const done = day.stageIds.filter((id) => progress.completedStages.includes(id)).length;
              const pct = Math.round((done / day.stageIds.length) * 100);
              return (
                <div key={day.day} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-semibold text-sm text-white">{day.title}</div>
                    <span className="text-xs font-mono text-emerald-300">{done}/{day.stageIds.length} stages</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{day.subtitle}</p>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden mt-2.5">
                    <div className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-5">
          <h3 className="font-display font-bold text-base text-white mb-3">
            All 10 TM Forum Specifications Covered (457 Pages)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[305px] overflow-y-auto pr-1">
            {SPEC_CATALOG.map((sp) => {
              const explored = sp.stages.some((sid) => progress.exploredStages.includes(sid));
              return (
                <button
                  key={sp.id}
                  onClick={() => onSelectStage(sp.stages[0])}
                  className="text-left p-2.5 rounded-xl bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/40 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-cyan-300">{sp.id} <span className="text-slate-500 font-normal">{sp.version}</span></span>
                    <span className={`text-[10px] font-mono ${explored ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {sp.pages}p
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-300 mt-1 line-clamp-2">{sp.role}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
