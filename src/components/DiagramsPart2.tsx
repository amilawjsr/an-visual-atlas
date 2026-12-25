import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle, Sparkles, GitBranch, Code2, Eye } from 'lucide-react';

// ============================================================================
// STAGE 5 DIAGRAM: Policy vs Intent + Conflict Resolution Visualizer
// ============================================================================
export const IntentFirstPrinciplesDiagram: React.FC = () => {
  const [scenario, setScenario] = useState<'explicit' | 'subsumption' | 'action'>('action');

  const conflicts = {
    explicit: {
      title: 'Explicit Logical Contradiction',
      intentA: 'Intent A (Security): "Encrypt ALL network slice links"',
      intentB: 'Intent B (Legacy Test): "Keep ALL links unencrypted"',
      outcome: 'Direct clash! Check Context overlap first — if scopes are disjoint (different user groups), NO conflict. If overlapping, prioritize via Global Utility & report degradation!',
      badge: 'Context Check Required',
      color: 'border-rose-500/50 bg-rose-950/30 text-rose-200',
    },
    subsumption: {
      title: 'Subsumption (False-Alarm Conflict!)',
      intentA: 'Intent A (Gold SLA): "Latency ≤ 10 ms"',
      intentB: 'Intent B (Platinum SLA): "Latency ≤ 5 ms"',
      outcome: 'NO conflict! Satisfying ≤ 5 ms automatically satisfies ≤ 10 ms (Subsumption). The handler enforces the tighter bound to keep BOTH intents 100% compliant.',
      badge: 'No Conflict — Tighter Bound Wins',
      color: 'border-emerald-500/50 bg-emerald-950/30 text-emerald-200',
    },
    action: {
      title: 'Conflicting Handling Actions (Shared Physical Knob)',
      intentA: 'Intent A (Coverage): "Maximize cell edge coverage (tilt antenna UP)"',
      intentB: 'Intent B (Capacity): "Maximize urban throughput (tilt antenna DOWN)"',
      outcome: 'Both intents look valid on paper, but their actions fight over ONE antenna tilt! Handler optimizes GLOBAL UTILITY to approach the Wanted Ideal System State and reports partial degradation to the lower-utility owner.',
      badge: 'Utility Optimization + Degradation Report',
      color: 'border-violet-500/50 bg-violet-950/35 text-violet-200',
    },
  };

  const c = conflicts[scenario];

  return (
    <div className="space-y-4">
      {/* Side-by-side Imperative Policy vs Declarative Intent */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-rose-500/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono uppercase text-rose-300 font-bold">❌ Imperative Policy ("HOW")</span>
            <span className="text-[10px] font-mono bg-rose-950/70 px-2 py-0.5 rounded text-rose-200">RFC 7575 (2015)</span>
          </div>
          <pre className="text-[11px] font-mono text-slate-300 bg-black/40 p-3 rounded-lg overflow-x-auto">{`IF cell_load > 85% AND hour == 18:
  SET antenna_tilt = -4 deg
  TRIGGER workflow_scale_UPF_v2()
# Breaks if unseen event occurs!`}</pre>
          <p className="text-xs text-slate-400 mt-2">Freezes human intelligence at design time. Strictly EXCLUDED from TM Forum Intent.</p>
        </div>

        <div className="p-4 rounded-xl bg-violet-950/35 border border-violet-400/60 shadow-[0_0_24px_rgba(139,92,246,0.14)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono uppercase text-violet-200 font-bold">✅ Declarative Intent ("WHAT")</span>
            <span className="text-[10px] font-mono bg-violet-900/70 px-2 py-0.5 rounded text-violet-100">IG1253 (2022)</span>
          </div>
          <pre className="text-[11px] font-mono text-violet-100 bg-black/40 p-3 rounded-lg overflow-x-auto">{`GOAL: Latency <= 10ms, Avail >= 99.999%
CONSTRAINT: Data stays in Germany
UTILITY: Platinum > Gold; Max Resource Utilization
# AI reasons & invents NEW recipes at runtime!`}</pre>
          <p className="text-xs text-violet-200/85 mt-2">Purely declarative, composable, persistent (assurance!), infra-agnostic &amp; measurable.</p>
        </div>
      </div>

      {/* Interactive Conflict Resolution Explorer */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="text-xs font-mono uppercase text-violet-300 font-semibold">Interactive Conflict Detection &amp; Resolution (IG1253 §18.2)</div>
          <div className="flex gap-1.5">
            {([
              ['action', 'Action Conflict'],
              ['explicit', 'Explicit Clash'],
              ['subsumption', 'Subsumption'],
            ] as const).map(([key, lbl]) => (
              <button
                key={key}
                onClick={() => setScenario(key)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-all ${
                  scenario === key ? 'bg-violet-500 text-white font-semibold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className={`p-4 rounded-xl border ${c.color}`}>
          <div className="flex flex-wrap justify-between gap-2 mb-2">
            <span className="font-display font-bold text-sm text-white">{c.title}</span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/30">{c.badge}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs my-2.5">
            <div className="p-2.5 rounded-lg bg-black/30 border border-white/10 text-slate-100">{c.intentA}</div>
            <div className="p-2.5 rounded-lg bg-black/30 border border-white/10 text-slate-100">{c.intentB}</div>
          </div>
          <p className="text-xs text-slate-100 mt-2">{c.outcome}</p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 6 DIAGRAM: 5-Phase DIDDO Lifecycle Ring + Live RACI Spotlight
// ============================================================================
export const LifecycleRaciDiagram: React.FC = () => {
  const [phase, setPhase] = useState<'Detection' | 'Investigation' | 'Definition' | 'Distribution' | 'Operation'>('Distribution');

  const phaseTasks: Record<string, { task: string; human: string; owner: string; handler: string; other: string; note: string }[]> = {
    Detection: [
      { task: 'Monitor operational state (handlers & infra)', human: '-', owner: 'R', handler: 'C', other: 'C', note: 'Owner watches incoming Intent Reports.' },
      { task: 'Identify the need to change intent', human: 'C', owner: 'R', handler: '-', other: '-', note: 'Human Consulted #1 (business/goal triggers)!' },
    ],
    Investigation: [
      { task: 'Investigate intent options', human: '-', owner: 'R', handler: 'C', other: 'C', note: 'Uses optional PROBE/ESTIMATE & BEST/PROPOSAL.' },
      { task: 'Feasibility assessment', human: '-', owner: 'I', handler: 'R', other: 'C', note: 'EXAM TRAP: Handler is R, Owner is I!' },
    ],
    Definition: [
      { task: 'Decide which intent details to use', human: '-', owner: 'R', handler: '-', other: '-', note: 'Pure Owner responsibility — formulates RDF Intent.' },
    ],
    Distribution: [
      { task: 'Register intent handling capability profile', human: '-', owner: '-', handler: 'R', other: 'I', note: 'Handler publishes RDF profile to Registry (I).' },
      { task: 'Select intent handler', human: '-', owner: 'R', handler: '-', other: 'C', note: 'Owner queries SPARQL Registry (C).' },
      { task: 'Communicate intent (SET / REMOVE)', human: '-', owner: 'R', handler: 'I', other: '-', note: 'Mandatory TMF921 lifecycle operation.' },
      { task: 'Assess and accept intent', human: '-', owner: 'I', handler: 'R', other: 'C', note: 'EXAM TRAP: Handler is R (accept or reject w/ reason)!' },
    ],
    Operation: [
      { task: 'Monitor underlying infrastructure', human: '-', owner: '-', handler: 'R', other: 'C', note: 'Handler senses domain telemetry.' },
      { task: 'Detect deviations', human: '-', owner: '-', handler: 'R', other: 'C', note: 'Handler compares state vs active intent pool.' },
      { task: 'Plan action', human: 'C', owner: 'C', handler: 'R', other: 'C', note: 'Human Consulted #2 (escalation) & Owner C (JUDGE/PREFERENCE)!' },
      { task: 'Execute action plan', human: '-', owner: '-', handler: 'R', other: 'C', note: 'Actuates domain or cascades child intents.' },
      { task: 'Report handling status (REPORT)', human: '-', owner: 'I', handler: 'R', other: 'C', note: 'Push report closes loop back to Owner Detection!' },
    ],
  };

  const badgeStyle = (v: string) =>
    v === 'R'
      ? 'bg-rose-500/30 text-rose-200 border-rose-400/50 font-bold'
      : v === 'C'
      ? 'bg-amber-500/25 text-amber-200 border-amber-400/40 font-semibold'
      : v === 'I'
      ? 'bg-sky-500/25 text-sky-200 border-sky-400/40'
      : 'bg-slate-800/60 text-slate-500 border-slate-700';

  return (
    <div className="space-y-4">
      {/* 5-Phase DIDDO Clickable Flow */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-700/70">
        {(['Detection', 'Investigation', 'Definition', 'Distribution', 'Operation'] as const).map((p, idx) => (
          <React.Fragment key={p}>
            <button
              onClick={() => setPhase(p)}
              className={`flex-1 min-w-[110px] py-2.5 px-3 rounded-xl border text-center cursor-pointer transition-all ${
                phase === p
                  ? 'bg-rose-500/25 border-rose-400 text-white shadow-[0_0_18px_rgba(244,63,94,0.2)]'
                  : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-600'
              }`}
            >
              <div className="text-[10px] font-mono text-rose-300">Phase {idx + 1}</div>
              <div className="text-xs font-bold mt-0.5">{p}</div>
            </button>
            {idx < 4 && <ArrowRight className="w-4 h-4 text-slate-500 hidden sm:block shrink-0" />}
          </React.Fragment>
        ))}
      </div>

      {/* Live RACI Table for Selected Phase */}
      <div className="rounded-xl border border-slate-700/80 overflow-hidden bg-slate-900/60">
        <div className="px-4 py-2.5 bg-slate-950/80 border-b border-slate-800 flex flex-wrap justify-between items-center gap-2">
          <span className="text-xs font-mono font-bold text-rose-300">IG1253 Table 1 RACI — {phase} Phase</span>
          <span className="text-[11px] text-slate-400">Note: "A" (Accountable) is NEVER a machine — always CSP / Beneficiary!</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-950/40 text-slate-400 font-mono text-[11px]">
              <tr>
                <th className="py-2.5 px-4">Operational Task</th>
                <th className="py-2.5 px-2 text-center">Human</th>
                <th className="py-2.5 px-2 text-center">Owner</th>
                <th className="py-2.5 px-2 text-center">Handler</th>
                <th className="py-2.5 px-2 text-center">Registry/Other</th>
                <th className="py-2.5 px-4">Memory Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {phaseTasks[phase].map((r) => (
                <tr key={r.task} className="hover:bg-slate-800/30">
                  <td className="py-2.5 px-4 font-medium text-slate-100">{r.task}</td>
                  {[r.human, r.owner, r.handler, r.other].map((val, idx) => (
                    <td key={idx} className="py-2.5 px-2 text-center">
                      <span className={`inline-block w-7 py-0.5 rounded border font-mono text-[11px] ${badgeStyle(val)}`}>{val}</span>
                    </td>
                  ))}
                  <td className="py-2.5 px-4 text-slate-300">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mandatory vs Optional Procedures strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/35">
          <div className="font-mono font-bold text-emerald-300 mb-1">MANDATORY Procedures (Every IMF)</div>
          <div className="flex gap-2 font-mono">
            <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-100">SET</span>
            <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-100">REMOVE</span>
            <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-100">REPORT (Push)</span>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-sky-950/30 border border-sky-500/35">
          <div className="font-mono font-bold text-sky-300 mb-1">OPTIONAL Negotiation Procedures (Capability Profile)</div>
          <div className="flex flex-wrap gap-2 font-mono">
            <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-100">PROBE / ESTIMATE</span>
            <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-100">BEST / PROPOSAL</span>
            <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-100">JUDGE / PREFERENCE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 7 DIAGRAM: Live Turtle RDF Triple Visualizer & 3-Layer Federation Stack
// ============================================================================
export const RdfFederationDiagram: React.FC = () => {
  const [selectedTriple, setSelectedTriple] = useState<number>(0);

  const triples = [
    {
      line: 'ex:Intent01  a  icm:Intent ;',
      subject: 'ex:Intent01',
      predicate: 'rdf:type (a)',
      object: 'icm:Intent',
      layer: 'Intent Common Model (TR290A — Mandatory)',
      insight: '`a` is Turtle shorthand for `rdf:type`. Semicolon `;` keeps `ex:Intent01` as the subject for the next line!',
    },
    {
      line: '  imo:owner  ex:OrderMgmtIMF ;',
      subject: 'ex:Intent01',
      predicate: 'imo:owner',
      object: 'ex:OrderMgmtIMF',
      layer: 'Base Ontology (TR292A — imo:)',
      insight: 'lowerCase `imo:owner` is an `rdf:Property` (Range: `imo:IntentManager`), distinct from UpperCase `imo:Owner` Class!',
    },
    {
      line: '  icm:hasExpectation  ex:E1, ex:E2 .',
      subject: 'ex:Intent01',
      predicate: 'icm:hasExpectation',
      object: 'ex:E1 & ex:E2',
      layer: 'Intent Common Model (TR290A)',
      insight: 'Comma `,` is an Object List — repeats BOTH Subject and Predicate! Domain inference knows Subject is `icm:Intent`; Range knows Objects are `icm:Expectation`.',
    },
    {
      line: 'ex:E1  a  sli:SliceExpectation ;  icm:target  _:slice .',
      subject: 'ex:E1',
      predicate: 'icm:target',
      object: '_:slice (Blank Node)',
      layer: 'Extension Model (SDO/TR291x) + Common Model',
      insight: '`sli:SliceExpectation` extends `icm:Expectation` via Model Federation without TM Forum approval. `_:slice` is a placeholder variable!',
    },
  ];

  const t = triples[selectedTriple];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Clickable Turtle Lines */}
        <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-700/80">
          <div className="text-xs font-mono uppercase text-teal-300 mb-2 flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5" /> Click any Turtle Line to Parse the RDF Triple
          </div>
          <div className="space-y-1.5 font-mono text-xs">
            {triples.map((row, idx) => (
              <button
                key={row.line}
                onClick={() => setSelectedTriple(idx)}
                className={`w-full text-left px-3 py-2.5 rounded-lg border transition-all cursor-pointer ${
                  selectedTriple === idx
                    ? 'bg-teal-950/60 border-teal-400 text-teal-100 shadow-[0_0_16px_rgba(20,184,166,0.2)]'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                {row.line}
              </button>
            ))}
          </div>
        </div>

        {/* Live S -> P -> O Visual Graph */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-teal-500/40 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-mono uppercase text-teal-300 mb-3">Decoded Knowledge Graph Triple (Subject → Predicate → Object)</div>
            <div className="flex flex-wrap items-center justify-center gap-2 my-3">
              <div className="px-3.5 py-2 rounded-xl bg-sky-950/70 border border-sky-400 text-center">
                <div className="text-[9px] font-mono uppercase text-sky-300">Subject</div>
                <div className="font-mono text-xs font-bold text-white">{t.subject}</div>
              </div>
              <div className="flex flex-col items-center px-2">
                <span className="text-[10px] font-mono text-teal-300 font-semibold">{t.predicate}</span>
                <div className="w-20 h-0.5 bg-teal-400 relative my-1">
                  <span className="absolute -right-1 -top-2 text-teal-400 text-xs">▶</span>
                </div>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-violet-950/70 border border-violet-400 text-center">
                <div className="text-[9px] font-mono uppercase text-violet-300">Object</div>
                <div className="font-mono text-xs font-bold text-white">{t.object}</div>
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-3">
            <div className="text-[11px] font-mono text-amber-300 bg-amber-950/40 border border-amber-500/30 px-2.5 py-1 rounded">
              Federation Tier: {t.layer}
            </div>
            <p className="text-xs text-slate-200">{t.insight}</p>
          </div>
        </div>
      </div>

      {/* 3-Layer Model Federation Stack */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-violet-950/35 border border-violet-500/40">
          <div className="font-mono font-bold text-violet-300">Tier 3: Extensions &amp; Info (Optional)</div>
          <p className="text-slate-300 mt-1">TR291x (Validity, Probing, Best, Guarantee, Utility) + 3GPP / Vendor KPIs. Zero central approval needed!</p>
        </div>
        <div className="p-3 rounded-xl bg-teal-950/45 border border-teal-400/60">
          <div className="font-mono font-bold text-teal-200">Tier 2: Intent Common Model (MANDATORY)</div>
          <p className="text-slate-200 mt-1">TR290 / TR290A / TR290B / TR290V (`icm:`). ONLY mandatory root model. IMFs talk via Ontology Intersection on TMF921.</p>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-600/60">
          <div className="font-mono font-bold text-slate-200">Tier 1: Base Ontology &amp; W3C Stack</div>
          <p className="text-slate-300 mt-1">TR292A–I + TR299 (`imo:, log:, quan:, set:, fun:, met:`) built on W3C RDF, RDFS, XSD &amp; OWL Time (`t:`).</p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 8 DIAGRAM: Interactive 8-Expectation + Context Turtle Intent Composer
// ============================================================================
export const ExpectationBuilderDiagram: React.FC = () => {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    delivery: true,
    property: true,
    metric: true,
    allocation: false,
    coexistence: true,
    sharing: true,
    connection: false,
    reporting: true,
    context: true,
  });

  const toggle = (k: string) => setEnabled((p) => ({ ...p, [k]: !p[k] }));

  const blocks: { key: string; label: string; binding: boolean; intentCode: string; reportNote: string }[] = [
    {
      key: 'delivery',
      label: '1. Delivery (SliceExpectation)',
      binding: true,
      intentCode: `    [ a imm:SliceExpectation ; imm:target _:slice ; imm:params [ tel:useSlice cat:Slice0001 ] ]`,
      reportNote: `SliceExpectationReport → _:slice replaced by inv:slice012345`,
    },
    {
      key: 'property',
      label: '2. Property (imm:oneOff)',
      binding: true,
      intentCode: `    [ a imm:PropertyExpectation ; imm:target _:slice ; imm:params [ sli:deploymentState [ a imm:oneOff rdf:value sli:up, sli:available ] ] ]`,
      reportNote: `PropertyExpectationReport → sli:deploymentState sli:available`,
    },
    {
      key: 'metric',
      label: '3. Min/Max Metrics',
      binding: true,
      intentCode: `    [ a imm:MaxMetricExpectation ; imm:target _:slice ; imm:params [ tel:latency 25 ] ] ,\n    [ a imm:MinMetricExpectation ; imm:target _:slice ; imm:params [ tel:availability 99.999 ] ]`,
      reportNote: `MaxMetricReport (latency 19 OK) + MinMetricReport (imm:paramsViolated [ availability 98.761 ])`,
    },
    {
      key: 'allocation',
      label: '4. Allocation (Geo/DC)',
      binding: true,
      intentCode: `    [ a imm:AllocationExpectation ; imm:target _:slice ; imm:params [ tel:allocateIn inv:dataCenter001 ] ]`,
      reportNote: `AllocationExpectationReport → confirmed in inv:dataCenter001`,
    },
    {
      key: 'coexistence',
      label: '5. Coexistance (Same DC)',
      binding: true,
      intentCode: `    [ a imm:CoexistanceExpectation ; imm:target _:app ; imm:params [ tel:mustCoexistInDCWith _:app1 ] ]`,
      reportNote: `CoexistanceExpectationReport → inv:app12345678 CoexistsInDCWith inv:app12345679`,
    },
    {
      key: 'sharing',
      label: '6. Sharing (Single-Tenant)',
      binding: true,
      intentCode: `    [ a imm:SharingExpectation ; imm:target _:slice ; imm:params [ tel:sharingRestriction tel:sameCustomer ] ]`,
      reportNote: `SharingExpectationReport → tel:exclusiveInstance`,
    },
    {
      key: 'connection',
      label: '7. Connection / Endpoints',
      binding: true,
      intentCode: `    [ a imm:ConnectivityExpectation ; imm:target _:slice ; imm:params [ tel:endpoints [ _:app, _:app1 ] ] ]`,
      reportNote: `ConnectivityExpectationReport → concrete endpoints inv:app12345678 & inv:app12345679`,
    },
    {
      key: 'reporting',
      label: '8. Reporting (Push)',
      binding: true,
      intentCode: `    [ a imm:ReportingExpectation ; imm:target ope:AppIntent01 ; imm:params [ imm:regularReporting tim:hourly ; imm:HandlingStateReached [ imm:degraded, imm:complient ] ] ]`,
      reportNote: `ReportingExpectationReport → HandlingStateReached imm:degraded`,
    },
    {
      key: 'context',
      label: '+ imm:Context (Non-Binding!)',
      binding: false,
      intentCode: `  imm:hasContext [ a imm:Context ; rdfs:comment "VIP Smart Factory customer" ]`,
      reportNote: `OMITTED from IG1253A IntentReport! (Non-binding guidance — never causes violation)`,
    },
  ];

  const activeExps = blocks.filter((b) => b.binding && enabled[b.key]);
  const turtleOut = `ope:AppIntent01 a imm:Intent ;\n  imm:owner ex:OrderMgmtIMF ;\n${
    activeExps.length
      ? `  imm:hasExpectation\n${activeExps.map((b) => b.intentCode).join(' ,\n')} ${enabled.context ? ';' : '.'}`
      : ''
  }${enabled.context ? `\n${blocks[8].intentCode} .` : ''}`;

  return (
    <div className="space-y-4">
      <div className="text-xs font-mono uppercase text-orange-300 flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5" /> Live IG1253A 8-Expectation + Context Composer (Toggle any crystal stamp!)
      </div>
      <div className="flex flex-wrap gap-2">
        {blocks.map((b) => (
          <button
            key={b.key}
            onClick={() => toggle(b.key)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-all ${
              enabled[b.key]
                ? b.binding
                  ? 'bg-orange-500/25 border-orange-400 text-orange-100'
                  : 'bg-sky-500/25 border-sky-400 text-sky-100'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
            }`}
          >
            {enabled[b.key] ? '✓ ' : '+ '}
            {b.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-950/90 border border-orange-500/35">
          <div className="text-[11px] font-mono text-orange-300 mb-2">Generated Turtle Intent (`imm:Intent`)</div>
          <pre className="text-[11px] font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-60">{turtleOut}</pre>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-emerald-500/35">
          <div className="text-[11px] font-mono text-emerald-300 mb-2">Mirror-Image `imm:IntentReport` Mapping</div>
          <div className="space-y-1.5 text-xs">
            {blocks
              .filter((b) => enabled[b.key])
              .map((b) => (
                <div
                  key={b.key}
                  className={`p-2 rounded-lg border ${
                    b.binding
                      ? 'bg-emerald-950/30 border-emerald-500/25 text-slate-200'
                      : 'bg-sky-950/30 border-sky-500/30 text-sky-200 italic'
                  }`}
                >
                  {b.reportNote}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 9 DIAGRAM: Interactive TR290B v3.6.0 Report Tree, Scope & Target Splitter
// ============================================================================
export const ReportingLoopDiagram: React.FC = () => {
  const [e1Compliant, setE1Compliant] = useState(true);
  const [e2Compliant, setE2Compliant] = useState(false);
  const [e2InScope, setE2InScope] = useState(false);
  const [obsMode, setObsMode] = useState(true);
  const [mixedCells, setMixedCells] = useState(true);

  const rootCompliant = e1Compliant && e2Compliant; // allOf

  return (
    <div className="space-y-4">
      <div className="text-xs font-mono uppercase text-fuchsia-300 flex items-center gap-1.5">
        <Eye className="w-3.5 h-3.5" /> Live TR290B v3.6.0 Intent Report Tree &amp; Target-Splitting Simulator
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
        <button
          onClick={() => setE1Compliant(!e1Compliant)}
          className={`p-2.5 rounded-lg border cursor-pointer font-mono ${e1Compliant ? 'bg-emerald-950/50 border-emerald-400 text-emerald-200' : 'bg-rose-950/50 border-rose-400 text-rose-200'}`}
        >
          ex:E1: {e1Compliant ? 'true' : 'false'}
        </button>
        <button
          onClick={() => setE2Compliant(!e2Compliant)}
          className={`p-2.5 rounded-lg border cursor-pointer font-mono ${e2Compliant ? 'bg-emerald-950/50 border-emerald-400 text-emerald-200' : 'bg-rose-950/50 border-rose-400 text-rose-200'}`}
        >
          ex:E2: {e2Compliant ? 'true' : 'false'}
        </button>
        <button
          onClick={() => setE2InScope(!e2InScope)}
          className={`p-2.5 rounded-lg border cursor-pointer font-mono ${e2InScope ? 'bg-fuchsia-950/50 border-fuchsia-400 text-fuchsia-200' : 'bg-slate-900 border-slate-700 text-slate-300'}`}
        >
          ex:E2 Scope: {e2InScope ? 'IN' : 'OUT'}
        </button>
        <button
          onClick={() => setObsMode(!obsMode)}
          className={`p-2.5 rounded-lg border cursor-pointer font-mono ${obsMode ? 'bg-cyan-950/50 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300'}`}
        >
          {obsMode ? 'ObservationReport' : 'BasicReport'}
        </button>
        <button
          onClick={() => setMixedCells(!mixedCells)}
          className={`p-2.5 rounded-lg border cursor-pointer font-mono ${mixedCells ? 'bg-amber-950/50 border-amber-400 text-amber-200' : 'bg-slate-900 border-slate-700 text-slate-300'}`}
        >
          500 Cells: {mixedCells ? 'Mixed (Split!)' : 'Uniform (1)'}
        </button>
      </div>

      {/* Live Output Tree */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl bg-slate-950/90 border border-fuchsia-500/40 font-mono text-[11px] text-slate-200 space-y-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-fuchsia-300 font-bold">ex:IR1 a icm:IntentReport</span>
            <span className={`px-2 py-0.5 rounded flex items-center gap-1 ${rootCompliant ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
              {rootCompliant ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
              icm:result {String(rootCompliant)}
            </span>
          </div>
          <div>icm:about ex:Intent1 ; <span className="text-slate-500"># log:allOf ( ex:E1 ex:E2 )</span></div>
          <div>icm:reportNumber "14"^^xsd:positiveInteger ;</div>
          <div>icm:reportGenerated [ t:inXSDDateTimeStamp "2024-07-04T13:30:10Z" ] ;</div>
          <div className={rootCompliant ? 'text-emerald-300' : 'text-rose-300'}>
            imo:handlingState {rootCompliant ? 'imo:StateCompliant' : 'imo:StateDegraded'} ;
          </div>
          {!rootCompliant && <div className="text-amber-300">imo:event ex:DegradesEvent123 ;</div>}
          <div>imo:updateState imo:StateNoUpdate ;</div>
          <div className="text-fuchsia-200">
            icm:resultFrom ex:ER1{e2InScope ? ', ex:ER2' : ''} .{' '}
            {!e2InScope && <span className="text-amber-300"># ex:E2 omitted by Scope, STILL evaluated!</span>}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/80 space-y-2.5 text-xs">
          <div className="font-mono font-bold text-cyan-300 flex items-center gap-1.5">
            <GitBranch className="w-3.5 h-3.5" /> Target Splitting &amp; Observation Engine
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
            <div className="font-semibold text-amber-300 mb-1">
              {mixedCells ? '⚡ Target Report SPLIT Active (TR290B §6.5.2)' : '✓ Unified Single TargetReport'}
            </div>
            <p className="text-slate-300">
              {mixedCells
                ? '497 compliant cells → ER1a + TargetReport (icm:targetCount 497, result true). 3 degraded cells → ER1b + partial TargetReport (icm:targetCount 3, result false). Zero dynamic-IRI bloat!'
                : 'All 500 cells share identical compliance → 1 ExpectationReport + 1 TargetReport (icm:targetCount 500).'}
            </p>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
            <div className="font-semibold text-cyan-300 mb-1">
              {obsMode ? '🔬 met:Observation Attached (ObservationReportingExpectation)' : '📋 Basic Report Mode (ReportingExpectation)'}
            </div>
            <p className="text-slate-300 font-mono text-[11px]">
              {obsMode
                ? `met:observed [ a met:Observation ; met:observedMetric ex:latency ; rdf:value "${e1Compliant ? '8ms' : '19ms'}"^^quan:quantity ]`
                : 'Only boolean icm:result is returned — zero metric telemetry overhead.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
