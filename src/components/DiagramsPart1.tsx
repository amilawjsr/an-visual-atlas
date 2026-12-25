import React, { useState } from 'react';
import { Sliders, ShieldAlert, Cpu, Layers, ArrowRight, Play, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';

// ============================================================================
// STAGE 0 DIAGRAM: Evolution + 4 A's + Autonomy Slider & Responsibility/Accountability
// ============================================================================
export const OriginTimelineDiagram: React.FC = () => {
  const [selectedEra, setSelectedEra] = useState<'manual' | 'automated' | 'autonomous'>('autonomous');
  const [sliderLevel, setSliderLevel] = useState<number>(4);

  const eras = {
    manual: {
      title: 'Manual Operations (L0)',
      badge: 'Human = Doing & Deciding',
      input: 'Work Orders & PDF Specs',
      brain: 'Human Technicians (100% decisions & CLI execution)',
      limit: 'Does not scale to 5G slicing, cloud-native functions, or multi-vendor topologies.',
      verb: 'Manual',
      color: 'border-slate-500 bg-slate-800/70 text-slate-200',
    },
    automated: {
      title: 'Automated Execution (L1–L2)',
      badge: 'Automatic = "Doing" (Predefined Heuristics)',
      input: 'ECA Policies, Workflows, TOSCA Templates',
      brain: 'Human intelligence frozen at DESIGN TIME → scripts execute fixed recipes',
      limit: 'Breaks on unseen events! Cannot adapt or invent new recipes without human re-coding.',
      verb: 'Automatic / Autonomic',
      color: 'border-amber-500/70 bg-amber-950/30 text-amber-200',
    },
    autonomous: {
      title: 'Autonomous Operations (L3–L5)',
      badge: 'Autonomous = "Deciding" + Learning',
      input: 'Declarative INTENT (Goals, Utility, Constraints)',
      brain: 'AI & Closed Loops reason over Utility, adapt & learn from past outcomes',
      limit: 'Human retains legal ACCOUNTABILITY while delegating bounded operational RESPONSIBILITY.',
      verb: 'Autonomous',
      color: 'border-cyan-400/80 bg-cyan-950/40 text-cyan-100',
    },
  };

  const active = eras[selectedEra];
  const levelLabels = [
    'L0 Manual: Human executes & decides everything',
    'L1 Assisted: Online recording & repetitive sub-tasks',
    'L2 Partial AN: Static rules execute & analyze select units',
    'L3 Conditional AN: Real-time awareness + dynamic policies',
    'L4 High AN: Predictive cross-domain AI closed loops (Select Services)',
    'L5 Full AN: Cross-domain self-evolution across ALL scenarios',
  ];

  return (
    <div className="space-y-5">
      {/* Interactive 3-Stage Evolution Visual */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {(['manual', 'automated', 'autonomous'] as const).map((key, i) => {
          const isSel = selectedEra === key;
          const icons = ['📝', '⚙️', '🧠'];
          const labels = ['1. Manual Ops', '2. Automated (Policies)', '3. Autonomous (Intent)'];
          return (
            <button
              key={key}
              onClick={() => setSelectedEra(key)}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                isSel
                  ? 'border-cyan-400 bg-cyan-950/40 shadow-[0_0_24px_rgba(34,211,238,0.18)] scale-[1.01]'
                  : 'border-slate-700/70 bg-slate-900/60 hover:border-slate-500'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{icons[i]}</span>
                <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  {i === 0 ? 'L0' : i === 1 ? 'L1–L2' : 'L3–L5'}
                </span>
              </div>
              <div className="font-semibold text-sm text-white">{labels[i]}</div>
              <div className="text-xs text-slate-400 mt-1">
                {i === 0 ? 'Humans translate docs to CLI' : i === 1 ? 'Design-time recipes & scripts' : 'Runtime reasoning over Intent'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Era Inspection Card */}
      <div className={`p-4 rounded-xl border ${active.color}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h4 className="font-display font-bold text-base">{active.title}</h4>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-black/30 border border-white/15">{active.badge}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs mt-3">
          <div className="p-3 rounded-lg bg-black/25 border border-white/10">
            <div className="text-slate-400 uppercase font-mono text-[10px] mb-1">Primary Input</div>
            <div className="text-slate-100 font-medium">{active.input}</div>
          </div>
          <div className="p-3 rounded-lg bg-black/25 border border-white/10">
            <div className="text-slate-400 uppercase font-mono text-[10px] mb-1">Where Intelligence Lives</div>
            <div className="text-slate-100 font-medium">{active.brain}</div>
          </div>
          <div className="p-3 rounded-lg bg-black/25 border border-white/10">
            <div className="text-slate-400 uppercase font-mono text-[10px] mb-1">First-Principles Reality</div>
            <div className="text-slate-100 font-medium">{active.limit}</div>
          </div>
        </div>
      </div>

      {/* Interactive Slider of Autonomy + Accountability Constant */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
            <Sliders className="w-4 h-4" /> Interactive Slider of Autonomy (IG1230 Fig 2-1 &amp; 2-5)
          </div>
          <span className="text-xs font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
            Legal Accountability: ALWAYS 100% Human/CSP
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={5}
          value={sliderLevel}
          onChange={(e) => setSliderLevel(Number(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <span key={n} className={sliderLevel === n ? 'text-cyan-300 font-bold' : ''}>L{n}</span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
            <div className="text-[11px] text-slate-400 font-mono mb-1">Delegated Operational Responsibility</div>
            <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden flex">
              <div
                className="bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${sliderLevel * 20}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] mt-1.5">
              <span className="text-cyan-300">Machine Party: {sliderLevel * 20}%</span>
              <span className="text-slate-400">Human Party: {100 - sliderLevel * 20}%</span>
            </div>
          </div>
          <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center text-xs text-slate-200">
            {levelLabels[sliderLevel]}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 1 DIAGRAM: 3 Decoupled Layers + 4 Closed Loops + Legacy Integration Adapter
// ============================================================================
export const ThreeLayerArchDiagram: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'business' | 'service' | 'resource' | 'adapter'>('service');

  const details = {
    business: {
      title: 'Business Operations Layer (Commercialization)',
      intent: 'Business Intent (SLAs, Margin targets, CX, Partner Ecosystem)',
      loop: 'Business Closed Loop ↔ Service Ops + User E2E Loop',
      blocks: 'Digital Storefront, Customer/Business Portals, Contract & Order Management, Business Local AI',
      color: 'text-sky-300 border-sky-500/50 bg-sky-950/30',
    },
    service: {
      title: 'Service Operations Layer (Cross-Domain Orchestration)',
      intent: 'Service Intent (E2E Connectivity, Bandwidth, Latency, Availability)',
      loop: 'Service Closed Loop ↔ Multiple Resource ADs (Planning, Deploy, Maintain, Optimize)',
      blocks: 'Service Collaboration, E2E Assurance, Cross-Vendor Analysis, KaaS, Service Local AI',
      color: 'text-indigo-300 border-indigo-500/50 bg-indigo-950/30',
    },
    resource: {
      title: 'Resource Operations Layer (Single-Domain Autonomy)',
      intent: 'Resource Intent (Slice KPIs, NF Deployment, Optical/RAN Parameters)',
      loop: 'Resource Closed Loop (AADE fast loop inside each Autonomous Domain)',
      blocks: 'Autonomous Domains (RAN, Core, IP, Optical) + Network Elements + Site Intelligence',
      color: 'text-emerald-300 border-emerald-500/50 bg-emerald-950/30',
    },
    adapter: {
      title: 'AN-to-Non-AN Integration Adapter + Isolation Slider (IG1230 §3.6)',
      intent: 'Translates legacy imperative APIs 1:1 into Intent & synthesizes legacy responses',
      loop: 'Outbound calls pass via Intent Handler; Slider isolates failing brownfield systems (DOM-003)',
      blocks: '4 Adapter Duties: Sync state, Map pre-created intents, Generate dynamic intents, Synthesize responses',
      color: 'text-amber-300 border-amber-500/50 bg-amber-950/30',
    },
  };

  const d = details[activeLayer];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <svg viewBox="0 0 820 310" className="w-full min-w-[600px] h-auto select-none">
          {/* User E2E Closed Loop outer ring */}
          <rect x="18" y="12" width="560" height="286" rx="18" fill="rgba(14,165,233,0.05)" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="6 6" className="animate-flow" />
          <text x="34" y="32" fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">
            USER CLOSED LOOP (E2E ZERO-X: Wait · Touch · Trouble · Trust · Friction)
          </text>

          {/* Business Layer */}
          <g onClick={() => setActiveLayer('business')} className="cursor-pointer">
            <rect
              x="42" y="48" width="510" height="64" rx="12"
              fill={activeLayer === 'business' ? 'rgba(14,165,233,0.28)' : 'rgba(15,23,42,0.85)'}
              stroke={activeLayer === 'business' ? '#38bdf8' : '#334155'} strokeWidth={activeLayer === 'business' ? 2.5 : 1.5}
            />
            <text x="60" y="72" fill="#f8fafc" fontSize="14" fontWeight="700">1. Business Operations Layer</text>
            <text x="60" y="92" fill="#94a3b8" fontSize="11">Storefront · Portals · Contracts · Business Closed Loop</text>
            <rect x="405" y="64" width="132" height="30" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1" />
            <text x="471" y="83" textAnchor="middle" fill="#bae6fd" fontSize="11" fontFamily="JetBrains Mono">Business Intent</text>
          </g>

          {/* Animated Intent Arrow Down / Report Up I2 */}
          <line x1="250" y1="112" x2="250" y2="132" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrCyan)" />
          <line x1="340" y1="132" x2="340" y2="112" stroke="#34d399" strokeWidth="2" strokeDasharray="4 3" />
          <text x="295" y="126" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono">I2 (TMF921)</text>

          {/* Service Layer */}
          <g onClick={() => setActiveLayer('service')} className="cursor-pointer">
            <rect
              x="42" y="132" width="510" height="64" rx="12"
              fill={activeLayer === 'service' ? 'rgba(99,102,241,0.28)' : 'rgba(15,23,42,0.85)'}
              stroke={activeLayer === 'service' ? '#818cf8' : '#334155'} strokeWidth={activeLayer === 'service' ? 2.5 : 1.5}
            />
            <text x="60" y="156" fill="#f8fafc" fontSize="14" fontWeight="700">2. Service Operations Layer</text>
            <text x="60" y="176" fill="#94a3b8" fontSize="11">E2E Orchestration · Assurance · Cross-Domain Service Loop</text>
            <rect x="405" y="148" width="132" height="30" rx="8" fill="rgba(129,140,248,0.18)" stroke="#818cf8" strokeWidth="1" />
            <text x="471" y="167" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontFamily="JetBrains Mono">Service Intent</text>
          </g>

          {/* Animated Arrow I3 */}
          <line x1="250" y1="196" x2="250" y2="216" stroke="#818cf8" strokeWidth="2.5" />
          <line x1="340" y1="216" x2="340" y2="196" stroke="#34d399" strokeWidth="2" strokeDasharray="4 3" />
          <text x="295" y="210" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono">I3 (TMF921)</text>

          {/* Resource Layer */}
          <g onClick={() => setActiveLayer('resource')} className="cursor-pointer">
            <rect
              x="42" y="216" width="510" height="68" rx="12"
              fill={activeLayer === 'resource' ? 'rgba(16,185,129,0.26)' : 'rgba(15,23,42,0.85)'}
              stroke={activeLayer === 'resource' ? '#34d399' : '#334155'} strokeWidth={activeLayer === 'resource' ? 2.5 : 1.5}
            />
            <text x="60" y="240" fill="#f8fafc" fontSize="14" fontWeight="700">3. Resource Operations Layer (Single-Domain ADs)</text>
            <rect x="60" y="250" width="110" height="24" rx="6" fill="rgba(16,185,129,0.2)" stroke="#34d399" strokeWidth="1" />
            <text x="115" y="266" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="JetBrains Mono">AD: RAN</text>
            <rect x="180" y="250" width="110" height="24" rx="6" fill="rgba(16,185,129,0.2)" stroke="#34d399" strokeWidth="1" />
            <text x="235" y="266" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="JetBrains Mono">AD: Core</text>
            <rect x="300" y="250" width="110" height="24" rx="6" fill="rgba(16,185,129,0.2)" stroke="#34d399" strokeWidth="1" />
            <text x="355" y="266" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="JetBrains Mono">AD: Transport</text>
            <text x="478" y="266" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono">Resource Intent</text>
          </g>

          {/* Legacy Non-AN Integration Adapter Bridge */}
          <g onClick={() => setActiveLayer('adapter')} className="cursor-pointer">
            <line x1="552" y1="164" x2="612" y2="164" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 4" className="animate-flow" />
            <rect
              x="612" y="74" width="190" height="180" rx="14"
              fill={activeLayer === 'adapter' ? 'rgba(245,158,11,0.22)' : 'rgba(15,23,42,0.85)'}
              stroke={activeLayer === 'adapter' ? '#fbbf24' : '#475569'} strokeWidth={activeLayer === 'adapter' ? 2.5 : 1.5}
            />
            <text x="707" y="102" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">Integration Adapter</text>
            <text x="707" y="120" textAnchor="middle" fill="#94a3b8" fontSize="10">(1:1 per Legacy API)</text>
            <rect x="630" y="136" width="154" height="36" rx="8" fill="rgba(0,0,0,0.35)" stroke="#f59e0b" strokeWidth="1" />
            <text x="707" y="158" textAnchor="middle" fill="#fef3c7" fontSize="10" fontFamily="JetBrains Mono">Legacy OSS / EMS</text>
            <rect x="630" y="186" width="154" height="48" rx="8" fill="rgba(0,0,0,0.35)" stroke="#64748b" strokeWidth="1" />
            <text x="707" y="206" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600">Isolation Slider</text>
            <text x="707" y="222" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Disconnects failing peers</text>
          </g>
        </svg>
      </div>

      <div className={`p-4 rounded-xl border ${d.color} transition-all`}>
        <div className="font-display font-bold text-sm mb-2 flex items-center gap-2">
          <Layers className="w-4 h-4" /> {d.title}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-200">
          <div><span className="text-slate-400 block text-[10px] uppercase font-mono">Intent Payload</span>{d.intent}</div>
          <div><span className="text-slate-400 block text-[10px] uppercase font-mono">Closed Loop Role</span>{d.loop}</div>
          <div><span className="text-slate-400 block text-[10px] uppercase font-mono">Key Components</span>{d.blocks}</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 2 DIAGRAM: IG1251 9 Reference Points (I/F/K) + Interactive Call Flow Stepper
// ============================================================================
export const DomainRefPointsDiagram: React.FC = () => {
  const [selectedRef, setSelectedRef] = useState<string>('I3');
  const [flowStep, setFlowStep] = useState<number>(0);

  const refInfo: Record<string, { label: string; api: string; desc: string }> = {
    I1: { label: 'I1 — Vertical Intent (Consumer ↔ Business)', api: 'TMF921', desc: 'AN Consumer (B2B/B2C/B2B2X) sends Business Intent to Business Ops IM and receives top-level IntentReports.' },
    I2: { label: 'I2 — Vertical Intent (Business ↔ Service)', api: 'TMF921', desc: 'Business Ops IM translates customer SLAs into Service Intent southbound to Service Ops IM.' },
    I3: { label: 'I3 — Vertical Intent (Service ↔ Resource AD)', api: 'TMF921', desc: 'Service Ops IM decomposes E2E Service Intent into domain-specific Resource Intents for RAN, Core, and Transport ADs.' },
    F1: { label: 'F1 — Horizontal Business Federation', api: 'TMF921', desc: 'Peer-to-peer federation across Business Autonomous Domains (e.g. partner CSP ecosystems).' },
    F2: { label: 'F2 — Horizontal Service Federation', api: 'TMF921', desc: 'Peer-to-peer federation across Service Autonomous Domains.' },
    F3: { label: 'F3 — Horizontal Resource Federation', api: 'TMF921', desc: 'Neighboring Resource ADs (e.g. Access Slice AD ↔ Core Slice AD) negotiate directly without Service Ops micromanagement.' },
    K1: { label: 'K1 — Business AI/Knowledge Cloud Link', api: 'TMF919', desc: 'Connects Business Local Intelligence to cross-layer K&I Platform (training data, federated learning, AI models).' },
    K2: { label: 'K2 — Service AI/Knowledge Cloud Link', api: 'TMF919', desc: 'Connects Service Local Intelligence to cross-layer K&I Platform (AC, MT, KB, DS).' },
    K3: { label: 'K3 — Resource AI/Knowledge Cloud Link', api: 'TMF919', desc: 'Connects Resource AD Domain Intelligence (KG/KO/KB) & Site Intelligence to K&I Platform.' },
  };

  const callFlowSteps = [
    { step: '1–8 (Business Ops)', ref: 'I1', text: 'AN Consumer sends Business Intent (I1) → Business IM queries KB → CLM runs Analysis→Decision→Execution→Awareness → emits ServiceIntent (I2).' },
    { step: '9–17 (Service Ops)', ref: 'I2', text: 'Service Ops IM receives ServiceIntent (I2) → queries KB → CLM orchestrates E2E → emits ResourceIntent(s) southbound over I3 (e.g. Access + Core ADs).' },
    { step: '18–25 (Resource AD + NE/SI)', ref: 'I3', text: 'Resource AD IM → CLM Analysis→Decision→Execution → executes Action on Network Element (NE) → optional Site Intelligence (SI) → telemetry feeds back to CLM Awareness.' },
    { step: '26–30 (Report Turnaround)', ref: 'I3', text: 'Resource CLM reports outcome to Resource IM → IntentReport bubbles UP: I3 → Service IM → I2 → Business IM → I1 → AN Consumer (Loop Closed!).' },
  ];

  const activeInfo = refInfo[selectedRef];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <svg viewBox="0 0 840 330" className="w-full min-w-[620px] h-auto select-none">
          {/* Consumer */}
          <rect x="40" y="10" width="490" height="36" rx="10" fill="rgba(30,41,59,0.9)" stroke="#475569" />
          <text x="285" y="33" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">AN CONSUMERS (B2C · B2B · B2B2X · Internal Apps)</text>

          {/* K&I Platform Side Bar */}
          <rect x="640" y="64" width="180" height="252" rx="14" fill="rgba(139,92,246,0.14)" stroke="#a78bfa" strokeWidth="1.5" />
          <text x="730" y="88" textAnchor="middle" fill="#ddd6fe" fontSize="12" fontWeight="700">Knowledge &amp;</text>
          <text x="730" y="104" textAnchor="middle" fill="#ddd6fe" fontSize="12" fontWeight="700">Intelligence (K&amp;I)</text>
          {['App Catalog (AC)', 'Model Training (MT)', 'Knowledge Base (KB)', 'Data Services (DS)'].map((b, i) => (
            <g key={b}>
              <rect x="656" y={120 + i * 44} width="148" height="34" rx="8" fill="rgba(15,23,42,0.85)" stroke="#7c3aed" strokeWidth="1" />
              <text x="730" y={141 + i * 44} textAnchor="middle" fill="#e9d5ff" fontSize="10.5">{b}</text>
            </g>
          ))}

          {/* 3 Operational Layers with clickable F and K points */}
          {[
            { y: 66, name: 'Business Operations', sub: 'Digital Storefront · Portals · Local AI', f: 'F1', k: 'K1', iUp: 'I1', fill: 'rgba(14,165,233,0.14)', stroke: '#38bdf8' },
            { y: 146, name: 'Service Operations', sub: 'Planning · Deploy · Maintain · Optimize', f: 'F2', k: 'K2', iUp: 'I2', fill: 'rgba(99,102,241,0.16)', stroke: '#818cf8' },
            { y: 226, name: 'Resource Operations AD (Detailed)', sub: 'IM | DI (KG·KO·KB) | CLM (Aw·An·D·E) → NE + SI', f: 'F3', k: 'K3', iUp: 'I3', fill: 'rgba(16,185,129,0.16)', stroke: '#34d399' },
          ].map((row) => (
            <g key={row.f}>
              {/* Vertical I badge */}
              <line x1="285" y1={row.y - 20} x2="285" y2={row.y} stroke="#38bdf8" strokeWidth="2.5" />
              <g onClick={() => setSelectedRef(row.iUp)} className="cursor-pointer">
                <rect x="260" y={row.y - 20} width="50" height="20" rx="6" fill={selectedRef === row.iUp ? '#0284c7' : '#0f172a'} stroke="#38bdf8" strokeWidth="1.5" />
                <text x="285" y={row.y - 6} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">{row.iUp}</text>
              </g>

              {/* Layer Main Box */}
              <rect x="40" y={row.y} width="430" height="58" rx="12" fill={row.fill} stroke={row.stroke} strokeWidth="1.5" />
              <text x="58" y={row.y + 24} fill="#f8fafc" fontSize="13" fontWeight="700">{row.name}</text>
              <text x="58" y={row.y + 44} fill="#cbd5e1" fontSize="10.5">{row.sub}</text>

              {/* Horizontal Federation F badge */}
              <line x1="470" y1={row.y + 29} x2="532" y2={row.y + 29} stroke="#f472b6" strokeWidth="2" strokeDasharray="4 3" />
              <g onClick={() => setSelectedRef(row.f)} className="cursor-pointer">
                <rect x="484" y={row.y + 17} width="38" height="24" rx="6" fill={selectedRef === row.f ? '#db2777' : '#0f172a'} stroke="#f472b6" strokeWidth="1.5" />
                <text x="503" y={row.y + 33} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">{row.f}</text>
              </g>
              <rect x="532" y={row.y + 8} width="52" height="42" rx="8" fill="rgba(15,23,42,0.75)" stroke="#64748b" strokeDasharray="3 2" />
              <text x="558" y={row.y + 33} textAnchor="middle" fill="#94a3b8" fontSize="10">Peer AD</text>

              {/* K link to K&I */}
              <line x1="584" y1={row.y + 29} x2="640" y2={row.y + 29} stroke="#a78bfa" strokeWidth="2" />
              <g onClick={() => setSelectedRef(row.k)} className="cursor-pointer">
                <rect x="593" y={row.y + 17} width="38" height="24" rx="6" fill={selectedRef === row.k ? '#7c3aed' : '#0f172a'} stroke="#a78bfa" strokeWidth="1.5" />
                <text x="612" y={row.y + 33} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">{row.k}</text>
              </g>
            </g>
          ))}
        </svg>
      </div>

      {/* Selected Ref Point Callout */}
      <div className="p-4 rounded-xl bg-indigo-950/35 border border-indigo-500/40 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-mono text-indigo-300 uppercase">Selected Reference Point · Click any I/F/K badge above</div>
          <div className="font-display font-bold text-white text-sm mt-0.5">{activeInfo.label}</div>
          <div className="text-xs text-slate-300 mt-1">{activeInfo.desc}</div>
        </div>
        <span className="px-3 py-1.5 rounded-lg bg-indigo-500/20 border border-indigo-400/40 font-mono text-xs font-bold text-indigo-200">
          API: {activeInfo.api}
        </span>
      </div>

      {/* Interactive 30-Step Call Flow Player */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/70">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="text-xs font-mono uppercase text-emerald-300 flex items-center gap-1.5">
            <Play className="w-3.5 h-3.5" /> 30-Step E2E Intent Call Flow Stepper (IG1251 Fig 6-3)
          </div>
          <div className="flex gap-1.5">
            {callFlowSteps.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => {
                  setFlowStep(idx);
                  setSelectedRef(s.ref);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-mono cursor-pointer transition-all ${
                  flowStep === idx ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {s.step.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
        <div className="text-xs text-slate-200 bg-slate-950/70 p-3 rounded-lg border border-slate-800">
          <span className="font-bold text-emerald-300 mr-2">Steps {callFlowSteps[flowStep].step}:</span>
          {callFlowSteps[flowStep].text}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 3 DIAGRAM: Animated AADE Closed Loop + Layered AI + AI Safety Quadrants
// ============================================================================
export const ClosedLoopAIDiagram: React.FC = () => {
  const [activePhase, setActivePhase] = useState<'Aw' | 'An' | 'D' | 'E'>('An');
  const [safetyQuad, setSafetyQuad] = useState<1 | 2 | 3>(1);

  const phases = {
    Aw: { title: '1. Awareness (Aw)', desc: 'Collects config, performance, alarms, logs & 5D sensing (Flows, Resources, Topology, Events, Power); correlates multi-dimensional data & predicts advance risks.', tech: 'Site AI / Telemetry Probes' },
    An: { title: '2. Analysis (An)', desc: 'Runs AI inference & Knowledge Graph reasoning over current + historical trends to diagnose root cause, demarcate domain/NE, and propose candidate actions.', tech: 'Knowledge Graph + LSTM + RCA' },
    D: { title: '3. Decision (D)', desc: 'Evaluates proposals against Intent utility, risk thresholds, and policies — with Cooperative Human-Machine Slider & Request-to-Intervene (RTI) safety.', tech: 'RL Optimizer + Policy/Utility Engine' },
    E: { title: '4. Execution (E)', desc: 'Dispatches closed-loop config/remediation (NETCONF/TMF640/664 or child Intent), verifies SLA restoration, and feeds outcome back to Awareness & Intent Owner.', tech: 'Orchestrator + Self-Healing Actuators' },
  };

  const quadRisks = {
    1: {
      title: 'Quadrant 1 — Autonomous Learning, Benign Intent (5 Risks)',
      items: ['Unsafe exploration (dangerous trial-and-error)', 'Reward hacking (gaming naive metrics)', 'Negative side effects (collateral disruption)', 'Unsafe interruption (blocking human off-switch)', 'Absent supervisor (behaving differently unmonitored)'],
    },
    2: {
      title: 'Quadrant 2 — Human-Controlled, Benign Intent (4 Risks)',
      items: ['Lack of robustness (fails on out-of-distribution live data)', 'Bias (social/training-data prejudice)', 'Privacy handling (leaking training member data)', 'Explainability (opaque black-box models)'],
    },
    3: {
      title: 'Quadrant 3 — Human-Controlled, Malicious Intent',
      items: ['Adversarial attacks & malicious AI misuse → Defended by Security-by-Design Autonomous Domain (8 blocks: SIEM→SOAR, SDN cyber defense, biometric access, proxies, threat-intel ecosystem)'],
    },
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Interactive AADE Ring */}
        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-700/80">
          <div className="text-xs font-mono uppercase text-emerald-300 mb-2">Interactive AADE Cognitive Closed Loop (Click any blade)</div>
          <svg viewBox="0 0 380 230" className="w-full h-auto select-none">
            <circle cx="190" cy="115" r="74" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="8 6" className="animate-flow" />
            <circle cx="190" cy="115" r="36" fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth="1.5" />
            <text x="190" y="112" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="700">INTENT +</text>
            <text x="190" y="126" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="700">LOCAL KB</text>

            {[
              { id: 'Aw' as const, x: 190, y: 30, label: 'Awareness' },
              { id: 'An' as const, x: 305, y: 115, label: 'Analysis' },
              { id: 'D' as const, x: 190, y: 200, label: 'Decision' },
              { id: 'E' as const, x: 75, y: 115, label: 'Execution' },
            ].map((node) => (
              <g key={node.id} onClick={() => setActivePhase(node.id)} className="cursor-pointer">
                <rect
                  x={node.x - 54} y={node.y - 18} width="108" height="36" rx="10"
                  fill={activePhase === node.id ? '#059669' : '#0f172a'}
                  stroke={activePhase === node.id ? '#6ee7b7' : '#334155'} strokeWidth={activePhase === node.id ? 2.5 : 1.5}
                />
                <text x={node.x} y={node.y + 4} textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">{node.label}</text>
              </g>
            ))}
          </svg>
          <div className="p-3 rounded-lg bg-emerald-950/35 border border-emerald-500/30 text-xs mt-2">
            <div className="font-bold text-emerald-300">{phases[activePhase].title} · <span className="font-mono text-[11px] text-emerald-200">{phases[activePhase].tech}</span></div>
            <p className="text-slate-200 mt-1">{phases[activePhase].desc}</p>
          </div>
        </div>

        {/* 3-Tier Layered AI + Safety Quadrants */}
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-700/80">
            <div className="text-xs font-mono uppercase text-cyan-300 mb-2 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" /> 3-Tier Layered Intelligence (IG1230 Fig 8-1)
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-violet-950/40 border border-violet-500/30 flex justify-between items-center">
                <div><span className="font-bold text-violet-200">1. Cloud + AI</span> <span className="text-slate-400">· Sandbox Training, AutoML, Marketplace</span></div>
                <span className="font-mono text-[10px] text-violet-300">Global</span>
              </div>
              <div className="p-2.5 rounded-lg bg-sky-950/40 border border-sky-500/30 flex justify-between items-center">
                <div><span className="font-bold text-sky-200">2. Mgmt Layer + AI</span> <span className="text-slate-400">· Online Inference, Retrain (&lt;75%)</span></div>
                <span className="font-mono text-[10px] text-sky-300">Domain</span>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 flex justify-between items-center">
                <div><span className="font-bold text-emerald-200">3. NE + Site AI</span> <span className="text-slate-400">· Edge Chips + Federated Learning</span></div>
                <span className="font-mono text-[10px] text-emerald-300">Real-Time</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-700/80">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="text-xs font-mono uppercase text-rose-300 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" /> AI Safety Quadrants (IG1230 §2.3.4)
              </div>
              <div className="flex gap-1">
                {([1, 2, 3] as const).map((q) => (
                  <button
                    key={q}
                    onClick={() => setSafetyQuad(q)}
                    className={`px-2 py-0.5 rounded text-xs font-mono cursor-pointer ${
                      safetyQuad === q ? 'bg-rose-500 text-white font-bold' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    Q{q}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-xs font-semibold text-rose-200 mb-1.5">{quadRisks[safetyQuad].title}</div>
            <ul className="space-y-1 text-xs text-slate-300">
              {quadRisks[safetyQuad].items.map((item) => (
                <li key={item} className="flex items-start gap-1.5">
                  <span className="text-rose-400 mt-0.5">•</span> <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 4 DIAGRAM: LIVE INTERACTIVE L0-L5 + SCORING METHOD 1 vs METHOD 2 SIMULATOR
// ============================================================================
export const LevelsEvalSimDiagram: React.FC = () => {
  // Default initialized directly to IG1252 Table 5-19 Scenario 1 ("NE unreachable")!
  const [tasks, setTasks] = useState([
    { id: 'A1', name: 'Intent Interpretation', weight: 10, level: 3 },
    { id: 'B1', name: 'Visualized Monitoring', weight: 20, level: 4 },
    { id: 'B2', name: 'Fault Identification', weight: 15, level: 4 },
    { id: 'C1', name: 'Demarcation & Locating', weight: 10, level: 4 },
    { id: 'C2', name: 'Solution Generation', weight: 10, level: 3 },
    { id: 'D1', name: 'Evaluation & Decision', weight: 15, level: 2 },
    { id: 'E1', name: 'Solution Implementation', weight: 10, level: 4 },
    { id: 'E2', name: 'Service Verification', weight: 10, level: 4 },
  ]);

  const resetToSpecExample = () => {
    setTasks([
      { id: 'A1', name: 'Intent Interpretation', weight: 10, level: 3 },
      { id: 'B1', name: 'Visualized Monitoring', weight: 20, level: 4 },
      { id: 'B2', name: 'Fault Identification', weight: 15, level: 4 },
      { id: 'C1', name: 'Demarcation & Locating', weight: 10, level: 4 },
      { id: 'C2', name: 'Solution Generation', weight: 10, level: 3 },
      { id: 'D1', name: 'Evaluation & Decision', weight: 15, level: 2 },
      { id: 'E1', name: 'Solution Implementation', weight: 10, level: 4 },
      { id: 'E2', name: 'Service Verification', weight: 10, level: 4 },
    ]);
  };

  const updateTaskLevel = (id: string, level: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, level } : t)));
  };

  // Method 1: Weighted average
  const method1 = tasks.reduce((sum, t) => sum + (t.weight / 100) * t.level, 0);
  // Method 2: Bottleneck L_base + weighted bonus at L_base + 1
  const lBase = Math.min(...tasks.map((t) => t.level));
  const lExtra = lBase >= 5 ? 0 : tasks.reduce((sum, t) => sum + (t.level >= lBase + 1 ? t.weight / 100 : 0), 0);
  const method2 = lBase + lExtra;
  const bottlenecks = tasks.filter((t) => t.level === lBase);

  const dikwTiers = [
    { lvl: 1, name: 'Data', cog: 'Know What', desc: 'Online record (PM/MR)' },
    { lvl: 2, name: 'Information', cog: 'Static Rules', desc: 'Alarms & fixed thresholds' },
    { lvl: 3, name: 'Knowledge', cog: 'Know How', desc: 'Dynamic programmable policies' },
    { lvl: 4, name: 'Wisdom', cog: 'Know Why', desc: 'AI-assisted rule generation' },
    { lvl: 5, name: 'Self-Evolution', cog: 'Know All', desc: 'Full closed-loop self-evolution' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-mono uppercase text-amber-300">Live IG1252 Table 5-19 Simulator — Drag any task’s AN Level!</div>
          <p className="text-xs text-slate-400">Watch how improving bottleneck task <code className="text-amber-300">D1</code> jumps Method 2 dramatically compared to Method 1.</p>
        </div>
        <button
          onClick={resetToSpecExample}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs text-slate-200 flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset to IG1252 Table 5-19
        </button>
      </div>

      {/* Live Scoreboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-sky-950/40 border border-sky-500/40">
          <div className="text-[11px] font-mono uppercase text-sky-300">Scoring Method 1 (Weighted Avg)</div>
          <div className="text-3xl font-display font-bold text-white mt-1">L{method1.toFixed(2)}</div>
          <div className="text-[11px] text-slate-400 mt-1">Σ(W_ti × L_i) across all 8 tasks</div>
        </div>
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/50">
          <div className="text-[11px] font-mono uppercase text-amber-300">Scoring Method 2 (Bottleneck + Bonus)</div>
          <div className="text-3xl font-display font-bold text-amber-200 mt-1">L{method2.toFixed(2)}</div>
          <div className="text-[11px] text-amber-100/80 mt-1 font-mono">
            L_base = {lBase} + L_extra = {lExtra.toFixed(2)}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-rose-950/35 border border-rose-500/40">
          <div className="text-[11px] font-mono uppercase text-rose-300 flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" /> Active Bottleneck Task(s)
          </div>
          <div className="text-sm font-bold text-white mt-1.5">
            {bottlenecks.map((b) => `${b.id} (${b.name})`).join(', ')}
          </div>
          <div className="text-[11px] text-rose-200/80 mt-1">
            Stuck at L{lBase} — upgrading this unlocks L_base = {Math.min(5, lBase + 1)}!
          </div>
        </div>
      </div>

      {/* Interactive Task Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {tasks.map((t) => {
          const isBottleneck = t.level === lBase && lBase < 5;
          return (
            <div
              key={t.id}
              className={`p-3 rounded-lg border transition-all ${
                isBottleneck ? 'bg-rose-950/30 border-rose-500/50' : 'bg-slate-900/70 border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-slate-100">
                  <span className="font-mono text-amber-300 mr-1.5">{t.id}</span>
                  {t.name}
                  <span className="text-slate-500 ml-1.5">({t.weight}%)</span>
                </span>
                <span className={`font-mono font-bold px-2 py-0.5 rounded ${isBottleneck ? 'bg-rose-500/30 text-rose-200' : 'bg-amber-500/20 text-amber-200'}`}>
                  L{t.level}
                </span>
              </div>
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4, 5].map((lv) => (
                  <button
                    key={lv}
                    onClick={() => updateTaskLevel(t.id, lv)}
                    className={`flex-1 py-1 rounded text-[11px] font-mono cursor-pointer transition-all ${
                      t.level === lv
                        ? isBottleneck
                          ? 'bg-rose-500 text-white font-bold'
                          : 'bg-amber-400 text-slate-950 font-bold'
                        : 'bg-slate-800/90 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    L{lv}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Synchronized DIKW Pyramid Bar */}
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/80">
        <div className="text-[11px] font-mono uppercase text-slate-400 mb-2">DIKW Cognitive Pyramid Sync (Current Method 2 Floor: L{lBase})</div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {dikwTiers.map((tier) => {
            const reached = lBase >= tier.lvl;
            return (
              <div
                key={tier.lvl}
                className={`p-2.5 rounded-lg border text-xs transition-all ${
                  reached
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100'
                    : 'bg-slate-950/60 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span>L{tier.lvl}</span>
                  {reached && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="font-bold mt-0.5">{tier.name}</div>
                <div className="text-[10px] opacity-80">{tier.cog}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
