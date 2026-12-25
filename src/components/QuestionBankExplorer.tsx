import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Filter,
  Lightbulb,
  Play,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { getQuestionBank } from '../data/quizEngine';
import { STAGES } from '../data/stages';
import { Difficulty, QuizQuestion, UserProgress } from '../types';

interface QuestionBankExplorerProps {
  progress: UserProgress;
  onStartCustomQuiz: (questions: QuizQuestion[], title: string) => void;
}

export const QuestionBankExplorer: React.FC<QuestionBankExplorerProps> = ({
  progress,
  onStartCustomQuiz,
}) => {
  const bank = useMemo(() => getQuestionBank(), []);
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [diffFilter, setDiffFilter] = useState<'all' | Difficulty>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unseen' | 'missed' | 'mastered'>('all');
  const [drillSize, setDrillSize] = useState<number>(15);
  const [page, setPage] = useState<number>(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const answeredSet = useMemo(() => new Set(progress.answeredQuestionIds), [progress.answeredQuestionIds]);
  const correctSet = useMemo(() => new Set(progress.correctQuestionIds), [progress.correctQuestionIds]);
  const missedSet = useMemo(() => new Set(progress.missedQuestionIds), [progress.missedQuestionIds]);

  const filtered = useMemo(() => {
    const qLower = search.trim().toLowerCase();
    return bank.filter((item) => {
      if (stageFilter !== 'all' && item.stageId !== stageFilter) return false;
      if (diffFilter !== 'all' && item.difficulty !== diffFilter) return false;
      if (statusFilter === 'unseen' && answeredSet.has(item.id)) return false;
      if (statusFilter === 'missed' && !missedSet.has(item.id)) return false;
      if (statusFilter === 'mastered' && !correctSet.has(item.id)) return false;
      if (qLower) {
        const hay = `${item.id} ${item.prompt} ${item.specRef} ${item.category} ${item.codeBlock || ''}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [bank, stageFilter, diffFilter, statusFilter, search, answeredSet, correctSet, missedSet]);

  const pageSize = 20;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const pageItems = filtered.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const launchFilteredDrill = () => {
    if (filtered.length === 0) return;
    // Shuffle filtered pool favoring unseen first
    const unseen = filtered.filter((q) => !answeredSet.has(q.id));
    const seen = filtered.filter((q) => answeredSet.has(q.id));
    const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);
    const picked = [...shuffle(unseen), ...shuffle(seen)].slice(0, Math.min(drillSize, filtered.length));
    const stageLabel =
      stageFilter === 'all' ? 'All 10 Stages' : STAGES.find((s) => s.id === stageFilter)?.shortTitle || stageFilter;
    onStartCustomQuiz(picked, `Custom Bank Drill — ${stageLabel} (${picked.length} Qs)`);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-[#0f1a31] to-slate-900 border border-cyan-500/30 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase text-cyan-300 flex items-center gap-1.5">
              <Database className="w-4 h-4" /> Complete 10-Spec Question Bank &amp; Auto-Generator
            </div>
            <h1 className="font-display font-bold text-2xl text-white mt-1">
              {bank.length.toLocaleString()} Specification-Verified Questions
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Every single question is grounded in the 10 TM Forum AN &amp; Intent specifications — including live IG1252 Method 1 &amp; Method 2 scoring math, IG1253 RACI matrices, IG1253A/D RDF Turtle reading, TIO v3.6.0 ontology, and TR290B Target-Splitting verification.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={drillSize}
              onChange={(e) => setDrillSize(Number(e.target.value))}
              className="px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-slate-200"
            >
              {[5, 10, 15, 25, 50].map((n) => (
                <option key={n} value={n}>{n} Questions</option>
              ))}
            </select>
            <button
              onClick={launchFilteredDrill}
              disabled={filtered.length === 0}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 disabled:opacity-40 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-4 h-4" /> Launch Fresh Drill
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mt-5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              placeholder="Search keyword, spec (TR290B, RACI, Method 2)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950/90 border border-slate-700 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <select
            value={stageFilter}
            onChange={(e) => {
              setStageFilter(e.target.value);
              setPage(0);
            }}
            className="px-3 py-2 rounded-xl bg-slate-950/90 border border-slate-700 text-xs text-slate-200"
          >
            <option value="all">All 10 Stages ({bank.length.toLocaleString()})</option>
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortTitle}
              </option>
            ))}
          </select>

          <select
            value={diffFilter}
            onChange={(e) => {
              setDiffFilter(e.target.value as 'all' | Difficulty);
              setPage(0);
            }}
            className="px-3 py-2 rounded-xl bg-slate-950/90 border border-slate-700 text-xs text-slate-200"
          >
            <option value="all">All Difficulties</option>
            <option value="Foundation">Foundation</option>
            <option value="Architect">Architect</option>
            <option value="Master">Master</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as typeof statusFilter);
              setPage(0);
            }}
            className="px-3 py-2 rounded-xl bg-slate-950/90 border border-slate-700 text-xs text-slate-200"
          >
            <option value="all">All Statuses</option>
            <option value="unseen">Unseen Only ({bank.length - answeredSet.size})</option>
            <option value="missed">Missed / Needs Review ({missedSet.size})</option>
            <option value="mastered">Answered Correctly ({correctSet.size})</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-3">
          <span className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-cyan-400" />
            Showing {filtered.length.toLocaleString()} matching questions (Page {safePage + 1} of {totalPages.toLocaleString()})
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={safePage === 0}
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 cursor-pointer"
            >
              Prev
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={safePage >= totalPages - 1}
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Paginated Question List */}
      <div className="space-y-2.5">
        {pageItems.map((q) => {
          const isOpen = expandedId === q.id;
          const isCorrect = correctSet.has(q.id);
          const isMissed = missedSet.has(q.id) && !isCorrect;
          return (
            <div
              key={q.id}
              className="rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(isOpen ? null : q.id)}
                className="w-full text-left p-4 flex items-start justify-between gap-3 cursor-pointer"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">{q.id}</span>
                    <span className="px-1.5 py-0.5 rounded bg-cyan-950/70 text-cyan-300">{q.specRef}</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-300">{q.category}</span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-950/60 text-amber-300">{q.difficulty}</span>
                  </div>
                  <div className="text-sm font-medium text-slate-100 leading-snug">{q.prompt}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  {isMissed && <XCircle className="w-4 h-4 text-rose-400" />}
                  <span className="text-xs font-mono text-cyan-300">{isOpen ? 'Hide' : 'Inspect'}</span>
                </div>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 border-t border-slate-800/80 space-y-3 text-xs bg-slate-950/50">
                  {q.codeBlock && (
                    <pre className="p-3 rounded-lg bg-black/50 border border-slate-800 font-mono text-[11px] text-cyan-100 overflow-x-auto whitespace-pre-wrap">
                      {q.codeBlock}
                    </pre>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {q.options.map((o, i) => (
                      <div
                        key={i}
                        className={`p-2.5 rounded-lg border ${
                          i === q.correctIndex
                            ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100 font-medium'
                            : 'bg-slate-900/60 border-slate-800 text-slate-400'
                        }`}
                      >
                        <span className="font-mono mr-1.5">{String.fromCharCode(65 + i)}.</span> {o}
                      </div>
                    ))}
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-200">
                    <strong>Explanation:</strong> {q.explanation}
                    <div className="mt-1.5 text-amber-200 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span><strong>Memory Hook:</strong> {q.memoryTip}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
