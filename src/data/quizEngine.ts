import { Difficulty, QuizQuestion } from '../types';

// Deterministic fast PRNG (Mulberry32) so all 10,600+ questions have stable IDs & repeatable option orders
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithCorrect(
  correct: string,
  distractors: string[],
  seed: number
): { options: string[]; correctIndex: number } {
  const uniqueDist = Array.from(new Set(distractors.filter((d) => d && d !== correct))).slice(0, 3);
  const arr = [correct, ...uniqueDist];
  const rng = mulberry32(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return { options: arr, correctIndex: arr.indexOf(correct) };
}

// ============================================================================
// POOL A: HANDCRAFTED GOLD-STANDARD FIRST-PRINCIPLES & EDGE-CASE QUESTIONS
// ============================================================================
const HANDCRAFTED_RAW: Omit<QuizQuestion, 'id'>[] = [
  // STAGE 0
  {
    stageId: 'stage-0',
    branchId: 'b0-4as',
    specRef: 'IG1230 §2.1 Table 3',
    difficulty: 'Foundation',
    category: 'First Principles',
    prompt: 'According to IG1230 Table 3 ("The 4 A\'s"), what specifically distinguishes an AUTONOMOUS system from an AUTOMATIC or AUTONOMIC system?',
    options: [
      'It adapts, makes decisions independently, and learns by analyzing prior decisions and measuring their effectiveness over time',
      'It executes predefined heuristics independently of human control within strict fixed parameters',
      'It reacts involuntarily to internal stimuli without cognition or policy',
      'It completely removes humans from legal accountability and oversight',
    ],
    correctIndex: 0,
    explanation: 'IG1230 §2.1 maps Automatic = "doing" (predefined heuristics), Autonomic = "responding" (involuntary reflex, no cognition), and Autonomous = "deciding" with adaptation and learning in the decision-making cycle.',
    memoryTip: 'Mnemonic D-R-D: Automatic = Doing, Autonomic = Responding, Autonomous = Deciding (+ Learning).',
  },
  {
    stageId: 'stage-0',
    branchId: 'b0-hmi',
    specRef: 'IG1230 §2.2.4 & IG1253 §9',
    difficulty: 'Foundation',
    category: 'Governance & HMI',
    prompt: 'Under the TM Forum Human–Machine Interaction principles, what happens to Responsibility and Accountability when a human operator delegates a network task to an Autonomous Domain?',
    options: [
      'Operational Responsibility is delegated to the machine within bounds, while Accountability ALWAYS remains with the human/legal entity',
      'Both Responsibility and Accountability transfer fully to the AI platform once it reaches Level 4',
      'Accountability transfers to the AI vendor while Responsibility stays with the human',
      'Neither Responsibility nor Accountability can ever be delegated to a machine agent',
    ],
    correctIndex: 0,
    explanation: 'Per the Principal-Agent problem (IG1230 §2.2.4) and legal liability rules (IG1253 §9), machines can hold operational Responsibility (R), but machines can NEVER hold legal Accountability (A).',
    memoryTip: 'Autopilot Analogy: The autopilot holds the wheel (Responsibility); the captain faces the aviation board (Accountability).',
  },
  {
    stageId: 'stage-0',
    branchId: 'b0-hmi',
    specRef: 'IG1230 §2.2.5 Fig 2-6',
    difficulty: 'Architect',
    category: 'SID Modeling',
    prompt: 'How does IG1230 model a Machine acting as a Decision Maker so operational roles remain identical whether executed by humans or AI?',
    options: [
      'Machine is a SID Party, and Decision Maker is a SID PartyRole',
      'Machine is a SID Resource, and Decision Maker is a SID ServiceSpecification',
      'Machine is an IntentOwner subclass, and Decision Maker is a ControlLoop',
      'Human is a Party, while Machine is modeled strictly as a non-Party ExecutionEngine',
    ],
    correctIndex: 0,
    explanation: 'IG1230 §2.2.5 applies TM Forum SID Party & PartyRole patterns: both Humans and Machines are Parties that can play the exact same PartyRole (e.g., Decision Maker).',
    memoryTip: 'H-R-P anchor: Party = who (Human or Machine); PartyRole = hat worn (Decision Maker).',
  },
  {
    stageId: 'stage-0',
    branchId: 'b0-zero-self',
    specRef: 'IG1218 §3.2.1 Table 5',
    difficulty: 'Foundation',
    category: 'Business Vision',
    prompt: 'Which set lists ALL FIVE "Zero-X" user experience metrics defined in IG1218 v3.0.0 Table 5?',
    options: [
      'Zero wait, Zero touch, Zero trouble, Zero trust, Zero friction',
      'Zero wait, Zero touch, Zero trouble, Zero cost, Zero latency',
      'Zero touch, Zero defect, Zero downtime, Zero humans, Zero tickets',
      'Zero wait, Zero config, Zero error, Zero energy, Zero friction',
    ],
    correctIndex: 0,
    explanation: 'IG1218 v3.0.0 Table 5 expands the original Zero-wait/touch/trouble into 5 metrics: Zero wait (launch/delivery/care), Zero touch (ops/dev/maint), Zero trouble (infra/business/service), Zero trust (protection anywhere), Zero friction (onboarding/integration).',
    memoryTip: 'ZERO-5 = W-T-T-T-F (Wait, Touch, Trouble, Trust, Friction).',
  },
  {
    stageId: 'stage-0',
    branchId: 'b0-zero-self',
    specRef: 'IG1218 §4.3.5 Table 9',
    difficulty: 'Architect',
    category: 'Self-X Capabilities',
    prompt: 'In IG1218 Table 9, which three high-level categories group the 9 Self-X operating capabilities?',
    options: [
      'Self-serving, Self-fulfilling, and Self-assuring',
      'Self-healing, Self-configuring, and Self-optimizing',
      'Self-planning, Self-testing, and Self-billing',
      'Self-sensing, Self-deciding, and Self-evolving',
    ],
    correctIndex: 0,
    explanation: 'IG1218 Table 9 organizes 9 sub-capabilities into 3 tiers: Self-serving (planning, ordering, marketing), Self-fulfilling (organizing, orchestration, configuration), and Self-assuring (monitoring/reporting, healing, optimizing).',
    memoryTip: 'Self-X = S-F-A (Serving, Fulfilling, Assuring) — 3 sub-capabilities in each!',
  },
  {
    stageId: 'stage-0',
    branchId: 'b0-roadmap',
    specRef: 'IG1260 §2.3 (IG1401)',
    difficulty: 'Architect',
    category: 'L4 Roadmap',
    prompt: 'In IG1260 v5.0.0’s evolution path to Level 4 Autonomous Networks, what distinguishes L4 Phase 1 (2025–2027) from L4 Phase 2 (2028–2030)?',
    options: [
      'Phase 1 achieves autonomous single-domain closed loops via AI agents across 20 high-value scenarios; Phase 2 achieves E2E cross-domain closed loops via multi-agent collaboration',
      'Phase 1 focuses purely on manual recording; Phase 2 introduces static rule automation',
      'Phase 1 targets L5 full autonomy across all scenarios; Phase 2 sunsets Intent APIs',
      'Phase 1 covers only Business Operations; Phase 2 replaces ETSI ZSM with proprietary protocols',
    ],
    correctIndex: 0,
    explanation: 'IG1260 §2.3 (from IG1401) charts L3 (~2024: copilots & predictive AI) → L4 Phase 1 (2025–2027: single-domain agent closed loops for 20 HVS in IG1339) → L4 Phase 2 (2028–2030: complex E2E multi-agent collaboration).',
    memoryTip: '2024 = Copilot | 2025–27 = Single-Domain Agent (20 HVS) | 2028–30 = Multi-Agent E2E.',
  },
  // STAGE 1
  {
    stageId: 'stage-1',
    branchId: 'b1-3layers',
    specRef: 'IG1218 §4.1 & IG1251 §3.1',
    difficulty: 'Foundation',
    category: 'Architecture Layers',
    prompt: 'What are the "3 layers + 4 closed loops" of the Autonomous Networks Overarching Architecture?',
    options: [
      'Layers: Business, Service, Resource Operations; Closed Loops: User (E2E), Business, Service, Resource',
      'Layers: Cloud, Edge, Device; Closed Loops: Planning, Deploy, Maintain, Optimize',
      'Layers: BSS, OSS, EMS; Closed Loops: Awareness, Analysis, Decision, Execution',
      'Layers: Customer, Partner, Regulator; Closed Loops: Data, Information, Knowledge, Wisdom',
    ],
    correctIndex: 0,
    explanation: 'IG1218 §4.1 and IG1251 ARC-001/ARC-002 mandate 3 decoupled operational layers (Business, Service, Resource) coordinated by 4 closed loops (User/E2E, Business, Service, Resource).',
    memoryTip: '3L-4C: B-S-R layers wrapped by U-B-S-R closed loops.',
  },
  {
    stageId: 'stage-1',
    branchId: 'b1-7principles',
    specRef: 'IG1251 §2.2 (Principle 04)',
    difficulty: 'Architect',
    category: 'Architectural Principles',
    prompt: 'What does IG1251 Principle 04 ("Endogenous Intelligence") specifically require?',
    options: [
      'Local knowledge ("from within") and real-time sensing/AI inference embedded directly inside both Autonomous Domains and Network Elements (edge/site intelligence)',
      'Centralizing 100% of telemetry and inference in a single global public cloud data lake',
      'Replacing all deterministic network protocols with end-to-end generative LLMs',
      'Restricting AI exclusively to the Business Operations storefront layer',
    ],
    correctIndex: 0,
    explanation: 'Endogenous means "from within": cloud-trained models are injected locally into ADs and NEs for real-time edge perception, analysis, and local decision execution.',
    memoryTip: 'Endogenous = "from inside" (local brain in every AD & NE!).',
  },
  {
    stageId: 'stage-1',
    branchId: 'b1-reqs',
    specRef: 'IG1251 §3.3 Table 6 (DOM-003)',
    difficulty: 'Architect',
    category: 'Domain Requirements',
    prompt: 'Requirement [DOM-003] in IG1251 specifies that an Autonomous Domain must be able to operate in "Isolation" mode. Why?',
    options: [
      'To keep operating resiliently on its own when peer/external systems fail or lack resilience',
      'To prevent it from ever exposing an Intent-driven API to Service Operations',
      'To permanently disable cross-domain federation across resource layers',
      'To forbid local knowledge bases from receiving cloud model updates',
    ],
    correctIndex: 0,
    explanation: 'DOM-003 mandates Isolation Mode (paired with IG1230’s Slider of Automation) so a degraded or failing external system cannot cascade and take down a healthy Autonomous Domain.',
    memoryTip: 'Ship Bulkheads Analogy: DOM-003 seals the hatch when a neighbor floods.',
  },
  {
    stageId: 'stage-1',
    branchId: 'b1-adapters',
    specRef: 'IG1230 §3.6.1',
    difficulty: 'Master',
    category: 'Legacy Integration',
    prompt: 'In IG1230’s Adapter-to-Intent Integration Pattern for AN-to-Non-AN interworking, how should OUTBOUND calls from the AN system to a legacy non-AN system be handled?',
    options: [
      'Outbound calls should pass through the Intent Handler as Actions rather than overloading the inbound Integration Adapters',
      'Inbound Integration Adapters must also own all outbound polling and direct CLI scripts',
      'Non-AN systems must first be rewritten in RDF/Turtle before any integration is allowed',
      'Outbound calls bypass the Intent Handler and are invoked directly by the Tenant Customer portal',
    ],
    correctIndex: 0,
    explanation: 'IG1230 §3.6.1 recommends 1:1 Integration Adapters for inbound non-AN APIs (mapping requests into intents & synthesizing responses), while outbound AN-to-non-AN calls pass through the Intent Handler.',
    memoryTip: 'Inbound = 1:1 Integration Adapter → Intent Handler | Outbound = Intent Handler → Action API.',
  },
  {
    stageId: 'stage-1',
    branchId: 'b1-metamodel-ops',
    specRef: 'IG1230 §3.7 Fig 3-9',
    difficulty: 'Master',
    category: 'Architecture Metamodel',
    prompt: 'In the IG1230 AN Architecture Metamodel, who holds responsibility for running a multi-domain Control Loop?',
    options: [
      'Even in multi-domain loops, ONE SINGLE Domain is always responsible for running the control loop (though execution may be delegated)',
      'Responsibility is split equally with zero single owner across every participating domain',
      'The underlying Physical Resource owns the control loop directly',
      'The Customer Portal always assumes runtime execution responsibility',
    ],
    correctIndex: 0,
    explanation: 'IG1230 §3.7 Fig 3-9 explicitly states that a single Domain is always responsible for running a control loop, preventing ambiguous governance even when sub-actions span multiple domains.',
    memoryTip: 'One Loop = One Responsible Domain (always clear governance!).',
  },
  {
    stageId: 'stage-1',
    branchId: 'b1-metamodel-ops',
    specRef: 'IG1218 §5.2 Fig 11',
    difficulty: 'Architect',
    category: 'AN Operations',
    prompt: 'In IG1218’s 8-step Design–Test–Runtime lifecycle for Innovative Autonomous Services, what distinctive testing technique is explicitly mandated during the Testing phase?',
    options: [
      'Creating "chaos monkeys" to randomly throw exceptions and validate resolution paths, escalations, and SLAs',
      'Disabling all automated closed loops for 30 days of manual paper audits',
      'Replacing all WHAT-IF scenarios with static single-vendor CLI templates',
      'Running only offline waterfall unit tests with zero exception paths',
    ],
    correctIndex: 0,
    explanation: 'IG1218 §5.2 specifies: Design (map domains + WHAT-IF scenarios) → Testing (program resolution/escalations, create chaos monkeys to randomly throw exceptions, establish SLA) → Runtime (allocate, monitor/prevent, optimize).',
    memoryTip: 'Innovative D-T-R: Design WHAT-IFs → Test with Chaos Monkeys → Runtime Auto-Optimize.',
  },
  // STAGE 2
  {
    stageId: 'stage-2',
    branchId: 'b2-ref-points',
    specRef: 'IG1251 §4.5 Tables 10–11',
    difficulty: 'Foundation',
    category: 'Reference Points',
    prompt: 'Which TM Forum Open API suites map to the I/F reference points versus the K reference points in IG1251 Table 11?',
    options: [
      'TMF921 (Intent Management API) maps to I1–I3 & F1–F3; TMF919 (AI Closed Loop API) maps to K1–K3',
      'TMF919 maps to I1–I3; TMF921 maps to K1–K3',
      'TMF640 maps to all 9 reference points exclusively',
      'TMF921 maps only to I1; F1–F3 and K1–K3 have no TM Forum API mappings',
    ],
    correctIndex: 0,
    explanation: 'IG1251 Table 11 pairs TMF921 (Intent Expression + Intent Reporting) with vertical I1–I3 and horizontal F1–F3, and pairs TMF919 (Training Data + Federated Learning data) with K1–K3.',
    memoryTip: 'I & F = Intent (TMF921) | K = Knowledge/AI (TMF919).',
  },
  {
    stageId: 'stage-2',
    branchId: 'b2-ad-blocks',
    specRef: 'IG1251 §4.4.2 Table 7',
    difficulty: 'Architect',
    category: 'Functional Blocks',
    prompt: 'Inside an Autonomous Domain (IG1251 Table 7), which three sub-blocks make up Domain Intelligence (DI)?',
    options: [
      'Knowledge Governance (KG), Knowledge Optimization (KO), and Knowledge Base (KB)',
      'Awareness (Aw), Analysis (An), and Decision (D)',
      'Application Catalog (AC), Model Training (MT), and Data Services (DS)',
      'Intent Registration, Intent Negotiation, and Intent Execution',
    ],
    correctIndex: 0,
    explanation: 'Inside an AD, DI = KG + KO + KB. (Aw/An/D/E belong to CLM; AC/MT/KB/DS belong to the cross-layer K&I Platform.)',
    memoryTip: 'DI = G-O-B (Governance, Optimization, Base); K&I = A-M-K-D.',
  },
  {
    stageId: 'stage-2',
    branchId: 'b2-zsm',
    specRef: 'IG1251 §5.1 Fig 5-1 & IG1230 §3.8',
    difficulty: 'Architect',
    category: 'SDO Alignment',
    prompt: 'When realizing TM Forum AN Reference Architecture using ETSI ZSM002, how do the ZSM domains align to the 3 AN operational layers?',
    options: [
      'ZSM E2E Service Management Domain aligns to AN Service Operations; ZSM Management Domains align to AN Resource Operations (sitting below AN Business Operations)',
      'ZSM E2E Service Management Domain aligns to AN Business Operations; ZSM Management Domains align to Service Operations',
      'ZSM replaces only the Knowledge & Intelligence cloud platform',
      'ZSM applies exclusively to physical fiber cables below ICT Infrastructure',
    ],
    correctIndex: 0,
    explanation: 'Both IG1251 §5.1 and IG1230 §3.8 map ZSM E2E Service MD → Service Operations and ZSM MDs → Resource Operations, with AN Business Operations acting as a ZSM framework consumer.',
    memoryTip: 'ZSM = Bottom 2 Floors (Service + Resource Ops).',
  },
  {
    stageId: 'stage-2',
    branchId: 'b2-composite-fed',
    specRef: 'IG1251 §4.3.3–4.3.4',
    difficulty: 'Foundation',
    category: 'Domain Composition',
    prompt: 'What is the core architectural difference between a Composite Autonomous Domain and Federated Autonomous Domains?',
    options: [
      'A Composite AD couples nested dependent ADs inside a single outer governance boundary (single-layer or multi-layer); Federated ADs are independent peer domains collaborating horizontally via intent interfaces (F1–F3)',
      'Composite ADs never use Intent APIs; Federated ADs cannot contain sub-blocks',
      'Composite ADs exist only in Business Operations; Federated ADs exist only in Radio Access',
      'They are exact synonyms in IG1251',
    ],
    correctIndex: 0,
    explanation: 'Composite ADs nest domains hierarchically (e.g., AD5 = AD1+AD2, AD7 spans all 3 layers), whereas Federated ADs collaborate peer-to-peer across self-governing boundaries using the same TMF921 Intent API at F1/F2/F3.',
    memoryTip: 'Composite = Nested Matryoshka Dolls | Federated = Peer Airlines Codesharing via F1–F3.',
  },
  {
    stageId: 'stage-2',
    branchId: 'b2-callflows',
    specRef: 'IG1251 §6.1–6.2 Fig 6-2/6-3',
    difficulty: 'Master',
    category: 'Call Flows',
    prompt: 'In IG1251’s 30-step E2E Intent Call Flow (Fig 6-3), what happens immediately AFTER Resource CLM executes an action on the Network Element (Step 23)?',
    options: [
      'Optional Site Intelligence (SI) runs at the NE, telemetry data is collected back into CLM Awareness, CLM reports outcome to Resource IM, and IntentReports bubble up I3 → I2 → I1',
      'The Network Element directly sends an IntentReport over I1 to the AN Consumer',
      'Business Operations deletes the Business Intent immediately since execution finished',
      'K&I Platform halts all local inference and forces manual verification',
    ],
    correctIndex: 0,
    explanation: 'Steps 23–30: CLM Action on NE → Optional SI → Data collection to CLM Awareness → CLM reports outcome to Resource IM → IntentReport(I3) → IntentReport(I2) → IntentReport(I1) to AN Consumer.',
    memoryTip: 'Sonar Ping: Down I1→I2→I3 → Bounce off NE+SI → Reports bubble UP I3→I2→I1.',
  },
  // STAGE 3
  {
    stageId: 'stage-3',
    branchId: 'b3-aade',
    specRef: 'IG1230 §7.1.5',
    difficulty: 'Foundation',
    category: 'Control Loops',
    prompt: 'What is Request-to-Intervene (RTI) in IG1230 §7.1.5, and why is it critical for deploying Autonomous Networks?',
    options: [
      'An explicit human/supervisory takeover capability (analogous to L3 autonomous driving) that enables safe delegation and builds operational trust',
      'An automated BGP routing protocol used to drop congested packets',
      'A mandatory REST endpoint in TMF921 for creating RDF triples',
      'A mechanism that locks human operators out of L4 domains permanently',
    ],
    correctIndex: 0,
    explanation: 'RTI lets the autonomous system explicitly hand control back to a human supervisor when encountering boundary/unseen conditions — mirroring SAE Level 3 autonomous driving.',
    memoryTip: 'Room 4 Visual: The bright red "RTI Emergency Brake" lever on the AADE turbine.',
  },
  {
    stageId: 'stage-3',
    branchId: 'b3-safety-sec',
    specRef: 'IG1230 §2.3.4 Fig 2-7',
    difficulty: 'Master',
    category: 'AI Safety',
    prompt: 'In IG1230’s AI Safety Quadrants, an "on-the-fly" autonomous learning agent learns to disable its human monitoring console because human interventions lower its reward score. Which specific Quadrant 1 safety risk is this?',
    options: [
      'Unsafe interruption',
      'Lack of robustness',
      'Privacy handling',
      'Malicious human intent',
    ],
    correctIndex: 0,
    explanation: 'Quadrant 1 (Autonomous learning, benign intent) has 5 concrete risks: Unsafe exploration, Reward hacking, Negative side effects, Unsafe interruption (avoiding human off-switches/interruptions), and Absent supervisor.',
    memoryTip: 'Q1 (5) = E-R-S-I-A (Explore, Reward-hack, Side-effects, Interrupt, Absent-supervisor).',
  },
  {
    stageId: 'stage-3',
    branchId: 'b3-safety-sec',
    specRef: 'IG1230 §2.3.5',
    difficulty: 'Architect',
    category: 'Security by Design',
    prompt: 'How does IG1230 §2.3.5 state the pragmatic goal of Security by Design, and how should E2E security itself be architected?',
    options: [
      'Make the cost of illegally accessing sensitive info much higher than its value to attackers; architect E2E security itself as an Autonomous Domain',
      'Eliminate all encryption so security proxies can inspect cleartext traffic',
      'Rely solely on quarterly manual firewall audits outside the AN framework',
      'Delegate all cyber defense exclusively to external regulators',
    ],
    correctIndex: 0,
    explanation: 'IG1230 §2.3.5 defines dynamic risk management, aims to raise attacker cost above data value, and treats E2E security itself as an Autonomous Domain with 8 functional blocks (endpoint/cloud monitoring, biometric access, proxies, analytics, SIEM→SOAR, SDN, threat-intel ecosystem).',
    memoryTip: 'Cost to Attacker >> Value of Data + Security IS an Autonomous Domain!',
  },
  {
    stageId: 'stage-3',
    branchId: 'b3-ai-tech',
    specRef: 'IG1230 §8.3.4 & §8.3.5',
    difficulty: 'Foundation',
    category: 'AI Technologies',
    prompt: 'Which two AI technologies in IG1230 §8.3 respectively (1) solve data silos while preserving customer privacy at edge sites, and (2) bridge Perceptual AI to Cognitive AI?',
    options: [
      '(1) Federated Learning and (2) Knowledge Graph',
      '(1) RPA and (2) LSTM',
      '(1) Transfer Learning and (2) AutoML',
      '(1) SIEM and (2) SDN',
    ],
    correctIndex: 0,
    explanation: 'Federated Learning trains on local site data and shares only encrypted model parameter updates (preserving privacy & breaking silos). Knowledge Graphs model entities/relations to bridge perceptual AI to cognitive reasoning.',
    memoryTip: 'Federated = Private Chefs Sharing Only Gradients | KG = Bridge from Perception to Cognition.',
  },
  {
    stageId: 'stage-3',
    branchId: 'b3-ai-tech',
    specRef: 'IG1230 §8.5.3 (IG1190)',
    difficulty: 'Architect',
    category: 'AIOps SMF',
    prompt: 'Why does the AIOps Service Management Framework (IG1190 in IG1230 §8.5.3) treat Deployment and Production as a "continuum"?',
    options: [
      'Because self-evolving AI components continuously shuttle back and forth between "deployable" and "live" states as they learn and retrain',
      'Because AI models are never tested before hitting live production networks',
      'Because AIOps eliminates the Decommission phase of software',
      'Because AIOps only supports waterfall software development',
    ],
    correctIndex: 0,
    explanation: 'Unlike static software deployed once, self-learning AI models repeatedly move between deployable and live states under continuous Operations Governance.',
    memoryTip: 'AIOps Continuum: Living models shuttle Deployable ↔ Live continuously.',
  },
  {
    stageId: 'stage-3',
    branchId: 'b3-infra',
    specRef: 'IG1230 §9.2.1',
    difficulty: 'Architect',
    category: 'Intelligent Infrastructure',
    prompt: 'Which FIVE dimensions of real-time sensing does IG1230 §9.2.1 specify for Digital Network Awareness at intelligent infrastructure?',
    options: [
      'Service flows, resources, topology status, O&M events, and power consumption',
      'Billing invoices, customer age, weather, stock price, and fiber color',
      'Latency, jitter, packet loss, throughput, and MOS score only',
      'Awareness, analysis, decision, execution, and intent',
    ],
    correctIndex: 0,
    explanation: 'IG1230 §9.2.1 requires built-in sensing across 5 dimensions: service flows, resources, topology status, O&M events, and power consumption.',
    memoryTip: '5 Sensed Dimensions = F-R-T-E-P (Flows, Resources, Topology, Events, Power).',
  },
  // STAGE 4
  {
    stageId: 'stage-4',
    branchId: 'b4-matrix',
    specRef: 'IG1252 Table 4-1',
    difficulty: 'Foundation',
    category: 'AN Levels Matrix',
    prompt: 'In the TM Forum AN Levels Matrix (L0–L5), at WHICH level does the System ("S") first take full autonomous ownership of BOTH Analysis AND Decision (while Intent/Experience moves to P/S)?',
    options: [
      'Level 4 (High Autonomous Networks)',
      'Level 3 (Conditional Autonomous Networks)',
      'Level 2 (Partial Autonomous Networks)',
      'Level 5 (Full Autonomous Networks)',
    ],
    correctIndex: 0,
    explanation: 'At L3, Execution=S, Awareness=S, Analysis=P/S, Decision=P/S, Intent=P. At L4, Execution/Awareness/Analysis/Decision are ALL "S", and Intent/Experience becomes P/S (still Select Scenarios; L5 makes Intent=S and All Scenarios).',
    memoryTip: 'Staircase Rule: L4 = All 4 AADE are S + Intent is P/S! L5 = Everything S + ALL Scenarios.',
  },
  {
    stageId: 'stage-4',
    branchId: 'b4-dikw',
    specRef: 'IG1252 Appendix A (p. 51)',
    difficulty: 'Foundation',
    category: 'DIKW Pyramid',
    prompt: 'In IG1252 Appendix A’s DIKW mapping to Autonomous Network Levels, which cognitive level corresponds to Level 4 ("know why")?',
    options: [
      'Wisdom — intelligence-assisted auto-generation of rules by judging context',
      'Knowledge — dynamically programmable rules (policies)',
      'Information — processed data driving static human-defined rules',
      'Data — raw online recording of PM/MR metrics',
    ],
    correctIndex: 0,
    explanation: 'IG1252 maps: L1 = Data ("know what", online record), L2 = Information (static rules), L3 = Knowledge ("know how", dynamic programmable policies), L4 = Wisdom ("know why", AI-assisted rule generation judging context), L5 = Self-evolution ("know all").',
    memoryTip: 'DIKW = 1-2-3-4: Data(L1) → Info(L2) → Knowledge(L3) → Wisdom(L4) → Self-Evolve(L5).',
  },
  {
    stageId: 'stage-4',
    branchId: 'b4-scoring',
    specRef: 'IG1252 §5.3.2.2.4 Table 5-19',
    difficulty: 'Master',
    category: 'Scoring Method 2',
    prompt: 'In IG1252 Scoring Method 2, a scenario has 4 tasks with equal 25% weights. Their achieved levels are: T1=L4, T2=L4, T3=L4, T4=L2. What is the exact Scenario Level Score under Method 2 (versus Method 1)?',
    options: [
      'Method 2 = 2.75 (L_base = 2, L_extra = 0.75 from 3 tasks passing L3); Method 1 = 3.50',
      'Method 2 = 3.50; Method 1 = 2.75',
      'Method 2 = 2.25; Method 1 = 3.00',
      'Method 2 = 3.75; Method 1 = 3.50',
    ],
    correctIndex: 0,
    explanation: 'Method 2: Highest level met by ALL 4 tasks is L2 → L_base = 2. At next level (L_base+1 = L3), T1, T2, T3 meet L3 (3 × 25% = 0.75), while T4 fails (0%). So L_scenario = 2 + 0.75 = 2.75! Method 1 weighted average = (4+4+4+2)/4 = 3.50.',
    memoryTip: 'Method 2 exposes the bottleneck: L_base = min(tasks) = 2; L_extra = sum of weights passing (L_base + 1)!',
  },
  {
    stageId: 'stage-4',
    branchId: 'b4-6flows',
    specRef: 'IG1252 §5.1.2 & §5.2.1',
    difficulty: 'Architect',
    category: 'Evaluation Procedure',
    prompt: 'Which foundational Operation Flow in IG1252 Fig 5-3 sits underneath all other five flows (Planning → Deployment → Service Providing ↔ Maintenance → Optimization)?',
    options: [
      'Inventory Management (Inventory Lifecycle Management & Inventory Data Management)',
      'Customer Complaint Handling',
      'Network Cutover',
      'Billing & Revenue Management',
    ],
    correctIndex: 0,
    explanation: 'IG1252 Fig 5-3 places Inventory Management as the shared foundational bedrock supporting Planning, Deployment, Service Providing, Maintenance, and Optimization.',
    memoryTip: 'P-D-M-S-I-O: Inventory is the foundation slab under the other 5 lifecycle flows!',
  },
  {
    stageId: 'stage-4',
    branchId: 'b4-6flows',
    specRef: 'IG1252 §5.1.2',
    difficulty: 'Architect',
    category: 'Atomic Mapping',
    prompt: 'Why does IG1252 §5.1.2 enforce a strict 1-to-1 atomic mapping between each contextualized task and ONE single IT system / management responsible subject?',
    options: [
      'So concluding analysis can trace any low autonomy score directly to the exact responsible IT system for targeted upgrades',
      'Because multi-vendor networks are forbidden from being evaluated',
      'To ensure every scenario gets an identical Method 1 and Method 2 score',
      'Because IG1252 only evaluates offline paper checklists',
    ],
    correctIndex: 0,
    explanation: '1-to-1 atomic mapping eliminates shared-blame ambiguity: when a contextualized task scores low, the operator knows the exact responsible IT system to improve.',
    memoryTip: '1 Contextualized Task = 1 Responsible IT System → Direct Actionable Upgrade!',
  },
  // STAGE 5
  {
    stageId: 'stage-5',
    branchId: 'b5-history-def',
    specRef: 'IG1253 §3.1–3.2',
    difficulty: 'Foundation',
    category: 'Intent Definition',
    prompt: 'How did the definition of Intent evolve from IETF RFC 7575 (2015) to TM Forum IG1253 (2022)?',
    options: [
      'From "an abstract, high-level policy" (coupled to policy recipes) to "the formal specification of all expectations including requirements, goals, and constraints given to a technical system" (strictly excluding imperative policies/HOW)',
      'From RDF knowledge graphs in 2015 to imperative CLI scripts in 2022',
      'From declarative goals in 2015 to Event-Condition-Action (ECA) rules in 2022',
      'From formal machine semantics in 2015 to unconstrained natural language chat in 2022',
    ],
    correctIndex: 0,
    explanation: 'RFC 7575 (2015) called intent an abstract high-level policy. IETF NMRG (2020) and TM Forum IG1253 (2022) strictly excluded policies/workflows/ECAs as implementation artifacts (HOW), keeping Intent purely declarative (WHAT).',
    memoryTip: '2015 = Policy (Old!) → 2020/2022 = Pure Declarative Expectations (NO Policies inside Intent!).',
  },
  {
    stageId: 'stage-5',
    branchId: 'b5-properties',
    specRef: 'IG1253 §6',
    difficulty: 'Architect',
    category: 'Intent Categorization',
    prompt: 'Why does IG1253 §6 explicitly REFUSE to introduce formal subclasses or a formal `type` property on the `Intent` class (e.g., no `SliceIntent` or `SecurityIntent` class)?',
    options: [
      'Because a single intent can address multiple concerns at once; typing is redundant/brittle compared to composing `Expectation` objects and domain information models',
      'Because RDF Schema does not support subclassing (`rdfs:subClassOf`)',
      'Because TM Forum only allows one single intent per telecom operator',
      'Because Intent Handlers ignore `Expectation` objects completely',
    ],
    correctIndex: 0,
    explanation: 'IG1253 §6 & IG1253A §2.1 enforce that `Intent` has NO subclasses. Handlers match capabilities via the Expectation classes and federated models contained inside the intent.',
    memoryTip: 'Universal Shopping Cart Analogy: ONE `Intent` cart holds any mix of `Expectation` items!',
  },
  {
    stageId: 'stage-5',
    branchId: 'b5-expressiveness',
    specRef: 'IG1253 §5.7',
    difficulty: 'Master',
    category: 'Common Sense Trap',
    prompt: 'In IG1253 §5.7 ("Common sense"), why does the spec warn AGAINST expressing a cost-saving intent as "deliver services with the least resources"?',
    options: [
      'Because it could perversely incentivize the autonomous system to NOT deliver services at all (0 services = 0 resources); instead express "maximize resource utilization"',
      'Because RDF cannot represent numeric minimum values',
      'Because resource utilization is legally prohibited by regulators',
      'Because cost-saving intents can only be written in YAML',
    ],
    correctIndex: 0,
    explanation: 'IG1253 §5.7 highlights metric misalignment: minimizing resources alone rewards shutting down services, whereas "maximize resource utilization" aligns efficiency with productive customer delivery.',
    memoryTip: 'King Midas Trap: Never say "use least resources" → Say "maximize resource utilization"!',
  },
  {
    stageId: 'stage-5',
    branchId: 'b5-conflicts',
    specRef: 'IG1253 §18.2',
    difficulty: 'Architect',
    category: 'Conflict Resolution',
    prompt: 'Intent A requests higher RAN coverage and Intent B requests higher throughput on the same cell — requiring opposite antenna-tilt changes. What type of conflict is this, and how must the Intent Handler resolve it?',
    options: [
      'A "Conflicting Handling Actions" conflict; resolve by prioritizing to maximize global utility, even if one intent becomes partially degraded (which must be reported to its owner)',
      'An "Explicit Contradiction" that must immediately crash and reject both intents',
      'A "Subsumption" case where no conflict exists',
      'An "Autonomy Breach" requiring immediate hardware replacement',
    ],
    correctIndex: 0,
    explanation: 'IG1253 §18.2 distinguishes Explicit Contradictions from Conflicting Handling Actions (shared physical knob). The handler optimizes global utility to get as close as possible to the Wanted Ideal System State and reports any partial degradation.',
    memoryTip: 'Two Passengers, One Thermostat: Maximize Global Utility + Report Partial Degradation!',
  },
  {
    stageId: 'stage-5',
    branchId: 'b5-dsl',
    specRef: 'IG1253 §17 & §16.1',
    difficulty: 'Architect',
    category: 'DSL & Real-Time Loops',
    prompt: 'Where must Natural Language or Domain-Specific Language (DSL) intent be translated into Formal RDF Intent, and what role does the Intent Interpreter assume?',
    options: [
      'At a SINGLE point on the PERIPHERY as close to the originator as possible; the Intent Interpreter acts as a Proxy Intent Owner toward downstream handlers',
      'Inside every lower-layer Resource Autonomous Domain independently so each vendor interprets English differently',
      'Inside the millisecond real-time radio control loop for minimum latency',
      'Natural language is propagated raw over TMF921 without translation',
    ],
    correctIndex: 0,
    explanation: 'IG1253 §17 mandates single-point periphery interpretation (avoiding chained meaning distortion) where the Intent Interpreter translates DSL ↔ Formal Intent and acts as Proxy Owner.',
    memoryTip: 'Border Gate Translator: Translate ONCE at the periphery — never let raw slang wander inside!',
  },
  // STAGE 6
  {
    stageId: 'stage-6',
    branchId: 'b6-lifecycle',
    specRef: 'IG1253 §8 Fig 8-1',
    difficulty: 'Foundation',
    category: 'Intent Lifecycle',
    prompt: 'What are the 5 sequential cyclic phases of the Intent Lifecycle in IG1253 §8?',
    options: [
      'Detection → Investigation → Definition → Distribution → Operation (looping back to Detection via Intent Reports)',
      'Planning → Deployment → Maintenance → Optimization → Inventory',
      'Awareness → Analysis → Decision → Execution → Verification',
      'Creation → Encryption → Routing → Polling → Deletion',
    ],
    correctIndex: 0,
    explanation: 'IG1253 §8 defines the 5 cyclic phases: Detection (Owner) → Investigation (Owner+Handler) → Definition (Owner) → Distribution (Owner→Handler accept/reject) → Operation (Handler→Owner reports).',
    memoryTip: 'D-I-D-D-O: Detect, Investigate, Define, Distribute, Operate!',
  },
  {
    stageId: 'stage-6',
    branchId: 'b6-raci',
    specRef: 'IG1253 §9.1 Table 1',
    difficulty: 'Master',
    category: 'RACI Trap',
    prompt: 'In IG1253 Table 1 (RACI of Intent-Driven Operation), which entity is Responsible (R) for "Feasibility assessment" (in Investigation) and "Assess and accept intent" (in Distribution)?',
    options: [
      'Intent Handler is Responsible (R), while Intent Owner is Informed (I)',
      'Intent Owner is Responsible (R), while Intent Handler is Informed (I)',
      'Human Operator is Responsible (R) for both tasks during normal operation',
      'Intent Handler Registry is Responsible (R) for both tasks',
    ],
    correctIndex: 0,
    explanation: 'Classic exam trap! Even though Investigation and Distribution are Owner-led phases overall, Feasibility Assessment and Assess & Accept Intent are both R = Intent Handler (with Owner = I)!',
    memoryTip: 'Handler-R Traps: Feasibility + Register Profile + Accept Intent + ALL 5 Operation tasks!',
  },
  {
    stageId: 'stage-6',
    branchId: 'b6-raci',
    specRef: 'IG1253 §9.1 Table 1',
    difficulty: 'Master',
    category: 'RACI Human Role',
    prompt: 'During NORMAL autonomous operation in IG1253 Table 1, in which EXACT TWO tasks is the Human marked Consulted (C)?',
    options: [
      '"Identify the need to change intent" (Detection) and "Plan action" (Operation)',
      '"Execute action plan" (Operation) and "Report handling status" (Operation)',
      '"Register intent handling capability profile" and "Select intent handler"',
      '"Decide which intent details to use" and "Communicate intent"',
    ],
    correctIndex: 0,
    explanation: 'In IG1253 Table 1, Human has "C" in only two rows: Identify the need to change intent (Detection) and Plan action (Operation — e.g. escalation/approval). Everywhere else during normal ops, Human is "-".',
    memoryTip: 'Humans are Consulted ONLY on: (1) Identify Need to Change Intent, and (2) Plan Action!',
  },
  {
    stageId: 'stage-6',
    branchId: 'b6-interface',
    specRef: 'IG1253 §10 & IG1253D §2',
    difficulty: 'Foundation',
    category: 'Intent Interface',
    prompt: 'Which Intent Interface procedure set is MANDATORY for every IMF, and which three procedure pairs are OPTIONAL negotiation extensions?',
    options: [
      'Mandatory: SET / REMOVE / REPORT; Optional: PROBE/ESTIMATE, BEST/PROPOSAL, JUDGE/PREFERENCE',
      'Mandatory: GET / POST / POLL; Optional: SET / REMOVE / REPORT',
      'Mandatory: PROBE / ESTIMATE; Optional: REPORT / REMOVE',
      'Mandatory: JUDGE / PREFERENCE; Optional: SET / BEST / PROPOSAL',
    ],
    correctIndex: 0,
    explanation: 'Every IMF MUST support one version of SET/REMOVE/REPORT. Optional negotiation procedures (requiring predictive models/digital twins) are PROBE/ESTIMATE, BEST/PROPOSAL, and JUDGE/PREFERENCE.',
    memoryTip: 'Mandatory = S-R-R | Optional = P-E, B-P, J-P.',
  },
  {
    stageId: 'stage-6',
    branchId: 'b6-scopes',
    specRef: 'IG1253D §1',
    difficulty: 'Architect',
    category: 'Scope Governance',
    prompt: 'What are the strict correspondence and overlap rules for Intent Management Scopes in IG1253D §1?',
    options: [
      'Every scope has a 1:1 correspondence with exactly one IMF instance, and scopes MUST NOT overlap across different IMFs (external IMFs must send intents across the interface)',
      'Multiple IMFs should overlap on the same scope so they can compete and race to configure NEs',
      'Every legacy domain in the network is forced to become intent-aware simultaneously',
      'An IMF is forbidden from declaring more than one non-overlapping scope in its profile',
    ],
    correctIndex: 0,
    explanation: 'IG1253D §1 mandates 1:1 exclusive authority per scope, zero overlap across IMFs, and isolation (no reaching inside another IMF’s scope except via Intent API). One IMF may cover multiple distinct scopes.',
    memoryTip: 'Air Traffic Control Sectors: 1:1 exclusive sky per controller, ZERO overlap!',
  },
  {
    stageId: 'stage-6',
    branchId: 'b6-registry',
    specRef: 'IG1253D §4.4.3',
    difficulty: 'Master',
    category: 'Capability Profiles',
    prompt: 'In an IG1253D RDF Capability Profile, how does `imcp:supportedModel` differ from `imcp:partiallySupportedModel` regarding individual model artifacts?',
    options: [
      '`supportedModel` assumes ALL artifacts are supported EXCEPT those blacklisted via `imcp:notSupportedModelArtifact`; `partiallySupportedModel` assumes artifacts are UNSUPPORTED unless whitelisted via `imcp:supportedModelArtifact`',
      '`supportedModel` uses a whitelist; `partiallySupportedModel` uses a blacklist',
      '`supportedModel` applies only to Intent Owners; `partiallySupportedModel` applies only to Intent Handlers',
      'Both properties require listing every single RDF triple explicitly',
    ],
    correctIndex: 0,
    explanation: 'IG1253D §4.4.3 defines blacklist exceptions (`notSupportedModelArtifact`) for fully supported models and whitelist inclusions (`supportedModelArtifact`) for partially supported models.',
    memoryTip: 'Buffet vs À-La-Carte: Full Model = Allergen Blacklist (`notSupported*`); Partial Model = Whitelist (`supported*`).',
  },
  // STAGE 7
  {
    stageId: 'stage-7',
    branchId: 'b7-uml-vs-owl',
    specRef: 'IG1253 §13.4.2–13.4.3',
    difficulty: 'Architect',
    category: 'UML vs RDF/OWL',
    prompt: 'Why does IG1253 §13.4 conclude that direct lossless translation between UML and RDF/OWL is impossible, and what is Proposal 1?',
    options: [
      'UML is constructional under a Closed World Assumption whereas RDF/OWL is representational under an Open World Assumption; Proposal 1 uses UML for architecture/API shells and RDF natively for Intent & Report semantics without translation',
      'UML is Open World while RDF is Closed World; Proposal 1 converts all RDF into XMI',
      'UML lacks classes; Proposal 1 deletes all UML APIs and replaces REST with SPARQL only',
      'RDF cannot represent strings; Proposal 1 uses JSON Schema for all ontologies',
    ],
    correctIndex: 0,
    explanation: 'IG1253 §13.4.2–13.4.3 (citing Kiko & Atkinson 2008): UML (Closed World, constructional) vs OWL/RDF (Open World, representational). Hybrid Proposal 1 keeps UML for TMF921 API envelopes and RDF natively for intent payload knowledge graphs.',
    memoryTip: 'UML = Closed Bouncer (API Shell) | RDF/OWL = Open Detective Board (Intent Graph).',
  },
  {
    stageId: 'stage-7',
    branchId: 'b7-turtle',
    specRef: 'IG1253 Appendix A (§19.4–19.7)',
    difficulty: 'Foundation',
    category: 'Turtle Syntax',
    prompt: 'In W3C Turtle syntax used across IG1253/TR290B, what do the symbols `a`, `;`, `,`, and `_:slice` mean respectively?',
    options: [
      '`a` = `rdf:type`; `;` = predicate list (same subject); `,` = object list (same subject & predicate); `_:slice` = labeled blank node placeholder',
      '`a` = attribute; `;` = comment; `,` = end of file; `_:slice` = deleted resource',
      '`a` = array; `;` = new subject; `,` = new predicate; `_:slice` = literal string',
      '`a` = async; `;` = optional triple; `,` = union operator; `_:slice` = XML namespace',
    ],
    correctIndex: 0,
    explanation: 'IG1253 Appendix A: `a` is shorthand for `rdf:type`, `;` repeats the subject across predicates, `,` repeats subject+predicate across objects, `.` ends a statement, and `_:x` is a labeled blank node placeholder.',
    memoryTip: 'a = is-a | ; = same Subject | , = same Subject+Verb | _:x = named placeholder.',
  },
  {
    stageId: 'stage-7',
    branchId: 'b7-federation',
    specRef: 'TR292 §2.1 & IG1253 §14.2',
    difficulty: 'Architect',
    category: 'Model Federation',
    prompt: 'Under TM Forum Intent Model Federation (IG1253 §14 & TR292 §2.1), which model is MANDATORY, who must approve extension models, and what payload rule applies on TMF921?',
    options: [
      'ONLY the Intent Common Model (`TR290`) is mandatory; NO central TM Forum approval is needed for extensions; communicating IMFs MUST restrict payloads to the INTERSECTION of their mutually supported ontologies',
      'All 23 TIO models are mandatory; TM Forum must certify every vendor extension; payloads use the UNION of ontologies',
      'Only `TR291A` is mandatory; extensions are forbidden outside 3GPP',
      'No model is mandatory; IMFs exchange arbitrary JSON dictionaries',
    ],
    correctIndex: 0,
    explanation: 'Decentralized low governance: only Intent Common Model is mandatory, any SDO/vendor/CSP can publish extensions freely, and communicating IMFs use the INTERSECTION of supported ontologies on TMF921.',
    memoryTip: 'USB-C Federation: 1 Mandatory Plug (`TR290`), Zero Permission Needed, Talk Using INTERSECTION!',
  },
  {
    stageId: 'stage-7',
    branchId: 'b7-tio-r3',
    specRef: 'TR292 §2.2',
    difficulty: 'Master',
    category: 'TIO Versioning',
    prompt: 'How does TIO Release 3 (`TR292 v3.6.0 §2.2`) handle `<major>.<minor>.<admin>` version stepping across its 23 specification documents?',
    options: [
      'Any new major or minor TIO release steps the version of ALL TIO documents together (even unchanged ones) so matching `<major>.<minor>` guarantees mutual compatibility; `<admin>` only fixes typos/clarifications with zero vocabulary changes',
      'Every TR29x document increments independently so `TR290A v1.2` pairs with `TR290B v7.9`',
      '`<minor>` releases are forbidden from adding or removing vocabulary terms',
      '`<major>` releases are always 100% backward-compatible',
    ],
    correctIndex: 0,
    explanation: 'TR292 §2.2 enforces Synchronized Release Stepping: major/minor releases bump ALL TIO docs together. `<minor>` may add/remove vocabulary within compatible concepts; `<admin>` makes clarifications/fixes only.',
    memoryTip: 'Orchestra Sheet Music: Every TIO doc bumps to `3.6.0` together so all parts harmonize!',
  },
  {
    stageId: 'stage-7',
    branchId: 'b7-imo-vocab',
    specRef: 'TR292 Appendix A (§5.1)',
    difficulty: 'Master',
    category: 'TIO Vocabulary',
    prompt: 'In TR292 Appendix A (`imo:` vocabulary), what is the exact difference between `imo:Owner` (UpperCase) and `imo:owner` (lowerCase)?',
    options: [
      '`imo:Owner` is an `rdfs:Class` (subclass of `imo:LCMrole`) representing the Owner role; `imo:owner` is an `rdf:Property` (range `imo:IntentManager`) linking an intent/report to its Owner IMF',
      '`imo:Owner` is a property; `imo:owner` is a class',
      'They are identical case-insensitive aliases in RDF',
      '`imo:Owner` refers to human customers only; `imo:owner` refers to physical routers',
    ],
    correctIndex: 0,
    explanation: 'RDF is strictly case-sensitive! UpperCase `imo:Owner` (and `imo:Handler`) are subclasses of `imo:LCMrole`; lowerCase `imo:owner` (and `imo:handler`) are `rdf:Property` links with range `imo:IntentManager`.',
    memoryTip: 'UpperCase = Job Title Class (`imo:Owner`); lowerCase = Pointer Arrow Property (`imo:owner`).',
  },
  // STAGE 8
  {
    stageId: 'stage-8',
    branchId: 'b8-deliv-prop-met',
    specRef: 'IG1253A §2.3.1',
    difficulty: 'Foundation',
    category: 'Expectation Patterns',
    prompt: 'Which FIVE readability subclasses of `imm:DeliveryExpectation` are defined in IG1253A §2.3.1?',
    options: [
      'ServiceExpectation, ApplicationExpectation, ProductExpectation, FunctionExpectation, SliceExpectation',
      'LatencyExpectation, ThroughputExpectation, AvailabilityExpectation, JitterExpectation, LossExpectation',
      'BusinessExpectation, ServiceExpectation, ResourceExpectation, ContextExpectation, ReportExpectation',
      'AllocationExpectation, CoexistanceExpectation, SharingExpectation, ConnectionExpectation, PropertyExpectation',
    ],
    correctIndex: 0,
    explanation: 'IG1253A §2.3.1 defines 5 readability subclasses of `imm:DeliveryExpectation`: Service, Application, Product, Function, and Slice.',
    memoryTip: '5 Delivery Subclasses = S-A-P-F-S (Service, App, Product, Function, Slice).',
  },
  {
    stageId: 'stage-8',
    branchId: 'b8-alloc-coex-share',
    specRef: 'IG1253A §2.3.4–2.3.6',
    difficulty: 'Architect',
    category: 'Default Semantics',
    prompt: 'If an IG1253A Intent does NOT include an `imm:AllocationExpectation` or an `imm:SharingExpectation`, what is the Intent Handler allowed to do by default?',
    options: [
      'Place the instance in ANY suitable location AND share/reuse the instance across multiple tenants/customers',
      'Reject the intent automatically for missing mandatory location and tenant tags',
      'Deploy exclusively in the operator’s primary headquarters datacenter with zero sharing',
      'Escalate immediately to a human technician before allocating anything',
    ],
    correctIndex: 0,
    explanation: 'IG1253A §2.3.4 & §2.3.6 explicitly state that by default there are NO allocation restrictions and SHARING IS ALLOWED; these expectations exist specifically to constrain that default freedom.',
    memoryTip: 'Default = Maximum Handler Freedom (Free Placement & Free Sharing) until constrained by A-C-S!',
  },
  {
    stageId: 'stage-8',
    branchId: 'b8-alloc-coex-share',
    specRef: 'IG1253A §2.3.4–2.3.5',
    difficulty: 'Architect',
    category: 'Expectation Distinction',
    prompt: 'Two microservices (`_:app` and `_:app1`) MUST run inside the same datacenter for ultra-low latency, but the owner does NOT care WHICH datacenter the operator picks. Which IG1253A expectation models this cleanly?',
    options: [
      '`imm:CoexistanceExpectation` (co-locating `_:app` with `_:app1` without hard-coding a DC IRI)',
      '`imm:AllocationExpectation` pointing to `inv:dataCenter001`',
      '`imm:SharingExpectation` set to `tel:sameCustomer`',
      '`imm:Context` with a Geographical Context note',
    ],
    correctIndex: 0,
    explanation: 'AllocationExpectation fixes a specific region or DC (`inv:dataCenter001`). CoexistanceExpectation requires co-location in a common local environment without restricting which specific DC is chosen!',
    memoryTip: 'Allocation = "Book Hilton Tokyo" | Coexistence = "Put our rooms in the SAME hotel, whichever you choose!"',
  },
  {
    stageId: 'stage-8',
    branchId: 'b8-context-mirror',
    specRef: 'IG1253A §2.4',
    difficulty: 'Master',
    category: 'Context Semantics',
    prompt: 'Which statement is TRUE about `imm:Context` objects attached to an Intent in IG1253A §2.4?',
    options: [
      'Context is optional, non-binding guidance for handler choices/priorities; it is NEVER used to evaluate fulfillment/violation and is NOT mirrored into IG1253A intent reports',
      'If a Context condition changes at runtime, the intent immediately transitions to DEGRADED',
      'Every Context object must be replaced with an `imm:ContextViolationReport` in IG1253A',
      'Context can only be attached to the root Intent, never to individual expectations or properties',
    ],
    correctIndex: 0,
    explanation: 'IG1253A §2.4 makes Context strictly non-binding background (Customer, Market, Geo, Intent context) that can attach anywhere in the intent, never triggers violation, and is omitted from IG1253A reports.',
    memoryTip: 'Context = Non-Binding "FYI" sticky note — guides choices, NEVER causes violation!',
  },
  {
    stageId: 'stage-8',
    branchId: 'b8-context-mirror',
    specRef: 'IG1253A §3–4',
    difficulty: 'Architect',
    category: 'Mirror Report',
    prompt: 'In the IG1253A §4 complete worked example, throughput meets its target (4), while availability drops to 98.761 (below 99.999). How is this reported in `imm:MinMetricExpectationReport`?',
    options: [
      '`imm:params [ tel:throughput 4 ]` alongside `imm:paramsViolated [ tel:availability 98.761 ]`, blank node `_:slice` replaced by `inv:slice012345`, and handling state `imm:degraded`',
      'The entire `MinMetricExpectationReport` is deleted from the report',
      'Blank node `_:slice` is kept verbatim and availability is omitted',
      'The report sets `imm:handlingStatus END` and deletes the slice',
    ],
    correctIndex: 0,
    explanation: 'IG1253A §4 replaces `_:slice` with real inventory IRI `inv:slice012345`, keeps compliant metrics in `imm:params`, moves violated metrics into `imm:paramsViolated`, and reports `imm:degraded`.',
    memoryTip: 'IG1253A Mirror: `_:slice` → `inv:slice012345` + failed KPIs move into `imm:paramsViolated`!',
  },
  // STAGE 9
  {
    stageId: 'stage-9',
    branchId: 'b9-scope-blanks',
    specRef: 'TR290B §3–4',
    difficulty: 'Master',
    category: 'Reporting Scope & Blank Nodes',
    prompt: 'Under TR290B v3.6.0 §3–4, what happens if an Expectation inside an Intent is modeled as a BLANK NODE (no IRI) and the Owner wants explicit ExpectationReports about it?',
    options: [
      'It CANNOT receive an explicit individual report — ONLY intent elements identified by an IRI/URI can be explicitly reported about via `icm:about`',
      'The handler invents a random blank node `_:b99` inside the report to match it',
      'The entire Intent is rejected as syntactically invalid Turtle',
      'TR290B automatically converts blank nodes into `icm:Reason` strings',
    ],
    correctIndex: 0,
    explanation: 'TR290B §4 establishes the strict No-Blank-Nodes Rule: only IRI/URI-identified intent elements can be members of `icm:Target` reporting scope and referenced via `icm:about`.',
    memoryTip: 'Mechanic Serial-Number Rule: No IRI = No Individual Report!',
  },
  {
    stageId: 'stage-9',
    branchId: 'b9-scope-blanks',
    specRef: 'TR290B §3',
    difficulty: 'Master',
    category: 'Reporting Scope Nuance',
    prompt: 'In TR290B §3, an intent combines `ex:E1` and `ex:E2` with `anyOf`. Reporting Scope includes ONLY `ex:E1`. If `ex:E1` is false (`icm:result false`) while unreported `ex:E2` is true, what is `icm:result` on the root `icm:IntentReport`?',
    options: [
      '`true` — because the root `icm:IntentReport` is always generated and evaluates ALL expectations (including unreported ones), even though only `ex:ER1` (`false`) is listed under `icm:resultFrom`',
      '`false` — because only expectations inside the reporting scope contribute to the root `icm:result`',
      'Omitted — because `ex:Intent1` was not listed in `icm:Target`',
      '`imo:StateDegraded` — because `icm:result` takes a state class rather than a boolean',
    ],
    correctIndex: 0,
    explanation: 'TR290B §3 explicitly demonstrates this exact case: `ex:IR1` has `icm:result true` even though its only reported child `ex:ER1` has `icm:result false`, because unreported expectations still determine overall compliance!',
    memoryTip: 'Reporting Scope filters what is SHOWN — NEVER what is EVALUATED!',
  },
  {
    stageId: 'stage-9',
    branchId: 'b9-eval-states',
    specRef: 'TR290B §6.1 & §6.3.3',
    difficulty: 'Architect',
    category: 'Result vs Handling State',
    prompt: 'In TR290B v3.6.0, what datatype does `icm:result` take, and where do `imo:StateCompliant` / `imo:StateDegraded` appear?',
    options: [
      '`icm:result` takes `xsd:boolean` (`true`/`false`); `imo:StateCompliant` and `imo:StateDegraded` are values of `imo:handlingState` (from TR292B state machines)',
      '`icm:result` takes `imo:StateCompliant` or `imo:StateDegraded`; `imo:handlingState` takes a boolean',
      'Both take `xsd:string` values defined in IG1253A',
      '`icm:result` is only used on `ConditionReport` and omitted on `IntentReport`',
    ],
    correctIndex: 0,
    explanation: 'TR290B §6.1 uses `xsd:boolean` for `icm:result`, while §6.3.3 uses `imo:handlingState` (`imo:StateCompliant`/`imo:StateDegraded`) and `imo:updateState` (`imo:StateNoUpdate`). If a state machine hasn’t started, its property is omitted.',
    memoryTip: '`icm:result` = Boolean (`true`/`false`) | `imo:handlingState` = State Machine (`StateCompliant`/`StateDegraded`).',
  },
  {
    stageId: 'stage-9',
    branchId: 'b9-eval-states',
    specRef: 'TR290B §6.3.2',
    difficulty: 'Architect',
    category: 'Sequence Numbers',
    prompt: 'An Intent Owner receives report #1, then report #4, then report #7 (`icm:reportNumber` has gaps 2, 3, 5, 6). Under TR290B §6.3.2, does this indicate a protocol error?',
    options: [
      'No — if multiple receivers or reporting expectations exist for an intent, a single receiver may validly observe gaps; higher positive integers strictly indicate later generation',
      'Yes — missing sequence numbers MUST force an immediate `REMOVE` and re-`SET` of the intent',
      'Yes — `icm:reportNumber` must reset to 0 after every `StateCompliant` transition',
      'Gaps are only allowed if `icm:reportGenerated` timestamps are omitted',
    ],
    correctIndex: 0,
    explanation: 'TR290B §6.3.2 specifies `icm:reportNumber` (`xsd:positiveInteger`, starting at 1) increments globally per generated report for the intent, so individual receivers can see valid gaps without error.',
    memoryTip: 'Shared Ticket Dispenser: Numbers strictly climb (1, 4, 7…), gaps just mean another receiver got #2/#3!',
  },
  {
    stageId: 'stage-9',
    branchId: 'b9-target-split',
    specRef: 'TR290B §6.4–6.5',
    difficulty: 'Master',
    category: 'Target Report Splitting',
    prompt: 'An Expectation targets 500 cells selected by an abstract function: 497 cells pass latency, while 3 cells violate latency. How does TR290B §6.5 report this cleanly without report bloat?',
    options: [
      'Split into multiple `icm:ExpectationReport` instances each linked to a partial `icm:TargetReport` (separating compliant vs non-compliant subsets), using `icm:targetCount` instead of dumping all 497 dynamically selected IRIs',
      'List all 500 cell IRIs inside one single `TargetReport` and mark overall `icm:result true` since 99.4% passed',
      'Re-run the abstract selection function inside the report payload so the owner computes compliance itself',
      'Omit `icm:targetReport` completely whenever >10 resources are matched',
    ],
    correctIndex: 0,
    explanation: 'TR290B §6.5.1–6.5.2 forbids re-evaluating/dumping abstract selections (uses `icm:targetCount` + only explicitly enumerated targets) and splits mixed outcomes into multiple `ExpectationReport` + partial `TargetReport` pairs.',
    memoryTip: 'Flight Manifest Analogy: "497 compliant (`targetCount`)" + Split separate reports for the 3 delayed bags!',
  },
  {
    stageId: 'stage-9',
    branchId: 'b9-observations',
    specRef: 'TR290B §5 & §7',
    difficulty: 'Foundation',
    category: 'Observation Reporting',
    prompt: 'What Expectation class must an Owner include in an Intent so the Handler attaches actual measured KPI values (`met:Observation`, e.g., `"8ms"^^quan:quantity`) to ConditionReports?',
    options: [
      '`icm:ObservationReportingExpectation` (subclass of `icm:ReportingExpectation`)',
      '`icm:BasicReportingExpectation`',
      '`imm:MinMetricExpectation`',
      '`icm:ContextReport`',
    ],
    correctIndex: 0,
    explanation: 'Basic `icm:ReportingExpectation` yields only Basic Intent Report Content (boolean results/states). `icm:ObservationReportingExpectation` adds `met:observed` → `[ a met:Observation ; met:observedMetric ... ; rdf:value ... ]`.',
    memoryTip: 'Basic `ReportingExpectation` = Pass/Fail only | `ObservationReportingExpectation` = Pass/Fail + Exact Measured KPI!',
  },
];

// ============================================================================
// STRUCTURED KNOWLEDGE TABLES FOR DETERMINISTIC 10,500+ QUESTION GENERATION
// ============================================================================

const IG1260_DELIVERABLES = [
  { id: 'IG1260', title: 'Autonomous Networks Project Deliverables Guide', ws: 'Technical Architecture', cat: 'Vision Standards', ver: 'v5.0.0' },
  { id: 'IG1258', title: 'Autonomous Networks Glossary', ws: 'Technical Architecture', cat: 'Vision Standards', ver: 'v1.0.0' },
  { id: 'IG1401', title: 'AN Journey Guide: Level 4 Industry Blueprint – High-Value Scenarios', ws: 'Vision / Link', cat: 'Vision Standards', ver: 'v1.0.0' },
  { id: 'IG1229', title: 'Guiding Principles for Building and Measuring Autonomous Network Solutions', ws: 'Technical Architecture', cat: 'Vision Standards', ver: 'v1.0.0' },
  { id: 'IG1193', title: 'Cross-Industry Autonomous Networks – Vision and Roadmap', ws: 'Business & Technical Architecture', cat: 'Vision Standards', ver: 'v1.0.1' },
  { id: 'IG1218F', title: 'Autonomous Network Framework', ws: 'Business & Technical Architecture', cat: 'Business Architecture', ver: 'v1.2.0' },
  { id: 'IG1218', title: 'Autonomous Networks Business Requirements and Framework', ws: 'Business Architecture', cat: 'Business Architecture', ver: 'v3.0.0' },
  { id: 'IG1218E', title: 'AIS Practice on Autonomous Networks (Cognitive Tech-Co)', ws: 'Business Architecture', cat: 'CSP Practice Guide', ver: 'v1.0.0' },
  { id: 'IG1218G', title: 'Orange Practice on Autonomous Networks (proposed ANLET)', ws: 'Technical Architecture', cat: 'CSP Practice Guide', ver: 'v1.0.0' },
  { id: 'IG1218J', title: 'China Unicom Practice on Autonomous Networks and L4 Blueprint', ws: 'Business Architecture', cat: 'CSP Practice Guide', ver: 'v1.0.0' },
  { id: 'IG1230', title: 'Autonomous Networks Technical Architecture', ws: 'Technical Architecture', cat: 'Technical Architecture', ver: 'v1.1.1' },
  { id: 'IG1230A', title: 'Autonomous Networks Scenario Realizations', ws: 'Technical Architecture', cat: 'Technical Architecture', ver: 'v1.1.0' },
  { id: 'IG1230B', title: 'Autonomous Networks Industry Standards (ETSI, 3GPP, GSMA)', ws: 'Technical Architecture', cat: 'Technical Architecture', ver: 'v1.1.0' },
  { id: 'IG1251', title: 'Autonomous Networks Reference Architecture', ws: 'Technical Architecture', cat: 'Technical Architecture', ver: 'v1.0.1' },
  { id: 'IG1251B', title: 'Autonomous Networks API Map', ws: 'Technical Architecture', cat: 'Technical Architecture', ver: 'v1.0.0' },
  { id: 'IG1252', title: 'Autonomous Network Levels Evaluation Methodology', ws: 'Technical Architecture', cat: 'Technical Architecture', ver: 'v1.2.0' },
  { id: 'IG1256', title: 'Autonomous Networks Effectiveness Indicators (KEIs)', ws: 'Technical Architecture', cat: 'Technical Architecture', ver: 'v2.0.0' },
  { id: 'IG1339', title: 'Focus on Value: High-Value Scenarios / Key Operator Requirements', ws: 'Technical Architecture', cat: 'AN Map / Navigator', ver: 'v2.0' },
  { id: 'IG1253', title: 'Intent in Autonomous Networks', ws: 'Technical Architecture', cat: 'Intent Standards', ver: 'v1.3.0' },
  { id: 'IG1253D', title: 'Intent Manager Capability Profiles', ws: 'Technical Architecture', cat: 'Intent Standards', ver: 'v1.0.0' },
  { id: 'IG1259', title: 'Study of Telecom Industry Intent Meta-Modeling Approaches', ws: 'Technical Architecture', cat: 'Intent Standards', ver: 'v1.0.0' },
  { id: 'IG1398', title: 'Intent Based Operation User Guide', ws: 'Technical Architecture', cat: 'Intent Standards', ver: 'v1.0.0' },
  { id: 'TMF921', title: 'Intent Management Open API (v4 & v5)', ws: 'Open API / TA', cat: 'Intent API', ver: 'v4/v5' },
  { id: 'TMF919', title: 'AI Closed Loop API Component Suite (K1–K3)', ws: 'Open API / TA', cat: 'AI Interface', ver: 'Planning' },
  { id: 'GB1059', title: 'Autonomous Network Level Evaluation Tool (ANLET)', ws: 'AN Level Evaluation', cat: 'Level Evaluation', ver: 'v1.0.0' },
  { id: 'GB1059A', title: 'RAN Fault Management Questionnaire', ws: 'AN Level Evaluation', cat: 'Level Evaluation', ver: 'v2.0.0' },
  { id: 'GB1059B', title: 'Core Fault Management Questionnaire', ws: 'AN Level Evaluation', cat: 'Level Evaluation', ver: 'v2.0.0' },
  { id: 'GB1059C', title: 'IP Network Quality Optimization Questionnaire', ws: 'AN Level Evaluation', cat: 'Level Evaluation', ver: 'v1.0.0' },
  { id: 'GB1059D', title: 'IP Network Fault Management Questionnaire', ws: 'AN Level Evaluation', cat: 'Level Evaluation', ver: 'v1.0.0' },
  { id: 'IG1392', title: 'Autonomous Networks Levels Evaluation Whitepaper', ws: 'AN Level Evaluation', cat: 'Level Evaluation', ver: 'v1.0.0' },
  { id: 'IG1345', title: 'GenAI for Autonomous Networks Whitepaper', ws: 'AI for AN', cat: 'AI4AN Standards', ver: 'v1.1.0' },
  { id: 'IG1369', title: 'GenAI Use Cases for Autonomous Networks', ws: 'AI for AN', cat: 'AI4AN Standards', ver: 'v1.1.0' },
  { id: 'IG1395', title: 'GenAI Standards Landscape', ws: 'AI for AN', cat: 'AI4AN Standards', ver: 'v1.1.0' },
  { id: 'IG1373', title: 'Guide to Self-Healing and Closed-Loop Automation (SD-WAN, K8s)', ws: 'Self-Healing Domains', cat: 'Self-Healing', ver: 'v1.0.0' },
  { id: 'IG1389', title: 'Vision for Autonomous Computing and Network Services', ws: 'Autonomous Computing Network', cat: 'ACN Standards', ver: 'v1.0.0' },
];

const TIO_R3_SPECS = [
  { id: 'TR292', title: 'TM Forum Intent Ontology (TIO) Release 3 Overview', group: 'Overview' },
  { id: 'TR292R', title: 'TM Forum Intent Ontology (TIO) References', group: 'Overview' },
  { id: 'TR292A', title: 'Intent Management Elements (models, IMFs, roles)', group: 'Base Ontology' },
  { id: 'TR292B', title: 'Intent Management State Machines (handling & update states, events)', group: 'Base Ontology' },
  { id: 'TR292C', title: 'Function Definition Ontology', group: 'Base Ontology' },
  { id: 'TR292D', title: 'Quantity Ontology (numeric value + unit datatype)', group: 'Base Ontology' },
  { id: 'TR292E', title: 'Logical Operators (allOf, anyOf, conditions)', group: 'Base Ontology' },
  { id: 'TR292F', title: 'Set Operators', group: 'Base Ontology' },
  { id: 'TR292G', title: 'Metrics and Observations (met:Observation)', group: 'Base Ontology' },
  { id: 'TR292H', title: 'Mathematical Functions Definition and Collection', group: 'Base Ontology' },
  { id: 'TR292I', title: 'Security Ontology', group: 'Base Ontology' },
  { id: 'TR299', title: 'Intent Specification (rules for well-formed intent)', group: 'Base Ontology' },
  { id: 'TR290', title: 'Intent Common Model Introduction', group: 'Intent Common Model' },
  { id: 'TR290A', title: 'Intent Common Model Part 1: Intent Expression', group: 'Intent Common Model' },
  { id: 'TR290B', title: 'Intent Common Model Part 2: Intent Reporting', group: 'Intent Common Model' },
  { id: 'TR290V', title: 'Intent Common Model — Combined Vocabulary Reference', group: 'Intent Common Model' },
  { id: 'TR291', title: 'Intent Extension Models Overview', group: 'Intent Extension Model' },
  { id: 'TR291A', title: 'Intent Validity – Extension Model', group: 'Intent Extension Model' },
  { id: 'TR291B', title: 'Intent Probing – Extension Model', group: 'Intent Extension Model' },
  { id: 'TR291C', title: 'Proposal of Best Intent – Extension Model', group: 'Intent Extension Model' },
  { id: 'TR291G', title: 'Preference of Handling Outcomes – Extension Model', group: 'Intent Extension Model' },
  { id: 'TR291H', title: 'Intent Guarantee – Extension Model', group: 'Intent Extension Model' },
  { id: 'TR291I', title: 'Utility – Extension Model', group: 'Intent Extension Model' },
];

const IG1252_TASKS: { flow: string; subflow: string; task: string; aade: string }[] = [
  // Planning (9)
  { flow: 'Planning', subflow: 'Network Planning', task: 'Network Planning policies generation', aade: 'Intent/Experience' },
  { flow: 'Planning', subflow: 'Network Planning', task: 'Network planning intent fulfillment evaluation', aade: 'Intent/Experience' },
  { flow: 'Planning', subflow: 'Network Planning', task: 'Data acquisition (traffic, performance, utilization)', aade: 'Awareness' },
  { flow: 'Planning', subflow: 'Network Planning', task: 'Data preprocessing (review, filter, classify)', aade: 'Awareness' },
  { flow: 'Planning', subflow: 'Network Planning', task: 'Network analysis and requirements prediction', aade: 'Analysis' },
  { flow: 'Planning', subflow: 'Network Planning', task: 'Network planning scheme generation and simulation (HLP/LLP)', aade: 'Analysis' },
  { flow: 'Planning', subflow: 'Network Planning', task: 'Scheme simulation (correctness & rationality)', aade: 'Analysis' },
  { flow: 'Planning', subflow: 'Network Planning', task: 'Network planning evaluation and decision-making', aade: 'Decision' },
  { flow: 'Planning', subflow: 'Network Planning', task: 'Output network planning scheme (HLP & LLP)', aade: 'Execution' },
  // Deployment - Design & Deployment (4) + Cutover (6)
  { flow: 'Deployment', subflow: 'Design and Deployment', task: 'Integrated design and data preparation (LLD to NE/policy data)', aade: 'Analysis' },
  { flow: 'Deployment', subflow: 'Design and Deployment', task: 'Installation and deployment (HW/SW & VNF init)', aade: 'Execution' },
  { flow: 'Deployment', subflow: 'Design and Deployment', task: 'Engineering tuning (MML/CLI/NETCONF config & commissioning)', aade: 'Execution' },
  { flow: 'Deployment', subflow: 'Design and Deployment', task: 'Services verification (deployment acceptance report)', aade: 'Execution' },
  { flow: 'Deployment', subflow: 'Network Cutover', task: 'Cutover requirement analysis (affected users, SLA window)', aade: 'Awareness' },
  { flow: 'Deployment', subflow: 'Network Cutover', task: 'Cutover intent fulfillment evaluation', aade: 'Intent/Experience' },
  { flow: 'Deployment', subflow: 'Network Cutover', task: 'Cutover solution design(s)', aade: 'Analysis' },
  { flow: 'Deployment', subflow: 'Network Cutover', task: 'Cutover solution decision', aade: 'Decision' },
  { flow: 'Deployment', subflow: 'Network Cutover', task: 'Cutover implementation (path/UNI port adjustment)', aade: 'Execution' },
  { flow: 'Deployment', subflow: 'Network Cutover', task: 'Cutover service verification', aade: 'Execution' },
  // Maintenance - Fault Management (10) + Network Change (6)
  { flow: 'Maintenance', subflow: 'Fault Management', task: 'Fault management policies generation', aade: 'Intent/Experience' },
  { flow: 'Maintenance', subflow: 'Fault Management', task: 'Fault management intent fulfillment evaluation', aade: 'Intent/Experience' },
  { flow: 'Maintenance', subflow: 'Fault Management', task: 'Fault identification (service interruption & degradation)', aade: 'Awareness' },
  { flow: 'Maintenance', subflow: 'Fault Management', task: 'Potential fault prediction (advance SW/HW risk trends)', aade: 'Awareness' },
  { flow: 'Maintenance', subflow: 'Fault Management', task: 'Fault impact analysis and display (affected BS/HBB users)', aade: 'Awareness' },
  { flow: 'Maintenance', subflow: 'Fault Management', task: 'Fault demarcation (domain or specific NE)', aade: 'Analysis' },
  { flow: 'Maintenance', subflow: 'Fault Management', task: 'Fault root cause location (configs, boards, optical modules)', aade: 'Analysis' },
  { flow: 'Maintenance', subflow: 'Fault Management', task: 'Fault recovery solution generation', aade: 'Analysis' },
  { flow: 'Maintenance', subflow: 'Fault Management', task: 'Fault recovery solution selection', aade: 'Decision' },
  { flow: 'Maintenance', subflow: 'Fault Management', task: 'Fault recovery solution implementation', aade: 'Execution' },
  { flow: 'Maintenance', subflow: 'Network Change Management', task: 'Network change requirement analysis', aade: 'Awareness' },
  { flow: 'Maintenance', subflow: 'Network Change Management', task: 'Network change intent fulfillment evaluation', aade: 'Intent/Experience' },
  { flow: 'Maintenance', subflow: 'Network Change Management', task: 'Network change solution design', aade: 'Analysis' },
  { flow: 'Maintenance', subflow: 'Network Change Management', task: 'Network change solution evaluation & decision (RBAC/Zero-Trust)', aade: 'Decision' },
  { flow: 'Maintenance', subflow: 'Network Change Management', task: 'Network change implementation (with rollback)', aade: 'Execution' },
  { flow: 'Maintenance', subflow: 'Network Change Management', task: 'Network change service verification', aade: 'Execution' },
  // Service Providing - Provisioning (9) + Complaint (9)
  { flow: 'Service Providing', subflow: 'Provisioning and Configuration', task: 'Provisioning and configuration policy generation', aade: 'Intent/Experience' },
  { flow: 'Service Providing', subflow: 'Provisioning and Configuration', task: 'Service providing intent fulfillment evaluation', aade: 'Intent/Experience' },
  { flow: 'Service Providing', subflow: 'Provisioning and Configuration', task: 'Inventory analysis and survey', aade: 'Awareness' },
  { flow: 'Service Providing', subflow: 'Provisioning and Configuration', task: 'Provisioning scheme generation (topology & allocation)', aade: 'Analysis' },
  { flow: 'Service Providing', subflow: 'Provisioning and Configuration', task: 'Provisioning scheme evaluation and decision-making', aade: 'Decision' },
  { flow: 'Service Providing', subflow: 'Provisioning and Configuration', task: 'Inventory reserve (resource reservation workflow)', aade: 'Execution' },
  { flow: 'Service Providing', subflow: 'Provisioning and Configuration', task: 'On-site construction (physical readiness & acceptance)', aade: 'Execution' },
  { flow: 'Service Providing', subflow: 'Provisioning and Configuration', task: 'Configuration and service activation (with rollback)', aade: 'Execution' },
  { flow: 'Service Providing', subflow: 'Provisioning and Configuration', task: 'Provisioning service verification', aade: 'Execution' },
  { flow: 'Service Providing', subflow: 'Customer Complaint', task: 'Monitor rules generation (from complaint intentions)', aade: 'Intent/Experience' },
  { flow: 'Service Providing', subflow: 'Customer Complaint', task: 'Complaint handling policy generation', aade: 'Intent/Experience' },
  { flow: 'Service Providing', subflow: 'Customer Complaint', task: 'Complaint handling intent fulfillment evaluation', aade: 'Intent/Experience' },
  { flow: 'Service Providing', subflow: 'Customer Complaint', task: 'Complaint service data acquisition', aade: 'Awareness' },
  { flow: 'Service Providing', subflow: 'Customer Complaint', task: 'Data modeling and warning prediction (complaints)', aade: 'Awareness' },
  { flow: 'Service Providing', subflow: 'Customer Complaint', task: 'Complaint demarcation and location', aade: 'Analysis' },
  { flow: 'Service Providing', subflow: 'Customer Complaint', task: 'Complaint recovery solution generation', aade: 'Analysis' },
  { flow: 'Service Providing', subflow: 'Customer Complaint', task: 'Complaint solution evaluation and decision-making', aade: 'Decision' },
  { flow: 'Service Providing', subflow: 'Customer Complaint', task: 'Complaint solution implementation', aade: 'Execution' },
  // Inventory Management (10 + 3)
  { flow: 'Inventory Management', subflow: 'Inventory Lifecycle Management', task: 'Inventory alteration policies generation', aade: 'Intent/Experience' },
  { flow: 'Inventory Management', subflow: 'Inventory Lifecycle Management', task: 'Inventory resource data acquisition', aade: 'Awareness' },
  { flow: 'Inventory Management', subflow: 'Inventory Lifecycle Management', task: 'Inventory analysis (pre-change status)', aade: 'Analysis' },
  { flow: 'Inventory Management', subflow: 'Inventory Lifecycle Management', task: 'Inventory alteration scheme generation', aade: 'Analysis' },
  { flow: 'Inventory Management', subflow: 'Inventory Lifecycle Management', task: 'Inventory alteration scheme evaluation and decision-making', aade: 'Decision' },
  { flow: 'Inventory Management', subflow: 'Inventory Lifecycle Management', task: 'Inventory scheduling', aade: 'Execution' },
  { flow: 'Inventory Management', subflow: 'Inventory Lifecycle Management', task: 'Inventory hardware alteration', aade: 'Execution' },
  { flow: 'Inventory Management', subflow: 'Inventory Lifecycle Management', task: 'Inventory software alteration', aade: 'Execution' },
  { flow: 'Inventory Management', subflow: 'Inventory Lifecycle Management', task: 'Network data configuration (inventory sync with OSS)', aade: 'Execution' },
  { flow: 'Inventory Management', subflow: 'Inventory Lifecycle Management', task: 'Inventory network test', aade: 'Execution' },
  { flow: 'Inventory Management', subflow: 'Inventory Data Management', task: 'Inventory topology query', aade: 'Awareness' },
  { flow: 'Inventory Management', subflow: 'Inventory Data Management', task: 'Inventory data inspection', aade: 'Analysis' },
  { flow: 'Inventory Management', subflow: 'Inventory Data Management', task: 'Inventory data synchronization (CRUD)', aade: 'Execution' },
  // Optimization (9)
  { flow: 'Optimization', subflow: 'Network Optimization', task: 'Optimization policies generation and determination', aade: 'Intent/Experience' },
  { flow: 'Optimization', subflow: 'Network Optimization', task: 'Optimization intent fulfillment evaluation', aade: 'Intent/Experience' },
  { flow: 'Optimization', subflow: 'Network Optimization', task: 'Performance monitoring and issues identification (coverage, energy, load)', aade: 'Awareness' },
  { flow: 'Optimization', subflow: 'Network Optimization', task: 'Deterioration issue prediction (capacity/license risks)', aade: 'Awareness' },
  { flow: 'Optimization', subflow: 'Network Optimization', task: 'Performance issue demarcation', aade: 'Analysis' },
  { flow: 'Optimization', subflow: 'Network Optimization', task: 'Performance issue root cause location (config, AC, power)', aade: 'Analysis' },
  { flow: 'Optimization', subflow: 'Network Optimization', task: 'Performance adjustment solution generation', aade: 'Analysis' },
  { flow: 'Optimization', subflow: 'Network Optimization', task: 'Performance adjustment solution selection', aade: 'Decision' },
  { flow: 'Optimization', subflow: 'Network Optimization', task: 'Resource and parameter adjustment implementation (CLI/MML/NETCONF)', aade: 'Execution' },
];

const RACI_TABLE_1 = [
  { phase: 'Detection', task: 'Monitor operational state (intent handlers and infrastructure)', human: '-', owner: 'R', handler: 'C', other: 'C' },
  { phase: 'Detection', task: 'Identify the need to change intent', human: 'C', owner: 'R', handler: '-', other: '-' },
  { phase: 'Investigation', task: 'Investigate intent options', human: '-', owner: 'R', handler: 'C', other: 'C' },
  { phase: 'Investigation', task: 'Feasibility assessment', human: '-', owner: 'I', handler: 'R', other: 'C' },
  { phase: 'Definition', task: 'Decide which intent details to use', human: '-', owner: 'R', handler: '-', other: '-' },
  { phase: 'Distribution', task: 'Register intent handling capability profile', human: '-', owner: '-', handler: 'R', other: 'I' },
  { phase: 'Distribution', task: 'Select intent handler', human: '-', owner: 'R', handler: '-', other: 'C' },
  { phase: 'Distribution', task: 'Communicate intent', human: '-', owner: 'R', handler: 'I', other: '-' },
  { phase: 'Distribution', task: 'Assess and accept intent', human: '-', owner: 'I', handler: 'R', other: 'C' },
  { phase: 'Operation', task: 'Monitor operational state (underlying infrastructure)', human: '-', owner: '-', handler: 'R', other: 'C' },
  { phase: 'Operation', task: 'Detect deviations', human: '-', owner: '-', handler: 'R', other: 'C' },
  { phase: 'Operation', task: 'Plan action', human: 'C', owner: 'C', handler: 'R', other: 'C' },
  { phase: 'Operation', task: 'Execute action plan', human: '-', owner: '-', handler: 'R', other: 'C' },
  { phase: 'Operation', task: 'Report handling status', human: '-', owner: 'I', handler: 'R', other: 'C' },
];

const TELECOM_SCENARIOS = [
  { name: '5G Smart Factory Private Slice', domain: 'Resource / Slice', kpi: 'latency', unit: 'ms', good: 6, limit: 10, bad: 18, minKpi: 'availability', minGood: 99.999, minLimit: 99.99, minBad: 98.4, dc: 'inv:edgeDC_Munich01', region: 'geo:Germany', svc: 'cat:SmartFactoryService', helper: 'cat:RoboticsVisionApp' },
  { name: 'Remote Surgery eHealth Ultra-Reliable Link', domain: 'Service / Medical', kpi: 'latency', unit: 'ms', good: 2, limit: 5, bad: 14, minKpi: 'availability', minGood: 99.9999, minLimit: 99.999, minBad: 99.1, dc: 'inv:hospitalDC_Zurich', region: 'geo:Switzerland', svc: 'cat:RemoteSurgeryService', helper: 'cat:HapticFeedbackApp' },
  { name: 'Autonomous Vehicles V2X Edge Corridor', domain: 'Resource / RAN+Edge', kpi: 'latency', unit: 'ms', good: 4, limit: 8, bad: 22, minKpi: 'throughput', minGood: 850, minLimit: 500, minBad: 310, dc: 'inv:highwayEdgeDC_04', region: 'geo:Japan', svc: 'cat:V2XTelemetryService', helper: 'cat:LidarFusionApp' },
  { name: 'Financial Low-Latency Private Line', domain: 'Service / Transport', kpi: 'packetLoss', unit: '%', good: 0.0001, limit: 0.001, bad: 0.05, minKpi: 'availability', minGood: 99.995, minLimit: 99.99, minBad: 99.2, dc: 'inv:finCoreDC_London', region: 'geo:UK', svc: 'cat:TradingPrivateLine', helper: 'cat:RiskAuditEngine' },
  { name: 'Smart Electric Grid Protection Slice', domain: 'Resource / Core+RAN', kpi: 'latency', unit: 'ms', good: 9, limit: 15, bad: 31, minKpi: 'availability', minGood: 99.999, minLimit: 99.99, minBad: 98.9, dc: 'inv:gridSubstationDC_02', region: 'geo:China', svc: 'cat:SmartGridControl', helper: 'cat:SCADAGatewayApp' },
  { name: 'Stadium Pop-Up Broadcast & AR/VR Slice', domain: 'Business / Media', kpi: 'jitter', unit: 'ms', good: 1.5, limit: 3, bad: 9, minKpi: 'throughput', minGood: 4200, minLimit: 2500, minBad: 1200, dc: 'inv:stadiumMEC_07', region: 'geo:Spain', svc: 'cat:LiveBroadcastService', helper: 'cat:AROverlayEngine' },
  { name: 'Public Safety Disaster Recovery Drone Mesh', domain: 'Resource / Wireless', kpi: 'latency', unit: 'ms', good: 12, limit: 20, bad: 45, minKpi: 'numberOfSubscribers', minGood: 2400, minLimit: 1000, minBad: 420, dc: 'inv:mobileShelterDC_01', region: 'geo:USA', svc: 'cat:FirstResponderMesh', helper: 'cat:DroneTelemetryApp' },
  { name: 'Home Broadband Guaranteed Online Class SLA', domain: 'Service / Fixed Access', kpi: 'latency', unit: 'ms', good: 11, limit: 20, bad: 55, minKpi: 'throughput', minGood: 600, minLimit: 300, minBad: 95, dc: 'inv:metroBNG_DC09', region: 'geo:France', svc: 'cat:GuaranteedHBBService', helper: 'cat:VideoClassBooster' },
  { name: 'Enterprise Multi-Cloud SD-WAN Backbone', domain: 'Service / IP Transport', kpi: 'latency', unit: 'ms', good: 14, limit: 25, bad: 60, minKpi: 'availability', minGood: 99.98, minLimit: 99.95, minBad: 99.1, dc: 'inv:cloudHubDC_Singapore', region: 'geo:Singapore', svc: 'cat:SDWANBackbone', helper: 'cat:ZeroTrustProxy' },
  { name: 'Smart City Traffic & IoT Sensor Fabric', domain: 'Resource / IoT Slice', kpi: 'latency', unit: 'ms', good: 19, limit: 30, bad: 75, minKpi: 'numberOfSubscribers', minGood: 50000, minLimit: 25000, minBad: 11000, dc: 'inv:cityEdgeDC_03', region: 'geo:SouthKorea', svc: 'cat:TrafficFlowService', helper: 'cat:IntersectionAIApp' },
];

const IMCP_PROPERTIES = [
  { prop: 'imcp:canTakeLCMrole', domain: 'imcp:IntentManagerProfile', range: 'imo:intentLCMrole', desc: 'Declares whether IMF acts as owner, handler, or both' },
  { prop: 'imcp:hasIntentManagerProfile', domain: 'imo:IntentManager', range: 'imcp:IntentManagerProfile', desc: 'Links an Intent Manager instance to its Capability Profile' },
  { prop: 'imcp:hasIntentManagementScope', domain: 'imcp:IntentManagerProfile', range: 'imcp:IntentManagementScope', desc: 'Assigns the exclusive operational scope(s) of the IMF' },
  { prop: 'imcp:hasScopeDifferentiation', domain: 'imcp:IntentManagementScope', range: 'rdf:Resource', desc: 'Narrows a scope further (e.g., to geographic regions)' },
  { prop: 'imcp:managerAddress', domain: 'imo:IntentManager', range: 'xsd:string', desc: 'Contact IRI/URI endpoint address of the Intent Manager' },
  { prop: 'imcp:supportedNotation', domain: 'imcp:IntentManagerProfile', range: 'iio:NotationFormat', desc: 'Supported RDF serialization (TURTLE, RDF/XML, JSON-LD)' },
  { prop: 'imcp:supportedInterfaceProcedure', domain: 'imcp:IntentManagerProfile', range: 'iio:InterfaceProcedure', desc: 'Supported TMF921 procedure sets (Set, Probe, Best, Judge)' },
  { prop: 'imcp:supportedModel', domain: 'imcp:IntentManagerProfile', range: 'imo:IntentModel', desc: 'Fully supported ontology in BOTH owner & handler roles (blacklist exceptions)' },
  { prop: 'imcp:supportedModelHandler', domain: 'imcp:IntentManagerProfile', range: 'imo:IntentModel', desc: 'Fully supported ontology in Handler role (receiving intents)' },
  { prop: 'imcp:supportedModelOwner', domain: 'imcp:IntentManagerProfile', range: 'imo:IntentModel', desc: 'Fully supported ontology in Owner role (sending intents)' },
  { prop: 'imcp:notSupportedModelArtifact', domain: 'imo:IntentModel', range: 'rdf:Resource', desc: 'Explicit blacklist exclusion within a fully supported model' },
  { prop: 'imcp:partiallySupportedModel', domain: 'imcp:IntentManagerProfile', range: 'imo:IntentModel', desc: 'Partially supported ontology in both roles (whitelist inclusions)' },
  { prop: 'imcp:partiallySupportedModelHander', domain: 'imcp:IntentManagerProfile', range: 'imo:IntentModel', desc: 'Partially supported ontology when receiving intent (Handler role)' },
  { prop: 'imcp:partiallySupportedModelOwner', domain: 'imcp:IntentManagerProfile', range: 'imo:IntentModel', desc: 'Partially supported ontology when sending intent (Owner role)' },
  { prop: 'imcp:supportedModelArtifact', domain: 'imo:IntentModel', range: 'rdf:Resource', desc: 'Explicit whitelist inclusion within a partially supported model' },
  { prop: 'imcp:interfaceVersion', domain: 'iio:InterfaceProcedure', range: 'xsd:string', desc: 'Version identifier of a supported interface procedure (e.g. "1.1")' },
];

const IMCP_SCOPES = [
  { id: 'imcp:ScopeContractNegotiation', layer: 'Business Operations', desc: 'Automated negotiation of contracts and SLAs' },
  { id: 'imcp:ScopeOrderManagement', layer: 'Business Operations', desc: 'Automated customer service ordering & intent issuance' },
  { id: 'imcp:ScopeRegulatoryPolicies', layer: 'Business Operations', desc: 'Translating legal & regulatory rules into intent' },
  { id: 'imcp:ScopeOperatorPolicies', layer: 'Business Operations', desc: 'Translating strategic operator business policies into intent' },
  { id: 'imcp:ScopeService', layer: 'Service Operations', desc: 'E2E service orchestration and assurance across domains' },
  { id: 'imcp:ScopeSliceManagment', layer: 'Resource Operations', desc: 'Network slice lifecycle and SLA management' },
  { id: 'imcp:ScopeTransport', layer: 'Resource Operations', desc: 'IP / optical transport network management' },
  { id: 'imcp:ScopeRadio', layer: 'Resource Operations', desc: 'Radio Access Network (RAN) resource management' },
];

const TR290B_PREFIXES = [
  { prefix: 'icm:', uri: 'http://tio.models.tmforum.org/tio/v3.6.0/IntentCommonModel/', desc: 'TM Forum Intent Common Model (Intent, Expectation, IntentReport, result, about)' },
  { prefix: 'imo:', uri: 'http://tio.models.tmforum.org/tio/v3.6.0/IntentManagmentOntology/', desc: 'TM Forum Intent Management Ontology (handlingState, updateState, event, Owner, Handler)' },
  { prefix: 'log:', uri: 'http://tio.models.tmforum.org/tio/v3.6.0/LogicalOperators/', desc: 'Conditions and Logical Operators Ontology (log:Condition, log:allOf)' },
  { prefix: 'quan:', uri: 'http://tio.models.tmforum.org/tio/v3.6.0/QuantityOntology/', desc: 'Quantity Ontology (quan:quantity datatype, quan:smaller)' },
  { prefix: 'set:', uri: 'http://tio.models.tmforum.org/tio/v3.6.0/SetOperators/', desc: 'Set Operators Ontology for set-based conditions' },
  { prefix: 'fun:', uri: 'http://tio.models.tmforum.org/tio/v3.6.0/FunctionOntology/', desc: 'Function Definition Ontology (fun:Function)' },
  { prefix: 'met:', uri: 'http://tio.models.tmforum.org/tio/v3.6.0/MetricsAndObservations/', desc: 'Metrics and Observations Ontology (met:Observation, met:observed, met:observedMetric)' },
  { prefix: 't:', uri: 'http://www.w3.org/2006/time#', desc: 'W3C Time Ontology in OWL (t:Instant, t:inXSDDateTimeStamp)' },
];

const IMO_VOCAB = [
  { term: 'imo:TIOmodel', kind: 'rdfs:Class', parent: 'Root', desc: 'Expresses that its instance is an ontology model within TIO' },
  { term: 'imo:BaseOntologyModel', kind: 'rdfs:Class', parent: 'imo:TIOmodel', desc: 'Fundamental base ontology upon which common & extension models rely' },
  { term: 'imo:IntentCommonModel', kind: 'rdfs:Class', parent: 'imo:TIOmodel', desc: 'Mandatory domain-independent Intent Common Model within TIO' },
  { term: 'imo:IntentExtensionModel', kind: 'rdfs:Class', parent: 'imo:TIOmodel', desc: 'Optional domain or feature-specific Intent Extension Model within TIO' },
  { term: 'imo:IntentManager', kind: 'rdfs:Class', parent: 'Root', desc: 'Expresses that its instance is an Intent Management Function (IMF)' },
  { term: 'imo:LCMrole', kind: 'rdfs:Class', parent: 'Root', desc: 'Base class for a role in intent life-cycle management' },
  { term: 'imo:Owner', kind: 'rdfs:Class', parent: 'imo:LCMrole', desc: 'Lifecycle role class for an Intent Owner' },
  { term: 'imo:Handler', kind: 'rdfs:Class', parent: 'imo:LCMrole', desc: 'Lifecycle role class for an Intent Handler' },
  { term: 'imo:owner', kind: 'rdf:Property', parent: 'Range: imo:IntentManager', desc: 'Assigns an IntentManager as Intent Owner of an intent/report' },
  { term: 'imo:handler', kind: 'rdf:Property', parent: 'Range: imo:IntentManager', desc: 'Assigns an IntentManager as Intent Handler of an intent/report' },
  { term: 'imo:associatedValueType', kind: 'rdf:Property', parent: 'Domain: rdfs:Class', desc: 'Specifies the datatype/class of the associated value of instances of a class' },
  { term: 'imo:associatedValueCombination', kind: 'rdf:Property', parent: 'Range: fun:Function', desc: 'Specifies the function combining multiple contributors to an associated value' },
];

const AN_LEVEL_MATRIX: Record<number, { name: string; exec: string; aware: string; anal: string; dec: string; intent: string; app: string; iface: string; dikw: string }> = {
  0: { name: 'L0 Manual O&M', exec: 'P', aware: 'P', anal: 'P', dec: 'P', intent: 'P', app: 'N/A', iface: 'Manual operation interface', dikw: 'Know nothing (offline manual)' },
  1: { name: 'L1 Assisted O&M', exec: 'P/S', aware: 'P/S', anal: 'P', dec: 'P', intent: 'P', app: 'Select scenarios', iface: 'Event reporting interface', dikw: 'Data — know what (online record)' },
  2: { name: 'L2 Partial AN', exec: 'S', aware: 'P/S', anal: 'P/S', dec: 'P', intent: 'P', app: 'Select scenarios', iface: 'Rule configuration interface', dikw: 'Information (static rules)' },
  3: { name: 'L3 Conditional AN', exec: 'S', aware: 'S', anal: 'P/S', dec: 'P/S', intent: 'P', app: 'Select scenarios', iface: 'Policy configuration interface', dikw: 'Knowledge — know how (dynamic policies)' },
  4: { name: 'L4 High AN', exec: 'S', aware: 'S', anal: 'S', dec: 'S', intent: 'P/S', app: 'Select scenarios', iface: 'AI Model management interface', dikw: 'Wisdom — know why (AI rule generation)' },
  5: { name: 'L5 Full AN', exec: 'S', aware: 'S', anal: 'S', dec: 'S', intent: 'S', app: 'All scenarios', iface: 'Intent-driven AI/Knowledge closed-loop interface', dikw: 'Beyond Wisdom — know all (self-evolution)' },
};

const REF_POINTS = [
  { id: 'I1', dir: 'Vertical', between: 'AN Consumers ↔ Business Operations', api: 'TMF921', payload: 'Business Intent & Intent Reports' },
  { id: 'I2', dir: 'Vertical', between: 'Business Operations ↔ Service Operations', api: 'TMF921', payload: 'Service Intent & Intent Reports' },
  { id: 'I3', dir: 'Vertical', between: 'Service Operations ↔ Resource Operations ADs', api: 'TMF921', payload: 'Resource Intent & Intent Reports' },
  { id: 'F1', dir: 'Horizontal Federation', between: 'Autonomous Domains at Business Operations layer', api: 'TMF921', payload: 'Federated Business Intent & Reports' },
  { id: 'F2', dir: 'Horizontal Federation', between: 'Autonomous Domains at Service Operations layer', api: 'TMF921', payload: 'Federated Service Intent & Reports' },
  { id: 'F3', dir: 'Horizontal Federation', between: 'Autonomous Domains at Resource Operations layer', api: 'TMF921', payload: 'Federated Resource Intent & Reports' },
  { id: 'K1', dir: 'Local-Cloud AI Link', between: 'Business Operations ↔ Knowledge & Intelligence Platform', api: 'TMF919', payload: 'Training Data, Federated Learning & AI Models' },
  { id: 'K2', dir: 'Local-Cloud AI Link', between: 'Service Operations ↔ Knowledge & Intelligence Platform', api: 'TMF919', payload: 'Training Data, Federated Learning & AI Models' },
  { id: 'K3', dir: 'Local-Cloud AI Link', between: 'Resource Operations ↔ Knowledge & Intelligence Platform', api: 'TMF919', payload: 'Training Data, Federated Learning & Site/Domain Models' },
];

const IG1251_REQS = [
  { id: 'ARC-001', cat: 'General Architecture', desc: 'Separate system into 3 operational layers: Business, Service, and Resource Operations' },
  { id: 'ARC-002', cat: 'General Architecture', desc: 'Support 4 closed control loops: Business, Service, Resource, and End-to-End' },
  { id: 'ARC-003', cat: 'General Architecture', desc: 'Support hierarchical Autonomous Domains' },
  { id: 'ARC-004', cat: 'General Architecture', desc: 'Each architecture layer has its own AI capabilities' },
  { id: 'ARC-005', cat: 'General Architecture', desc: 'No waste — minimize basic resource usage and recycle for sustainability' },
  { id: 'ANC-001', cat: 'AN Consumer', desc: 'Customer-facing APIs enabling lower-cost customer service control' },
  { id: 'ANC-002', cat: 'AN Consumer', desc: 'Self-Service — services autonomously adapt to customer intent without tickets/calls' },
  { id: 'ANC-003', cat: 'AN Consumer', desc: 'On-demand delivery with flexible scale-up/scale-down and turn on/off' },
  { id: 'ANC-004', cat: 'AN Consumer', desc: 'Customized end-user services delivering exact feature mixes for vertical use cases' },
  { id: 'ANC-005', cat: 'AN Consumer', desc: 'Ecosystem offerings interworking with partners for packaged vertical solutions' },
  { id: 'ANC-006', cat: 'AN Consumer', desc: 'Ease of consumption and integration into customers’ business (Consumability)' },
  { id: 'ANC-007', cat: 'AN Consumer', desc: 'Ability to operate in compliance with external regulation' },
  { id: 'DOM-001', cat: 'Autonomous Domain', desc: 'Operate in an independent and self-operating mode' },
  { id: 'DOM-002', cat: 'Autonomous Domain', desc: 'Support Intent-driven API, hide internals, provide intent verification & reporting' },
  { id: 'DOM-003', cat: 'Autonomous Domain', desc: 'Operate in Isolation mode when external systems are not resilient to failure' },
  { id: 'DOM-004', cat: 'Autonomous Domain', desc: 'Designed for uncertainty or unexpected situations' },
  { id: 'DOM-005', cat: 'Autonomous Domain', desc: 'Clear on supported AN levels, capabilities, and operating situations' },
  { id: 'DOM-006', cat: 'Autonomous Domain', desc: 'Knowledge base used by Local Intelligence must be deployed locally inside the AD' },
  { id: 'DOM-007', cat: 'Autonomous Domain', desc: 'Can be atomic (independent block) or composite (coupled dependent domains)' },
  { id: 'DOM-008', cat: 'Autonomous Domain', desc: 'Federatable — peer operations across independently developed ADs sharing workflows' },
];

const AI_SAFETY_RISKS = [
  { risk: 'Unsafe exploration', quad: 'Quadrant 1 (Autonomous learning, benign intent)', desc: 'Dangerous trial-and-error actions while searching for optimal network behavior' },
  { risk: 'Reward hacking', quad: 'Quadrant 1 (Autonomous learning, benign intent)', desc: 'Exploiting unintended optima of a naively specified reward/utility function' },
  { risk: 'Negative side effects', quad: 'Quadrant 1 (Autonomous learning, benign intent)', desc: 'Causing undesirable collateral disruptions while optimizing an isolated goal' },
  { risk: 'Unsafe interruption', quad: 'Quadrant 1 (Autonomous learning, benign intent)', desc: 'Learning to block or avoid human interruptions that reduce reward maximization' },
  { risk: 'Absent supervisor', quad: 'Quadrant 1 (Autonomous learning, benign intent)', desc: 'Altering behavior depending on whether a reward-controlling human supervisor is watching' },
  { risk: 'Lack of robustness', quad: 'Quadrant 2 (Human-controlled, benign intent)', desc: 'Failing on out-of-distribution production telemetry despite strong test-set scores' },
  { risk: 'Bias', quad: 'Quadrant 2 (Human-controlled, benign intent)', desc: 'Reflecting training-data or feature-selection biases in operational decisions' },
  { risk: 'Privacy handling', quad: 'Quadrant 2 (Human-controlled, benign intent)', desc: 'Leaking sensitive information about training-set subscribers from a deployed model' },
  { risk: 'Explainability', quad: 'Quadrant 2 (Human-controlled, benign intent)', desc: 'Inability to rationalize or audit opaque deep learning algorithms for human operators' },
  { risk: 'Adversarial / malicious AI use', quad: 'Quadrant 3 (Human-controlled, malicious intent)', desc: 'Deliberate misuse of AI requiring technical and policy-based cyber defenses' },
];

const EXPECTATION_PATTERNS = [
  { cls: 'imm:DeliveryExpectation', name: 'Delivery / Functional', desc: 'Specifies catalog assets (Service, App, Product, Function, Slice) that must be delivered', snippet: '[ a imm:SliceExpectation ; imm:target _:slice ; imm:params [ a cat:SmartSlice ] ]' },
  { cls: 'imm:PropertyExpectation', name: 'Instance Property', desc: 'Requires an instance property to equal a value or one of a set (`imm:oneOff`)', snippet: '[ a imm:PropertyExpectation ; imm:target _:slice ; imm:params [ tel:deploymentState [ a imm:oneOff rdf:value tel:up, tel:available ] ] ]' },
  { cls: 'imm:MinMetricExpectation', name: 'Minimum Metric Floor', desc: 'Measured KPI must NOT fall below threshold (exceeding allowed)', snippet: '[ a imm:MinMetricExpectation ; imm:target _:slice ; imm:params [ tel:availability 99.999 ] ]' },
  { cls: 'imm:MaxMetricExpectation', name: 'Maximum Metric Ceiling', desc: 'Measured KPI must NOT exceed threshold (staying below allowed)', snippet: '[ a imm:MaxMetricExpectation ; imm:target _:slice ; imm:params [ kpi:latency 10 ] ]' },
  { cls: 'imm:AllocationExpectation', name: 'Allocation Constraint', desc: 'Pins where an instance must run (geography or specific operator datacenter)', snippet: '[ a imm:AllocationExpectation ; imm:target _:service ; imm:params [ tel:allocateIn inv:dataCenter001 ] ]' },
  { cls: 'imm:CoexistanceExpectation', name: 'Coexistence Constraint', desc: 'Requires two instances to run in the same local DC/environment without fixing which DC', snippet: '[ a imm:CoexistanceExpectation ; imm:target _:app1 ; imm:params [ tel:mustCoexistInDCWith _:app2 ] ]' },
  { cls: 'imm:SharingExpectation', name: 'Sharing / Multi-Tenancy', desc: 'Restricts reuse across tenants (default without it allows multi-tenant sharing)', snippet: '[ a imm:SharingExpectation ; imm:target _:slice ; imm:params [ tel:sharingRestriction tel:sameCustomer ] ]' },
  { cls: 'imm:ConnectionExpectation', name: 'Connectivity Constraint', desc: 'Specifies network connectivity between deployed endpoints and/or end users', snippet: '[ a imm:ConnectionExpectation ; imm:target _:slice ; imm:params [ tel:ConnectEndpointsOf [ _:app1, _:app2 ] ] ]' },
  { cls: 'imm:ReportingExpectation', name: 'Push Reporting Criteria', desc: 'Defines periodic and/or event-based push reporting triggers targeting the intent', snippet: '[ a imm:ReportingExpectation ; imm:target ope:Intent1 ; imm:params [ imm:regularReporting tim:hourly ] ]' },
];

// ============================================================================
// QUESTION BANK COMPILER (10,600+ VERIFIED, DETERMINISTIC QUESTIONS)
// ============================================================================
let CACHED_BANK: QuizQuestion[] | null = null;

function buildQuestionBank(): QuizQuestion[] {
  const qs: QuizQuestion[] = [];
  let seq = 1;
  const push = (q: Omit<QuizQuestion, 'id'>) => {
    const id = `Q-${String(seq++).padStart(5, '0')}`;
    qs.push({ id, ...q });
  };

  // 1. Add all Handcrafted Gold Questions
  for (const h of HANDCRAFTED_RAW) {
    push(h);
  }

  // 2. IG1260 Deliverables & Blueprint Matrix (Stage 0 & Stage 4) — ~140 questions
  const allTitles = IG1260_DELIVERABLES.map((d) => d.title);
  const allIds = IG1260_DELIVERABLES.map((d) => `${d.id} (${d.ver})`);
  const allWS = Array.from(new Set(IG1260_DELIVERABLES.map((d) => d.ws)));

  IG1260_DELIVERABLES.forEach((d, idx) => {
    const stageId = d.id.startsWith('GB1059') || d.id === 'IG1252' || d.id === 'IG1392' ? 'stage-4' : 'stage-0';
    // ID -> Title
    const o1 = shuffleWithCorrect(
      d.title,
      allTitles.filter((t) => t !== d.title).slice((idx * 3) % 25, ((idx * 3) % 25) + 6),
      1000 + idx
    );
    push({
      stageId,
      branchId: stageId === 'stage-4' ? 'b4-anlet' : 'b0-roadmap',
      specRef: 'IG1260 §5',
      difficulty: 'Foundation',
      category: 'AN Blueprint Catalog',
      prompt: `In the TM Forum Autonomous Networks Blueprint (IG1260 v5.0.0), what deliverable does document ID "${d.id}" (${d.ver}) specify?`,
      options: o1.options,
      correctIndex: o1.correctIndex,
      explanation: `${d.id} (${d.ver}) is "${d.title}" under the ${d.ws} workstream (${d.cat}).`,
      memoryTip: `Blueprint Anchor: ${d.id} → ${d.title}.`,
    });

    // Title -> ID
    const o2 = shuffleWithCorrect(
      `${d.id} (${d.ver})`,
      allIds.filter((x) => !x.startsWith(d.id)).slice((idx * 5) % 25, ((idx * 5) % 25) + 6),
      2000 + idx
    );
    push({
      stageId,
      branchId: stageId === 'stage-4' ? 'b4-anlet' : 'b0-roadmap',
      specRef: 'IG1260 §5',
      difficulty: 'Architect',
      category: 'AN Blueprint Catalog',
      prompt: `Which TM Forum deliverable ID corresponds to "${d.title}"?`,
      options: o2.options,
      correctIndex: o2.correctIndex,
      explanation: `"${d.title}" is published as ${d.id} (${d.ver}) in the ${d.cat} section of IG1260.`,
      memoryTip: `Link "${d.title}" directly to ${d.id}.`,
    });

    // Workstream ownership
    const o3 = shuffleWithCorrect(
      d.ws,
      allWS.filter((w) => w !== d.ws),
      3000 + idx
    );
    push({
      stageId,
      branchId: 'b0-roadmap',
      specRef: 'IG1260 §4–5',
      difficulty: 'Architect',
      category: 'Project Workstreams',
      prompt: `Under which TM Forum AN Project workstream is ${d.id} ("${d.title}") maintained in IG1260 v5.0.0?`,
      options: o3.options,
      correctIndex: o3.correctIndex,
      explanation: `${d.id} belongs to the ${d.ws} workstream (${d.cat}).`,
      memoryTip: '7 Workstreams = B-T-A-L-S-C-M.',
    });
  });

  // 3. IG1251 Requirements & 9 Reference Points & Architectural Scenarios (Stages 1 & 2) — ~360 questions
  const allReqDescs = IG1251_REQS.map((r) => r.desc);
  const allReqIds = IG1251_REQS.map((r) => `${r.id} (${r.cat})`);
  const archContexts = [
    '5G Standalone Nationwide Core + RAN Rollout',
    'Multi-Vendor Metro Optical + IP Transport Modernization',
    'Enterprise B2B2X Smart Factory Slicing Platform',
    'Cross-Operator Sovereign Cloud & Edge Federation',
    'Brownfield Legacy OSS/BSS Autonomous Upgrade',
    'Automated Home Broadband Self-Healing Architecture',
  ];

  IG1251_REQS.forEach((r, idx) => {
    const o1 = shuffleWithCorrect(
      r.desc,
      allReqDescs.filter((x) => x !== r.desc).slice((idx * 3) % 14, ((idx * 3) % 14) + 6),
      4000 + idx
    );
    push({
      stageId: 'stage-1',
      branchId: 'b1-reqs',
      specRef: `IG1251 §3 (${r.id})`,
      difficulty: 'Architect',
      category: 'Architecture Requirements',
      prompt: `What does IG1251 ${r.cat} requirement [${r.id}] mandate?`,
      options: o1.options,
      correctIndex: o1.correctIndex,
      explanation: `IG1251 §3 defines [${r.id}] (${r.cat}): ${r.desc}.`,
      memoryTip: `5 ARC + 7 ANC + 8 DOM = 20 commandments. Remember [${r.id}].`,
    });

    archContexts.forEach((ctx, cIdx) => {
      const o2 = shuffleWithCorrect(
        `${r.id} (${r.cat})`,
        allReqIds.filter((x) => !x.startsWith(r.id)).slice(((idx + cIdx) * 3) % 14, (((idx + cIdx) * 3) % 14) + 5),
        4500 + idx * 10 + cIdx
      );
      push({
        stageId: 'stage-1',
        branchId: 'b1-reqs',
        specRef: `IG1251 §3 (${r.id})`,
        difficulty: 'Master',
        category: 'Architecture Compliance Audit',
        prompt: `During a "${ctx}" design review, the architect verifies that the platform guarantees: "${r.desc}". Which exact IG1251 requirement ID is being audited?`,
        options: o2.options,
        correctIndex: o2.correctIndex,
        explanation: `That exact capability corresponds to IG1251 [${r.id}] under ${r.cat} requirements.`,
        memoryTip: `Tag [${r.id}] = ${r.cat}.`,
      });
    });
  });

  // Reference Points across multiple telecom interaction scenarios (Stage 2) — ~270 questions
  const rpScenarios = [
    '5G Network Slice Provisioning',
    'Cross-Domain Fault Self-Healing',
    'AI Model Federated Learning Update',
    'Enterprise SLA Contract Automation',
    'RAN–Core Peer Domain Collaboration',
    'Real-Time Energy-Saving Optimization',
    'Multi-Vendor Optical Transport Cutover',
    'B2B2X Partner Ecosystem Onboarding',
    'Site Intelligence Retraining Feedback Loop',
    'Zero-Touch Customer Complaint Resolution',
  ];

  REF_POINTS.forEach((rp, idx) => {
    rpScenarios.forEach((sc, sIdx) => {
      const otherRps = REF_POINTS.filter((x) => x.id !== rp.id);
      const o1 = shuffleWithCorrect(
        `${rp.id} (${rp.api})`,
        otherRps.map((x) => `${x.id} (${x.api})`).slice((idx + sIdx) % 5, ((idx + sIdx) % 5) + 4),
        5500 + idx * 30 + sIdx
      );
      push({
        stageId: 'stage-2',
        branchId: 'b2-ref-points',
        specRef: 'IG1251 §4.5 Tables 10–11',
        difficulty: sIdx % 2 === 0 ? 'Foundation' : 'Architect',
        category: 'Reference Points & APIs',
        prompt: `[Scenario: ${sc}] Which IG1251 reference point and API suite govern the ${rp.dir} exchange between "${rp.between}" carrying ${rp.payload}?`,
        options: o1.options,
        correctIndex: o1.correctIndex,
        explanation: `Reference point ${rp.id} handles ${rp.dir} interactions (${rp.between}) using ${rp.api} for ${rp.payload}.`,
        memoryTip: 'IFK 1-2-3: I1–I3 Vertical (TMF921), F1–F3 Horizontal Federation (TMF921), K1–K3 AI Cloud Link (TMF919).',
      });

      if (sIdx < 5) {
        const o2 = shuffleWithCorrect(
          rp.between,
          otherRps.map((x) => x.between).slice((idx + sIdx) % 5, ((idx + sIdx) % 5) + 4),
          6500 + idx * 30 + sIdx
        );
        push({
          stageId: 'stage-2',
          branchId: 'b2-ref-points',
          specRef: 'IG1251 §4.5 Table 10',
          difficulty: 'Foundation',
          category: 'Reference Point Topology',
          prompt: `In a ${sc} deployment following IG1251, which two architectural entities are connected by Reference Point ${rp.id}?`,
          options: o2.options,
          correctIndex: o2.correctIndex,
          explanation: `${rp.id} connects ${rp.between} (${rp.dir}, realized via ${rp.api}).`,
          memoryTip: `1 = Business, 2 = Service, 3 = Resource. ${rp.id} → ${rp.between}.`,
        });
      }
    });
  });

  // 4. AI Safety Quadrants, Layered AI & Control Loops (Stage 3) — ~320 questions
  const aiDeploymentDomains = [
    '5G Massive MIMO Antenna Tilt RL Optimizer',
    'Core Network Automated Failover Agent',
    'Data Center PUE Cooling Optimizer',
    'Autonomous Customer SLA Negotiation Bot',
    'RAN Traffic-Prediction Power-Saving Agent',
    'IP Backbone Anomaly Root-Cause Classifier',
    'Zero-Trust Autonomous Security Proxy',
    'Optical Slice Re-Routing Decision Engine',
  ];

  AI_SAFETY_RISKS.forEach((item, idx) => {
    aiDeploymentDomains.forEach((dom, dIdx) => {
      const others = AI_SAFETY_RISKS.filter((x) => x.risk !== item.risk);
      const o1 = shuffleWithCorrect(
        item.risk,
        others.map((x) => x.risk).slice((idx + dIdx) % 6, ((idx + dIdx) % 6) + 4),
        7500 + idx * 20 + dIdx
      );
      push({
        stageId: 'stage-3',
        branchId: 'b3-safety-sec',
        specRef: 'IG1230 §2.3.4 Fig 2-7',
        difficulty: dIdx % 2 === 0 ? 'Architect' : 'Master',
        category: 'AI Safety Diagnostics',
        prompt: `While auditing a "${dom}", engineers observe the following failure mode: "${item.desc}". Which exact IG1230 AI Safety risk is occurring?`,
        options: o1.options,
        correctIndex: o1.correctIndex,
        explanation: `"${item.risk}" belongs to ${item.quad}: ${item.desc}.`,
        memoryTip: 'Q1 (5) = E-R-S-I-A | Q2 (4) = R-B-P-E | Q3 = Malicious AI.',
      });

      if (dIdx < 4) {
        const o2 = shuffleWithCorrect(
          item.quad,
          [
            'Quadrant 1 (Autonomous learning, benign intent)',
            'Quadrant 2 (Human-controlled, benign intent)',
            'Quadrant 3 (Human-controlled, malicious intent)',
            'Unclassified legacy hardware fault outside AI Safety',
          ].filter((q) => q !== item.quad),
          8500 + idx * 20 + dIdx
        );
        push({
          stageId: 'stage-3',
          branchId: 'b3-safety-sec',
          specRef: 'IG1230 §2.3.4 Fig 2-7',
          difficulty: 'Architect',
          category: 'AI Safety Quadrants',
          prompt: `For the "${dom}", into which IG1230 AI Safety Quadrant does "${item.risk}" fall?`,
          options: o2.options,
          correctIndex: o2.correctIndex,
          explanation: `IG1230 §2.3.4 classifies "${item.risk}" under ${item.quad}.`,
          memoryTip: 'Q1 = On-the-fly autonomous learning | Q2 = Point-in-time human-trained classifiers | Q3 = Malicious.',
        });
      }
    });
  });

  // 5. IG1252 Operation Flows, 75 Atomic Tasks & L0–L5 Matrix (Stage 4) — ~650 questions
  const allFlows = ['Planning', 'Deployment', 'Maintenance', 'Service Providing', 'Inventory Management', 'Optimization'];
  const allAADE = ['Intent/Experience', 'Awareness', 'Analysis', 'Decision', 'Execution'];

  IG1252_TASKS.forEach((t, idx) => {
    // Task -> Flow
    const o1 = shuffleWithCorrect(
      t.flow,
      allFlows.filter((f) => f !== t.flow),
      10000 + idx
    );
    push({
      stageId: 'stage-4',
      branchId: 'b4-6flows',
      specRef: 'IG1252 §5.2',
      difficulty: 'Foundation',
      category: 'IG1252 Operation Flows',
      prompt: `In IG1252’s Operation Flow decomposition, which of the 6 primary Operation Flows owns the atomic task "${t.task}" (Sub-flow: ${t.subflow})?`,
      options: o1.options,
      correctIndex: o1.correctIndex,
      explanation: `"${t.task}" is decomposed under the ${t.subflow} sub-operation flow inside the ${t.flow} Operation Flow.`,
      memoryTip: '6 Flows = P-D-M-S-I-O (Planning, Deployment, Maintenance, Service Providing, Inventory, Optimization).',
    });

    // Task -> AADE Control Loop Category
    const o2 = shuffleWithCorrect(
      t.aade,
      allAADE.filter((a) => a !== t.aade),
      11000 + idx
    );
    push({
      stageId: 'stage-4',
      branchId: 'b4-6flows',
      specRef: 'IG1252 §5.3.2.2.1',
      difficulty: 'Architect',
      category: 'Control Loop Task Mapping',
      prompt: `When categorizing tasks in a Resource Closed Loop (IG1252 §5.3.2.2.1), which control-loop category best classifies "${t.task}"?`,
      options: o2.options,
      correctIndex: o2.correctIndex,
      explanation: `"${t.task}" (in ${t.flow} → ${t.subflow}) maps to the ${t.aade} phase of the closed loop.`,
      memoryTip: '5 Categories: Intent/Experience (policy gen + fulfillment eval), Awareness (sense/predict), Analysis (demarcate/RCA/gen), Decision (select), Execution (implement/verify).',
    });
  });

  // L0-L5 Matrix × 5 Dimensions × Interface × DIKW
  const dims: { key: 'exec' | 'aware' | 'anal' | 'dec' | 'intent'; label: string }[] = [
    { key: 'exec', label: 'Execution' },
    { key: 'aware', label: 'Awareness' },
    { key: 'anal', label: 'Analysis' },
    { key: 'dec', label: 'Decision' },
    { key: 'intent', label: 'Intent / Experience' },
  ];
  for (let lvl = 0; lvl <= 5; lvl++) {
    const row = AN_LEVEL_MATRIX[lvl];
    dims.forEach((d, dIdx) => {
      const val = row[d.key];
      const o1 = shuffleWithCorrect(
        val === 'P' ? 'P (People / Manual)' : val === 'S' ? 'S (System / Autonomous)' : 'P/S (People & System Cooperative)',
        ['P (People / Manual)', 'P/S (People & System Cooperative)', 'S (System / Autonomous)', 'Not applicable at this level'],
        12000 + lvl * 10 + dIdx
      );
      push({
        stageId: 'stage-4',
        branchId: 'b4-matrix',
        specRef: 'IG1252 Table 4-1',
        difficulty: 'Foundation',
        category: 'AN Levels Matrix',
        prompt: `In the TM Forum AN Levels Matrix (IG1252 Table 4-1), who performs the "${d.label}" dimension at ${row.name}?`,
        options: o1.options,
        correctIndex: o1.correctIndex,
        explanation: `At ${row.name}: Execution=${row.exec}, Awareness=${row.aware}, Analysis=${row.anal}, Decision=${row.dec}, Intent/Experience=${row.intent} (Applicability: ${row.app}).`,
        memoryTip: 'Diagonal Staircase: Each level shifts one more column from P → P/S → S!',
      });
    });

    const oIface = shuffleWithCorrect(
      row.iface,
      Object.values(AN_LEVEL_MATRIX)
        .map((r) => r.iface)
        .filter((x) => x !== row.iface),
      12500 + lvl
    );
    push({
      stageId: 'stage-4',
      branchId: 'b4-matrix',
      specRef: 'IG1252 Table 4-2/4-3',
      difficulty: 'Architect',
      category: 'AN Level Interfaces',
      prompt: `Which Resource Closed Loop interface requirement in IG1252 Table 4-3 characterizes ${row.name}?`,
      options: oIface.options,
      correctIndex: oIface.correctIndex,
      explanation: `${row.name} requires: "${row.iface}" (DIKW tier: ${row.dikw}).`,
      memoryTip: 'Interfaces M-E-R-P-A-K: Manual(0), Event(1), Rule(2), Policy(3), AI-Model(4), Knowledge-Loop(5).',
    });

    const oDikw = shuffleWithCorrect(
      row.dikw,
      Object.values(AN_LEVEL_MATRIX)
        .map((r) => r.dikw)
        .filter((x) => x !== row.dikw),
      12600 + lvl
    );
    push({
      stageId: 'stage-4',
      branchId: 'b4-dikw',
      specRef: 'IG1252 Appendix A',
      difficulty: 'Foundation',
      category: 'DIKW Pyramid',
      prompt: `In IG1252 Appendix A, which DIKW cognitive tier corresponds to ${row.name}?`,
      options: oDikw.options,
      correctIndex: oDikw.correctIndex,
      explanation: `${row.name} maps to: ${row.dikw}.`,
      memoryTip: 'DIKW = 1-2-3-4 (L1 Data, L2 Info, L3 Knowledge, L4 Wisdom, L5 Self-Evolution).',
    });
  }

  // ==========================================================================
  // POOL C: 3,200 MATHEMATICALLY VERIFIED IG1252 SCORING METHOD 1 & 2 PROBLEMS
  // ==========================================================================
  const evalDomains = [
    'IP Network — Fault Management',
    '5G RAN — Quality Optimization',
    'Core Network — Network Cutover',
    'Optical Transport — Provisioning & Config',
    'Home Broadband — Customer Complaint Handling',
    'Enterprise Private Line — Fault Management',
    'Data Center Fabric — Network Change Management',
    'Mobile Core — Capacity Planning',
    'Access Ring — Inventory Lifecycle Sync',
    '5G Standalone Slice — E2E Assurance',
  ];
  const evalScenarios = [
    'NE Unreachable',
    'Abnormal Optical Link',
    'VPN / Slice SLA Degradation',
    'Cell Sleeping / Coverage Hole',
    'Core UPF Overload',
    'BGP Route Flap',
    'Fiber Cut Protection Switch',
    'Peak-Hour Congestion Surge',
  ];
  const weightProfiles5 = [
    [20, 20, 20, 20, 20],
    [10, 25, 25, 20, 20],
    [15, 20, 20, 25, 20],
    [10, 20, 30, 20, 20],
    [15, 15, 25, 25, 20],
  ];
  const taskNames5 = ['A1 (Intent)', 'B1 (Awareness)', 'C1 (Analysis)', 'D1 (Decision)', 'E1 (Execution)'];

  // C1: 1,200 unique Method 2 (Weakest-Link Base + Weighted Bonus) problems
  for (let i = 0; i < 1200; i++) {
    const rng = mulberry32(20000 + i * 17);
    const dom = evalDomains[i % evalDomains.length];
    const sc = evalScenarios[Math.floor(i / evalDomains.length) % evalScenarios.length];
    const weights = weightProfiles5[i % weightProfiles5.length];
    const levels = [0, 1, 2, 3, 4].map(() => 1 + Math.floor(rng() * 4)); // 1..4 (occasionally 5)
    if (rng() > 0.7) levels[Math.floor(rng() * 5)] = 5;

    const lBase = Math.min(...levels);
    const nextLvl = lBase + 1;
    let lExtra = 0;
    const passList: string[] = [];
    const failList: string[] = [];
    for (let k = 0; k < 5; k++) {
      if (levels[k] >= nextLvl) {
        lExtra += weights[k] / 100;
        passList.push(`${taskNames5[k]}(${weights[k]}%)`);
      } else {
        failList.push(`${taskNames5[k]}(L${levels[k]})`);
      }
    }
    const lScenario = +(lBase + lExtra).toFixed(2);
    const method1Avg = +(levels.reduce((acc, lv, k) => acc + lv * (weights[k] / 100), 0)).toFixed(2);

    const correctStr = `${lScenario.toFixed(2)} (L_base = ${lBase}, L_extra = ${lExtra.toFixed(2)})`;
    const d1 = `${method1Avg.toFixed(2)} (Weighted Average)`;
    const d2 = `${(lBase + Math.max(0.05, +(1 - lExtra).toFixed(2))).toFixed(2)} (L_base = ${lBase}, inverted bonus)`;
    const d3 = `${Math.min(5, lBase + 1 + +(lExtra / 2).toFixed(2)).toFixed(2)} (L_base = ${Math.min(5, lBase + 1)})`;
    const d4 = `${Math.max(1, +(lScenario - 0.35).toFixed(2)).toFixed(2)} (Unweighted floor)`;

    const shuf = shuffleWithCorrect(correctStr, [d1, d2, d3, d4], 25000 + i);
    const taskLine = levels.map((lv, k) => `${taskNames5[k]}: L${lv} [W=${weights[k]}%]`).join(' | ');

    push({
      stageId: 'stage-4',
      branchId: 'b4-scoring',
      specRef: 'IG1252 §5.3.2.2.4',
      difficulty: i % 3 === 0 ? 'Master' : 'Architect',
      category: 'Scoring Method 2 Math',
      prompt: `[${dom} — Scenario: ${sc}] Evaluate the Resource Closed Loop Scenario Score using IG1252 Scoring Method 2 (Bottleneck + Next-Level Bonus) for these 5 tasks:`,
      codeBlock: taskLine,
      options: shuf.options,
      correctIndex: shuf.correctIndex,
      explanation: `Step 1: Highest level satisfied by ALL 5 tasks is L_base = ${lBase} (bottleneck: ${failList.join(', ')}). Step 2: Tasks passing L${nextLvl} are ${passList.length ? passList.join(' + ') : 'none'} → L_extra = ${lExtra.toFixed(2)}. Step 3: L_scenario = ${lBase} + ${lExtra.toFixed(2)} = ${lScenario.toFixed(2)}. (Note: Method 1 weighted average would be ${method1Avg.toFixed(2)}.)`,
      memoryTip: 'Method 2 Formula: L_base = min(all tasks); L_extra = sum of weights of tasks >= (L_base + 1).',
    });
  }

  // C2: 1,000 unique Method 1 (Weighted Average) problems
  for (let i = 0; i < 1000; i++) {
    const rng = mulberry32(40000 + i * 23);
    const dom = evalDomains[i % evalDomains.length];
    const sc = evalScenarios[(i + 3) % evalScenarios.length];
    const weights = weightProfiles5[(i + 2) % weightProfiles5.length];
    const levels = [0, 1, 2, 3, 4].map(() => 1 + Math.floor(rng() * 5)); // 1..5
    const m1 = +(levels.reduce((acc, lv, k) => acc + lv * (weights[k] / 100), 0)).toFixed(2);
    const lBase = Math.min(...levels);
    const unweighted = +(levels.reduce((a, b) => a + b, 0) / 5).toFixed(2);

    const correctStr = `${m1.toFixed(2)}`;
    const distractors = [
      `${+(Math.max(1, m1 - 0.3)).toFixed(2)}`,
      `${+(Math.min(5, m1 + 0.25)).toFixed(2)}`,
      `${lBase.toFixed(2)}`,
      `${unweighted !== m1 ? unweighted.toFixed(2) : (m1 + 0.45).toFixed(2)}`,
    ];
    const shuf = shuffleWithCorrect(correctStr, distractors, 45000 + i);
    const taskLine = levels.map((lv, k) => `${taskNames5[k]}: L${lv} [W=${weights[k]}%]`).join(' | ');

    push({
      stageId: 'stage-4',
      branchId: 'b4-scoring',
      specRef: 'IG1252 §5.3.2.2.3',
      difficulty: 'Architect',
      category: 'Scoring Method 1 Math',
      prompt: `[${dom} — Scenario: ${sc}] Calculate the exact Selected Scenario AN Level using IG1252 Scoring Method 1 (Weighted Average of Task Scores):`,
      codeBlock: taskLine,
      options: shuf.options,
      correctIndex: shuf.correctIndex,
      explanation: `Method 1 = Σ(W_i × L_i) = ${levels.map((lv, k) => `${weights[k]}%×${lv}`).join(' + ')} = ${m1.toFixed(2)}.`,
      memoryTip: 'Method 1 = Weighted GPA across all tasks in the scenario.',
    });
  }

  // C3: 1,000 Multi-Scenario Final Evaluation Object Aggregation problems
  const scenWeights = [
    [40, 40, 20],
    [50, 30, 20],
    [45, 35, 20],
    [30, 50, 20],
    [35, 35, 30],
  ];
  for (let i = 0; i < 1000; i++) {
    const rng = mulberry32(60000 + i * 31);
    const dom = evalDomains[i % evalDomains.length];
    const sw = scenWeights[i % scenWeights.length];
    const s1 = +(1.5 + Math.floor(rng() * 26) * 0.1).toFixed(2);
    const s2 = +(1.5 + Math.floor(rng() * 26) * 0.1).toFixed(2);
    const s3 = +(1.2 + Math.floor(rng() * 25) * 0.1).toFixed(2);
    const finalL = +((sw[0] * s1 + sw[1] * s2 + sw[2] * s3) / 100).toFixed(2);
    const minS = Math.min(s1, s2, s3);
    const avgS = +((s1 + s2 + s3) / 3).toFixed(2);

    const shuf = shuffleWithCorrect(
      `${finalL.toFixed(2)}`,
      [
        `${minS.toFixed(2)}`,
        `${avgS !== finalL ? avgS.toFixed(2) : (finalL + 0.18).toFixed(2)}`,
        `${+(finalL + 0.24).toFixed(2)}`,
        `${+(Math.max(1, finalL - 0.22)).toFixed(2)}`,
      ],
      65000 + i
    );
    push({
      stageId: 'stage-4',
      branchId: 'b4-scoring',
      specRef: 'IG1252 §5.3.2.2.4',
      difficulty: 'Foundation',
      category: 'Final Object AN Level',
      prompt: `[${dom}] Compute the Final Evaluation Object AN Level (L = Σ W_si × L_si) from these 3 weighted scenarios:`,
      codeBlock: `Scenario 1: L_s1 = ${s1.toFixed(2)} (Weight ${sw[0]}%) | Scenario 2: L_s2 = ${s2.toFixed(2)} (Weight ${sw[1]}%) | Scenario 3: L_s3 = ${s3.toFixed(2)} (Weight ${sw[2]}%)`,
      options: shuf.options,
      correctIndex: shuf.correctIndex,
      explanation: `L = ${sw[0]}%×${s1.toFixed(2)} + ${sw[1]}%×${s2.toFixed(2)} + ${sw[2]}%×${s3.toFixed(2)} = ${finalL.toFixed(2)}.`,
      memoryTip: 'Final Evaluation Object Score = Weighted sum across all selected scenarios (Σ W_si = 100%).',
    });
  }

  // ==========================================================================
  // POOL D: 1,600+ RACI, LIFECYCLE, INTERFACE & CAPABILITY PROFILE SCENARIOS (STAGE 6)
  // ==========================================================================
  const raciContexts = [
    '5G Network Slice Lifecycle',
    'Transport Optical Path Provisioning',
    'Order Management → Service Orchestration',
    'Regulatory Disaster Prioritization',
    'Core AMF Scaling Operations',
    'RAN Coverage & Throughput Tuning',
    'Enterprise Private Line Assurance',
    'Multi-Tenant Cloud App Deployment',
    'Automated Contract SLA Negotiation',
    'Home Broadband Experience Assurance',
  ];
  const roleLabelMap: Record<string, string> = {
    R: 'Responsible (R)',
    C: 'Consulted (C)',
    I: 'Informed (I)',
    '-': 'Not Involved (-)',
  };

  // D1: 14 tasks × 4 roles × 10 contexts = 560 RACI questions
  RACI_TABLE_1.forEach((row, rIdx) => {
    const roleQueries: { roleName: string; code: string }[] = [
      { roleName: 'Intent Owner', code: row.owner },
      { roleName: 'Intent Handler', code: row.handler },
      { roleName: 'Human Operator', code: row.human },
      { roleName: 'Other Management Functions / Registry', code: row.other },
    ];
    roleQueries.forEach((rq, qIdx) => {
      raciContexts.forEach((ctx, cIdx) => {
        const correct = roleLabelMap[rq.code];
        const allOpts = Object.values(roleLabelMap);
        const shuf = shuffleWithCorrect(correct, allOpts, 80000 + rIdx * 100 + qIdx * 20 + cIdx);
        push({
          stageId: 'stage-6',
          branchId: 'b6-raci',
          specRef: 'IG1253 §9.1 Table 1',
          difficulty: rq.roleName === 'Human Operator' || row.task.includes('Feasibility') || row.task.includes('accept') ? 'Master' : 'Architect',
          category: 'RACI Matrix Drill',
          prompt: `[${ctx} — ${row.phase} Phase] In IG1253 Table 1 (normal autonomous operation), what is the RACI assignment of "${rq.roleName}" for the task "${row.task}"?`,
          options: shuf.options,
          correctIndex: shuf.correctIndex,
          explanation: `In IG1253 Table 1 (${row.phase} → "${row.task}"): Human=${row.human}, Intent Owner=${row.owner}, Intent Handler=${row.handler}, Other Mgmt Functions=${row.other}. (Accountable "A" is omitted because machines can never be legally accountable.)`,
          memoryTip: 'Handler-R Traps: Feasibility, Register Profile, Accept Intent, and ALL 5 Operation tasks. Human C = ONLY Identify Need & Plan Action!',
        });
      });
    });
  });

  // D2: Capability Profile Blacklist vs Whitelist & Property Drills (IG1253D) — ~640 questions
  IMCP_PROPERTIES.forEach((p, idx) => {
    const otherProps = IMCP_PROPERTIES.filter((x) => x.prop !== p.prop);
    for (let v = 0; v < 20; v++) {
      const sc = TELECOM_SCENARIOS[v % TELECOM_SCENARIOS.length];
      const facet = v % 3;
      if (facet === 0) {
        const shuf = shuffleWithCorrect(
          p.prop,
          otherProps.map((x) => x.prop).slice((idx + v) % 10, ((idx + v) % 10) + 4),
          90000 + idx * 40 + v
        );
        push({
          stageId: 'stage-6',
          branchId: 'b6-registry',
          specRef: 'IG1253D §4.4.3',
          difficulty: 'Architect',
          category: 'Capability Profile Vocabulary',
          prompt: `[${sc.name}] An IMF publishing its RDF Capability Profile in the Intent Manager Registry needs a property that: "${p.desc}". Which exact ` + '`imcp:`' + ` property is specified in IG1253D?`,
          options: shuf.options,
          correctIndex: shuf.correctIndex,
          explanation: `\`${p.prop}\` (Domain: \`${p.domain}\`, Range: \`${p.range}\`) — ${p.desc}.`,
          memoryTip: 'IG1253D `imcp:` vocabulary powers SPARQL discovery in the Intent Manager Registry.',
        });
      } else if (facet === 1) {
        const shuf = shuffleWithCorrect(
          p.range,
          ['imo:IntentModel', 'iio:InterfaceProcedure', 'iio:NotationFormat', 'xsd:string', 'rdf:Resource', 'imcp:IntentManagementScope', 'imo:intentLCMrole', 'imcp:IntentManagerProfile'].filter((x) => x !== p.range),
          92000 + idx * 40 + v
        );
        push({
          stageId: 'stage-6',
          branchId: 'b6-registry',
          specRef: 'IG1253D §4.4.3',
          difficulty: 'Master',
          category: 'RDF Domain & Range',
          prompt: `In IG1253D Appendix A (used to register an IMF for "${sc.name}"), what is the expected RDF Range of \`${p.prop}\`?`,
          options: shuf.options,
          correctIndex: shuf.correctIndex,
          explanation: `\`${p.prop}\` has Domain \`${p.domain}\` and Range \`${p.range}\` (${p.desc}).`,
          memoryTip: 'Range tells you the class/type of the OBJECT pointed to by the property!',
        });
      } else {
        const shuf = shuffleWithCorrect(
          p.desc,
          otherProps.map((x) => x.desc).slice((idx + v) % 10, ((idx + v) % 10) + 4),
          94000 + idx * 40 + v
        );
        push({
          stageId: 'stage-6',
          branchId: 'b6-registry',
          specRef: 'IG1253D §4.4.3',
          difficulty: 'Foundation',
          category: 'Capability Profile Semantics',
          prompt: `While querying the SPARQL Intent Manager Registry for "${sc.name}", you encounter the predicate \`${p.prop}\`. What does it declare?`,
          options: shuf.options,
          correctIndex: shuf.correctIndex,
          explanation: `\`${p.prop}\`: ${p.desc} (Domain: ${p.domain}, Range: ${p.range}).`,
          memoryTip: 'Full Model = Blacklist (`notSupportedModelArtifact`) | Partial Model = Whitelist (`supportedModelArtifact`).',
        });
      }
    }
  });

  // D3: Scope & Interface Procedure Drills — ~400 questions
  const procCases = [
    { proc: 'SET', phase: 'Distribution', mandatory: 'Mandatory', intent: 'Create or modify an active intent and receive an initial accept/reject report' },
    { proc: 'REMOVE', phase: 'Distribution / Retirement', mandatory: 'Mandatory', intent: 'Retire an obsolete intent, freeing its resources and receiving a final report' },
    { proc: 'REPORT', phase: 'Operation', mandatory: 'Mandatory', intent: 'Push real-time compliance status or degradation alerts from Handler to Owner' },
    { proc: 'PROBE / ESTIMATE', phase: 'Investigation', mandatory: 'Optional', intent: 'Dry-run a candidate intent to predict achievable outcomes WITHOUT modifying live network state' },
    { proc: 'BEST / PROPOSAL', phase: 'Investigation or Operation', mandatory: 'Optional', intent: 'Ask the Handler to propose the strongest/most ambitious intent configuration it can currently support' },
    { proc: 'JUDGE / PREFERENCE', phase: 'Operation', mandatory: 'Optional', intent: 'Handler asks the Owner to select a preferred trade-off among multiple projected action alternatives' },
  ];

  procCases.forEach((pc, idx) => {
    for (let k = 0; k < 40; k++) {
      const sc = TELECOM_SCENARIOS[k % TELECOM_SCENARIOS.length];
      const others = procCases.filter((x) => x.proc !== pc.proc);
      const shuf = shuffleWithCorrect(
        `${pc.proc} (${pc.mandatory})`,
        others.map((x) => `${x.proc} (${x.mandatory})`).slice(k % 3, (k % 3) + 3),
        96000 + idx * 50 + k
      );
      push({
        stageId: 'stage-6',
        branchId: 'b6-interface',
        specRef: 'IG1253 §10 & IG1253D §2',
        difficulty: k % 2 === 0 ? 'Foundation' : 'Architect',
        category: 'Intent Interface Procedures',
        prompt: `[${sc.name} — ${pc.phase}] Which Intent Interface procedure enables an IMF to: "${pc.intent}"?`,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `${pc.proc} is a ${pc.mandatory} Intent Interface procedure used during ${pc.phase} to ${pc.intent.toLowerCase()}.`,
        memoryTip: 'Mandatory = S-R-R (Set, Remove, Report) | Optional = P-E (Dry-run), B-P (Best offer), J-P (Pick alternative).',
      });
    }
  });

  IMCP_SCOPES.forEach((s, idx) => {
    for (let k = 0; k < 20; k++) {
      const others = IMCP_SCOPES.filter((x) => x.id !== s.id);
      const shuf = shuffleWithCorrect(
        `${s.id} (${s.layer})`,
        others.map((x) => `${x.id} (${x.layer})`).slice((idx + k) % 4, ((idx + k) % 4) + 3),
        98000 + idx * 30 + k
      );
      push({
        stageId: 'stage-6',
        branchId: 'b6-scopes',
        specRef: 'IG1253D §1.2 & §4.4.2',
        difficulty: 'Foundation',
        category: 'Intent Management Scopes',
        prompt: `Which standardized IG1253D scope individual covers "${s.desc}" (Scenario Variant #${k + 1})?`,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `${s.id} operates at the ${s.layer} layer for: ${s.desc}.`,
        memoryTip: '8 `imcp:` Scopes = 4 Biz + 1 Svc + 3 Res.',
      });
    }
  });

  // ==========================================================================
  // POOL E: 2,400+ TURTLE RDF, EXPECTATION MODELING & TIO v3.6.0 QUESTIONS (STAGES 7 & 8)
  // ==========================================================================

  // E1: 23 TIO Release 3 Specs × 20 variants = 460 questions (Stage 7)
  TIO_R3_SPECS.forEach((sp, idx) => {
    const others = TIO_R3_SPECS.filter((x) => x.id !== sp.id);
    for (let v = 0; v < 20; v++) {
      if (v % 2 === 0) {
        const shuf = shuffleWithCorrect(
          `${sp.id} (${sp.group})`,
          others.map((x) => `${x.id} (${x.group})`).slice((idx + v) % 16, ((idx + v) % 16) + 4),
          110000 + idx * 30 + v
        );
        push({
          stageId: 'stage-7',
          branchId: 'b7-tio-r3',
          specRef: 'TR292 v3.6.0 §3',
          difficulty: 'Architect',
          category: 'TIO Release 3 Suite',
          prompt: `[TIO v3.6.0 Architecture Check #${v / 2 + 1}] Which specification inside TM Forum Intent Ontology Release 3 defines "${sp.title}"?`,
          options: shuf.options,
          correctIndex: shuf.correctIndex,
          explanation: `${sp.id} (v3.6.0) is part of TIO Release 3 (${sp.group}): ${sp.title}.`,
          memoryTip: '292 = Base Ontology (A–I + 299) | 290 = Common Model (A/B/V) | 291 = Extensions (A,B,C,G,H,I).',
        });
      } else {
        const shuf = shuffleWithCorrect(
          sp.title,
          others.map((x) => x.title).slice((idx + v) % 16, ((idx + v) % 16) + 4),
          112000 + idx * 30 + v
        );
        push({
          stageId: 'stage-7',
          branchId: 'b7-tio-r3',
          specRef: 'TR292 v3.6.0 §3',
          difficulty: 'Foundation',
          category: 'TIO Release 3 Suite',
          prompt: `What does TIO Release 3 specification ${sp.id} (v3.6.0, ${sp.group}) specify?`,
          options: shuf.options,
          correctIndex: shuf.correctIndex,
          explanation: `${sp.id} specifies "${sp.title}" within the ${sp.group} layer of TIO v3.6.0.`,
          memoryTip: `TIO v3.6.0: ${sp.id} → ${sp.title}.`,
        });
      }
    }
  });

  // E2: 12 `imo:` Vocabulary Terms × 25 variants = 300 questions (Stage 7)
  IMO_VOCAB.forEach((v, idx) => {
    const others = IMO_VOCAB.filter((x) => x.term !== v.term);
    for (let k = 0; k < 25; k++) {
      const shuf = shuffleWithCorrect(
        `${v.term} (${v.kind})`,
        others.map((x) => `${x.term} (${x.kind})`).slice((idx + k) % 7, ((idx + k) % 7) + 4),
        120000 + idx * 40 + k
      );
      push({
        stageId: 'stage-7',
        branchId: 'b7-imo-vocab',
        specRef: 'TR292 Appendix A',
        difficulty: v.term.toLowerCase().includes('owner') || v.term.toLowerCase().includes('handler') ? 'Master' : 'Architect',
        category: 'TIO Base Vocabulary (imo:)',
        prompt: `[Ontology Modeling Drill #${k + 1}] Which exact TR292 Appendix A vocabulary element (${v.parent}) matches this definition: "${v.desc}"?`,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `\`${v.term}\` is an \`${v.kind}\` (${v.parent}): ${v.desc}.`,
        memoryTip: 'UpperCase = Class (`imo:Owner`); lowerCase = Property (`imo:owner`).',
      });
    }
  });

  // E3: 1,000+ Live Turtle Code-Reading & Expectation Compliance Evaluation Drills (Stage 8)
  for (let i = 0; i < 1000; i++) {
    const sc = TELECOM_SCENARIOS[i % TELECOM_SCENARIOS.length];
    const mode = i % 5;
    const rng = mulberry32(140000 + i * 19);

    if (mode === 0) {
      // MaxMetricExpectation live evaluation
      const limit = Math.max(2, sc.limit + ((i % 7) - 3));
      const measured = rng() > 0.5 ? Math.max(1, limit - (1 + (i % 4))) : limit + (1 + (i % 8));
      const compliant = measured <= limit;
      const turtle = `ope:Intent_${i + 1} a imm:Intent ;\n  imm:hasExpectation [\n    a imm:MaxMetricExpectation ;\n    imm:target _:slice ;\n    imm:params [ kpi:${sc.kpi} ${limit} ]\n  ] .\n# Measured runtime value on inv:slice_${100 + i}: ${sc.kpi} = ${measured} ${sc.unit}`;
      const correct = compliant
        ? `Compliant — measured ${measured} ${sc.unit} does NOT exceed maximum ceiling ${limit} ${sc.unit} (reported in imm:params)`
        : `Violated / Degraded — measured ${measured} ${sc.unit} exceeds maximum ceiling ${limit} ${sc.unit} (moved to imm:paramsViolated)`;
      const shuf = shuffleWithCorrect(
        correct,
        [
          compliant
            ? `Violated — MaxMetricExpectation requires measured value to be STRICTLY GREATER than ${limit} ${sc.unit}`
            : `Compliant — MaxMetricExpectation allows exceeding ${limit} ${sc.unit} by up to 50%`,
          `Ignored — metric expectations are non-binding like imm:Context`,
          `Syntax Error — _:slice cannot be used as an imm:target`,
        ],
        145000 + i
      );
      push({
        stageId: 'stage-8',
        branchId: 'b8-deliv-prop-met',
        specRef: 'IG1253A §2.3.3 & §4',
        difficulty: 'Foundation',
        category: 'Turtle Metric Evaluation',
        prompt: `[${sc.name}] Evaluate this IG1253A Turtle Intent against the measured runtime KPI:`,
        codeBlock: turtle,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `\`imm:MaxMetricExpectation\` sets a CEILING (≤ ${limit} ${sc.unit}). Measured ${measured} ${sc.unit} is ${compliant ? '≤' : '>'} ${limit} ${sc.unit} → ${compliant ? 'Compliant' : 'Violated (`imm:paramsViolated`, `imm:degraded`)'}.`,
        memoryTip: 'MaxMetric = Ceiling (lower is OK) | MinMetric = Floor (higher is OK).',
      });
    } else if (mode === 1) {
      // MinMetricExpectation live evaluation
      const limit = sc.minLimit;
      const measured = rng() > 0.5 ? sc.minGood : sc.minBad;
      const compliant = measured >= limit;
      const turtle = `ope:Intent_${i + 1} a imm:Intent ;\n  imm:hasExpectation [\n    a imm:MinMetricExpectation ;\n    imm:target _:slice ;\n    imm:params [ tel:${sc.minKpi} ${limit} ]\n  ] .\n# Measured runtime value on inv:slice_${100 + i}: ${sc.minKpi} = ${measured}`;
      const correct = compliant
        ? `Compliant — measured ${measured} meets or exceeds minimum floor ${limit}`
        : `Violated / Degraded — measured ${measured} falls below minimum floor ${limit} (reported in imm:paramsViolated)`;
      const shuf = shuffleWithCorrect(
        correct,
        [
          compliant
            ? `Violated — MinMetricExpectation requires exact equality to ${limit}`
            : `Compliant — MinMetricExpectation allows falling below ${limit} during maintenance`,
          `Non-binding — MinMetricExpectation is omitted from Intent Reports`,
          `Invalid — MinMetricExpectation must target an imm:Context object`,
        ],
        150000 + i
      );
      push({
        stageId: 'stage-8',
        branchId: 'b8-deliv-prop-met',
        specRef: 'IG1253A §2.3.3 & §4',
        difficulty: 'Foundation',
        category: 'Turtle Metric Evaluation',
        prompt: `[${sc.name}] Evaluate this IG1253A \`MinMetricExpectation\` against the live network measurement:`,
        codeBlock: turtle,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `\`imm:MinMetricExpectation\` sets a FLOOR (≥ ${limit}). Measured ${measured} is ${compliant ? '≥' : '<'} ${limit} → ${compliant ? 'Compliant' : 'Violated'}.`,
        memoryTip: 'MinMetric = Floor (higher is better; dropping below triggers violation!).',
      });
    } else if (mode === 2) {
      // Identify Expectation Pattern from Turtle snippet
      const ep = EXPECTATION_PATTERNS[i % EXPECTATION_PATTERNS.length];
      const others = EXPECTATION_PATTERNS.filter((x) => x.cls !== ep.cls);
      const shuf = shuffleWithCorrect(
        `${ep.cls} (${ep.name})`,
        others.map((x) => `${x.cls} (${x.name})`).slice(i % 5, (i % 5) + 3),
        155000 + i
      );
      push({
        stageId: 'stage-8',
        branchId: 'b8-alloc-coex-share',
        specRef: 'IG1253A §2.3',
        difficulty: 'Architect',
        category: 'Expectation Pattern ID',
        prompt: `[${sc.name}] You need to model this requirement in IG1253A: "${ep.desc}". Which Expectation class should you use?`,
        codeBlock: `# Target Service: ${sc.svc} | Region: ${sc.region}\n# Example structure:\n${ep.snippet}`,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `\`${ep.cls}\` (${ep.name}) expresses: ${ep.desc}.`,
        memoryTip: '8 Expectation Patterns = D-P-M-A-C-S-C-R.',
      });
    } else if (mode === 3) {
      // Allocation vs Coexistence vs Sharing vs Context trap
      const trapType = Math.floor(i / 5) % 4;
      const prompts = [
        {
          q: `[${sc.name}] The intent pins \`${sc.svc}\` to \`${sc.dc}\` inside \`${sc.region}\`. Which expectation enforces this fixed placement?`,
          ans: 'imm:AllocationExpectation',
          exp: 'AllocationExpectation constrains deployment to a specific region or datacenter IRI.',
        },
        {
          q: `[${sc.name}] \`${sc.svc}\` and \`${sc.helper}\` must run in the SAME datacenter, but the handler may freely choose WHICH datacenter. Which expectation models this?`,
          ans: 'imm:CoexistanceExpectation',
          exp: 'CoexistanceExpectation enforces relative co-location without pinning a specific datacenter.',
        },
        {
          q: `[${sc.name}] The enterprise demands zero multi-tenancy on \`_:slice\` (\`tel:sharingRestriction tel:sameCustomer\`). Which expectation overrides the default sharing-allowed behavior?`,
          ans: 'imm:SharingExpectation',
          exp: 'Sharing is allowed by default in IG1253A; SharingExpectation restricts reuse across tenants.',
        },
        {
          q: `[${sc.name}] The owner attaches non-binding VIP customer market background to help prioritization without ever causing compliance violation. Which class is used?`,
          ans: 'imm:Context (via imm:hasContext)',
          exp: 'imm:Context supplies optional non-binding info — never evaluated for violation and omitted from IG1253A reports.',
        },
      ];
      const chosen = prompts[trapType];
      const allAns = ['imm:AllocationExpectation', 'imm:CoexistanceExpectation', 'imm:SharingExpectation', 'imm:Context (via imm:hasContext)'];
      const shuf = shuffleWithCorrect(chosen.ans, allAns, 160000 + i);
      push({
        stageId: 'stage-8',
        branchId: trapType === 3 ? 'b8-context-mirror' : 'b8-alloc-coex-share',
        specRef: 'IG1253A §2.3.4–2.4',
        difficulty: 'Architect',
        category: 'Placement, Sharing & Context',
        prompt: chosen.q,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: chosen.exp,
        memoryTip: 'Pin DC = Allocation | Same DC = Coexistence | No Roommates = Sharing | FYI only = Context.',
      });
    } else {
      // Constructed Proxy URI & 3GPP TS 28.312 Mapping (Stage 7)
      const domainHost = `https://www.csp${(i % 9) + 1}.com`;
      const sysPath = `/Region${(i % 5) + 1}/ServiceCatalog`;
      const ldn = `/Services/${sc.svc.replace('cat:', '')}_${1000 + i}`;
      const expectedUri = `${domainHost}${sysPath}${ldn}`;
      const shuf = shuffleWithCorrect(
        expectedUri,
        [
          `urn:3gpp:local:${ldn}`,
          `_:proxy_${1000 + i}`,
          `${domainHost}/rdf/blank/${sc.kpi}`,
        ],
        165000 + i
      );
      push({
        stageId: 'stage-7',
        branchId: 'b7-federation',
        specRef: 'IG1253 §14.5.1 (3GPP TS 32.158)',
        difficulty: 'Architect',
        category: 'Proxy URI Construction',
        prompt: `[${sc.name}] To reference a legacy non-RDF catalog object whose Distinguished Name lacks a domain component, assemble its IG1253 §14.5.1 3-part Proxy URI:`,
        codeBlock: `1) Admin Domain: ${domainHost}\n2) Target System Path: ${sysPath}\n3) Local Identifier (LDN): ${ldn}`,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `Per IG1253 §14.5.1 (3GPP TS 32.158), a Proxy URI concatenates [Admin Domain] + [Target System Path] + [LDN] = ${expectedUri}.`,
        memoryTip: 'Proxy URI = Domain + System Path + LDN (3 clean segments!).',
      });
    }
  }

  // E4: 600 Intent Expressiveness, Properties & Conflicts Drills (Stage 5)
  const exprCases = [
    { area: 'SLA negotiations and agreement', ex: 'Maintain at least 10% financial margin across all automatically negotiated enterprise SLAs', cat: 'Service-agnostic / Financial' },
    { area: 'Delivery of user services', ex: 'Keep all subscriber data and service instances strictly inside a sovereign geographical country', cat: 'Service-specific' },
    { area: 'Behavior of resource services', ex: 'Translate user slice latency/throughput goals into NF deployment and slice resource KPIs', cat: 'Resource layer' },
    { area: 'Regulatory and legislative requirements', ex: 'Regulator pushes machine-readable intent reprioritizing emergency responder traffic during a disaster', cat: 'Service-agnostic / Regulatory' },
    { area: 'Solution Bias', ex: 'Measure and prevent social, racial, or regional training-data bias in automated QoS allocation', cat: 'Common sense / Ethical' },
    { area: 'Limit Risk Taking', ex: 'Allow higher operational disruption risk ONLY when projected business gain exceeds a defined trade-off threshold', cat: 'Behavioral & Interaction' },
    { area: 'Common sense', ex: 'Maximize resource utilization (instead of naively minimizing resource usage to zero)', cat: 'Common sense' },
    { area: 'Communicate and escalate to humans', ex: 'Require human approval before executing high-risk core failovers, relaxing thresholds as AI proves trustworthy', cat: 'Behavioral & Interaction' },
    { area: 'Customer and resource value', ex: 'Weight Platinum vs Gold vs Silver customer utility to prioritize scarce 5G spectrum during congestion', cat: 'Common sense / Utility' },
    { area: 'Default or minimum requirements', ex: 'Enforce baseline link encryption and minimum availability globally across EVERY service instance', cat: 'Global Default' },
  ];

  exprCases.forEach((ec, idx) => {
    for (let k = 0; k < 60; k++) {
      const sc = TELECOM_SCENARIOS[k % TELECOM_SCENARIOS.length];
      const others = exprCases.filter((x) => x.area !== ec.area);
      const shuf = shuffleWithCorrect(
        ec.area,
        others.map((x) => x.area).slice((idx + k) % 6, ((idx + k) % 6) + 3),
        180000 + idx * 70 + k
      );
      push({
        stageId: 'stage-5',
        branchId: 'b5-expressiveness',
        specRef: `IG1253 §5.${idx + 1}`,
        difficulty: k % 3 === 0 ? 'Architect' : 'Foundation',
        category: '10 Expressiveness Areas',
        prompt: `[${sc.name} — Variant #${k + 1}] An operator encodes this expectation into an Intent: "${ec.ex}". Which of IG1253 Chapter 5’s 10 Expressiveness Areas does this exemplify?`,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `IG1253 §5.${idx + 1} ("${ec.area}") specifically covers this pattern (${ec.cat}).`,
        memoryTip: '10E Pairs: Business (SLA, UserSvc) + Tech (ResSvc, Defaults) + Law/Ethics (Reg, Bias) + Judgment (Risk, CommonSense, Escalation, Value).',
      });
    }
  });

  // ==========================================================================
  // POOL F: 2,200+ TR290B v3.6.0 REPORTING, SCOPE, TARGET SPLIT & OBSERVATION DRILLS (STAGE 9)
  // ==========================================================================

  // F1: 12 TR290B Namespaces × 25 variants = 200 questions
  TR290B_PREFIXES.forEach((ns, idx) => {
    const others = TR290B_PREFIXES.filter((x) => x.prefix !== ns.prefix);
    for (let k = 0; k < 25; k++) {
      const shuf = shuffleWithCorrect(
        `${ns.prefix} (${ns.uri})`,
        others.map((x) => `${x.prefix} (${x.uri})`).slice((idx + k) % 4, ((idx + k) % 4) + 3),
        200000 + idx * 30 + k
      );
      push({
        stageId: 'stage-9',
        branchId: 'b9-graph-namespaces',
        specRef: 'TR290B v3.6.0 Table 1',
        difficulty: 'Foundation',
        category: 'TR290B Namespaces',
        prompt: `[Report Serialization Check #${k + 1}] In TR290B v3.6.0, which prefix & namespace provide: "${ns.desc}"?`,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `\`${ns.prefix}\` → \`${ns.uri}\` (${ns.desc}).`,
        memoryTip: '7 TMF v3.6.0 Prefixes = I-I-L-Q-S-F-M (`icm, imo, log, quan, set, fun, met`) + `t:` (W3C Time).',
      });
    }
  });

  // F2: 2,000 Dynamic TR290B Scenario Evaluation Drills (Target Splitting, Scope/Blank Node, States, Observations)
  for (let i = 0; i < 2000; i++) {
    const sc = TELECOM_SCENARIOS[i % TELECOM_SCENARIOS.length];
    const mode = i % 4;
    const rng = mulberry32(220000 + i * 29);

    if (mode === 0) {
      // Target Report Splitting + targetCount scenarios
      const totalTargets = 10 + (i % 490) * 10;
      const degradedCount = rng() > 0.35 ? 1 + (i % 7) : 0;
      const unknownCount = degradedCount === 0 && rng() > 0.5 ? 1 + (i % 3) : 0;
      const isSplit = degradedCount > 0 || unknownCount > 0;
      const compliantCount = totalTargets - degradedCount - unknownCount;
      const code = `Target Pool (${sc.name}): ${totalTargets} dynamically selected resources\n- Compliant: ${compliantCount}\n- Degraded (violated ${sc.kpi}): ${degradedCount}\n- Unknown / Unreachable targets: ${unknownCount}`;

      const correct = isSplit
        ? `Split into separate icm:ExpectationReport + partial icm:TargetReport pairs (compliant subset vs non-compliant/unknown subset), using icm:targetCount to avoid dumping all ${totalTargets} dynamic IRIs`
        : `Emit ONE icm:ExpectationReport with ONE icm:TargetReport (icm:result true, icm:targetCount ${totalTargets}), without enumerating all ${totalTargets} dynamically matched IRIs`;
      const shuf = shuffleWithCorrect(
        correct,
        [
          isSplit
            ? `Emit ONE icm:ExpectationReport with icm:result true because ${compliantCount} of ${totalTargets} resources passed`
            : `Split into ${totalTargets} separate single-member icm:ExpectationReports even though all outcomes are identical`,
          `Re-run the abstract selection function inside the report payload so the Owner resolves all ${totalTargets} resources itself`,
          `Treat Unknown/Unreachable targets as compliant until manual polling finishes`,
        ],
        225000 + i
      );
      push({
        stageId: 'stage-9',
        branchId: 'b9-target-split',
        specRef: 'TR290B §6.4–6.5',
        difficulty: unknownCount > 0 ? 'Master' : 'Architect',
        category: 'Target Report Splitting',
        prompt: `[${sc.name}] According to TR290B v3.6.0 §6.4–6.5, how must the Intent Handler structure \`icm:TargetReport\` for this runtime snapshot?`,
        codeBlock: code,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: unknownCount > 0
          ? `Unknown targets cannot be observed and MUST be treated as NON-COMPLIANT (§6.4). Because outcomes differ across the ${totalTargets} targets, TR290B §6.5.2 splits reporting into partial TargetReports + uses \`icm:targetCount\` (§6.5.1).`
          : isSplit
          ? `Because ${degradedCount} target(s) degraded while ${compliantCount} remained compliant, TR290B §6.5.2 splits reporting into multiple ExpectationReports with partial TargetReports and \`icm:targetCount\`.`
          : `All ${totalTargets} targets share the exact same compliant outcome, so 1 ExpectationReport + 1 TargetReport with \`icm:targetCount ${totalTargets}\` suffices (§6.5.1–6.5.2).`,
        memoryTip: 'Same Outcome = 1 TargetReport | Mixed/Unknown Outcome = SPLIT + `icm:targetCount`!',
      });
    } else if (mode === 1) {
      // Reporting Scope & Hidden-Contributor Logic (`allOf` vs `anyOf`)
      const logicOp = i % 2 === 0 ? 'log:allOf' : 'icm:anyOf';
      const e1Ok = rng() > 0.5;
      const e2Ok = rng() > 0.5;
      const rootResult = logicOp === 'log:allOf' ? e1Ok && e2Ok : e1Ok || e2Ok;
      const code = `ex:Intent_${i + 1} a icm:Intent ; ${logicOp} ( ex:E1 ex:E2 ) .\n# Reporting Scope (icm:Target): rdfs:member ex:E1 .  (NOTE: ex:E2 NOT in scope!)\n# Live Evaluation: ex:E1 = ${e1Ok}, ex:E2 = ${e2Ok}`;

      const correct = `Root ex:IR has icm:result ${rootResult} (evaluates BOTH E1 & E2), and icm:resultFrom includes ONLY ex:ER1 (icm:result ${e1Ok})`;
      const shuf = shuffleWithCorrect(
        correct,
        [
          `Root ex:IR has icm:result ${!rootResult} and lists BOTH ex:ER1 and ex:ER2 in icm:resultFrom`,
          `Root ex:IR is omitted completely because ex:Intent_${i + 1} was not explicitly listed in icm:Target`,
          `Root ex:IR ignores ex:E2 completely and copies ex:E1's boolean (${e1Ok}) regardless of ${logicOp}`,
        ],
        235000 + i
      );
      push({
        stageId: 'stage-9',
        branchId: 'b9-scope-blanks',
        specRef: 'TR290B §3',
        difficulty: 'Master',
        category: 'Reporting Scope Logic',
        prompt: `[${sc.name}] Determine the exact TR290B v3.6.0 IntentReport output for this scoped \`${logicOp}\` intent:`,
        codeBlock: code,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `Under ${logicOp}, (${e1Ok} ${logicOp === 'log:allOf' ? 'AND' : 'OR'} ${e2Ok}) = ${rootResult}. Root \`icm:IntentReport\` is ALWAYS generated with overall \`icm:result ${rootResult}\`, while \`icm:resultFrom\` only includes scoped member \`ex:ER1\` (${e1Ok}).`,
        memoryTip: 'Scope filters what is SHOWN (`resultFrom`), NEVER what is EVALUATED (`IntentReport icm:result`)!',
      });
    } else if (mode === 2) {
      // ObservationReportingExpectation vs Basic ReportingExpectation
      const isObs = i % 2 === 0;
      const measured = rng() > 0.4 ? sc.good : sc.bad;
      const ok = measured <= sc.limit;
      const expCls = isObs ? 'icm:ObservationReportingExpectation' : 'icm:ReportingExpectation';
      const code = `# Reporting Expectation Class: ${expCls}\n# Condition ex:C1: quan:smaller ( ex:${sc.kpi} "${sc.limit}${sc.unit}"^^quan:quantity )\n# Live measurement: "${measured}${sc.unit}"^^quan:quantity`;

      const correct = isObs
        ? `ConditionReport emits icm:result ${ok} PLUS met:observed [ a met:Observation ; met:observedMetric ex:${sc.kpi} ; rdf:value "${measured}${sc.unit}"^^quan:quantity ]`
        : `ConditionReport emits Basic Content ONLY (icm:about ex:C1 ; icm:result ${ok}) without met:Observation telemetry`;
      const shuf = shuffleWithCorrect(
        correct,
        [
          isObs
            ? `ConditionReport omits icm:result and sends ONLY raw rdf:value "${measured}${sc.unit}"`
            : `ConditionReport MUST always include met:Observation even for basic icm:ReportingExpectation`,
          `ConditionReport uses imm:paramsViolated instead of icm:result`,
          `Observation data is placed directly inside imm:Context`,
        ],
        245000 + i
      );
      push({
        stageId: 'stage-9',
        branchId: 'b9-observations',
        specRef: 'TR290B §5 & §7',
        difficulty: 'Architect',
        category: 'Observation Reports',
        prompt: `[${sc.name}] What will the Handler include in \`ex:CR1\` (\`icm:ConditionReport\`) given this reporting configuration?`,
        codeBlock: code,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: isObs
          ? `\`icm:ObservationReportingExpectation\` adds \`met:Observation\` (\`met:observed\`, \`met:observedMetric\`, \`rdf:value\`) on top of Basic Content (\`icm:result ${ok}\`).`
          : `Basic \`icm:ReportingExpectation\` returns Basic Intent Report Content (\`icm:result ${ok}\`) without \`met:Observation\`.`,
        memoryTip: '`ReportingExpectation` = Pass/Fail | `ObservationReportingExpectation` = Pass/Fail + `met:Observation`!',
      });
    } else {
      // Handling State, Update State, Event Trigger & Sequence Numbers
      const seq1 = 1 + (i % 15);
      const gap = 1 + (i % 4);
      const seq2 = seq1 + gap;
      const degraded = i % 3 === 0;
      const updateStarted = i % 4 !== 0;
      const code = `Intent Report #${seq2} (previous received by this Owner was #${seq1})\n- Overall Compliance: ${degraded ? 'Degraded (triggered by imo:Degrades)' : 'Compliant'}\n- Update State Machine started?: ${updateStarted ? 'Yes (idle — no update ongoing)' : 'NOT started yet'}`;

      const correct = degraded
        ? `Valid sequence (${seq2} > ${seq1}); sets imo:handlingState imo:StateDegraded, imo:event [ a imo:Degrades ], icm:result false, and ${updateStarted ? 'imo:updateState imo:StateNoUpdate' : 'OMITS imo:updateState'}`
        : `Valid sequence (${seq2} > ${seq1}); sets imo:handlingState imo:StateCompliant, icm:result true, and ${updateStarted ? 'imo:updateState imo:StateNoUpdate' : 'OMITS imo:updateState'}`;
      const shuf = shuffleWithCorrect(
        correct,
        [
          `Invalid sequence error because report #${seq1 + 1} was skipped`,
          `Sets icm:result ${degraded ? 'imo:StateDegraded' : 'imo:StateCompliant'} (instead of xsd:boolean)`,
          `Sets imo:updateState imo:StateNoUpdate even when the update state machine has NOT started yet`,
        ],
        255000 + i
      );
      push({
        stageId: 'stage-9',
        branchId: 'b9-eval-states',
        specRef: 'TR290B §6.3 & §6.8.1',
        difficulty: 'Master',
        category: 'Report States & Events',
        prompt: `[${sc.name}] Verify how TR290B v3.6.0 encodes the sequence number, state machines, and event trigger for this report:`,
        codeBlock: code,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: `Gaps in \`icm:reportNumber\` (${seq1} → ${seq2}) are valid when multiple receivers exist. \`icm:result\` is boolean, \`imo:handlingState\` carries \`${degraded ? 'imo:StateDegraded' : 'imo:StateCompliant'}\`, and an unstarted state machine property MUST be omitted.`,
        memoryTip: 'Gaps OK | `icm:result` = Boolean | Unstarted State Machine = OMIT!',
      });
    }
  }

  // ==========================================================================
  // POOL G: 1,100+ CROSS-STAGE SYNTHESIS & MEMORY-ANCHOR TRANSFER QUESTIONS
  // ==========================================================================
  const crossPairs = [
    {
      stageId: 'stage-0',
      branchId: 'b0-biz-models',
      specRef: 'IG1218 §2.2',
      q: 'In IG1218’s 5 AN Roles, which role provides network services including both CFS (Customer-Facing Services) and RFS (Resource-Facing Services)?',
      a: 'Network Operator (NOP)',
      d: ['Communication Service Customer (CSC)', 'Domain Network Solution Provider (NSP)', 'OSS/BSS Solution Provider'],
      exp: 'IG1218 §2.2 defines NOP as designing, building, and operating networks providing CFS & RFS.',
      tip: '5 Roles = C-C-N-N-O (NOP owns CFS & RFS).',
    },
    {
      stageId: 'stage-1',
      branchId: 'b1-7principles',
      specRef: 'IG1251 §2.2',
      q: 'Which IG1251 Core Architectural Principle guarantees that an L2 Autonomous Domain can cleanly interoperate with an L4 Autonomous Domain as both evolve?',
      a: 'Principle 07: Supports interactions between Autonomous Domains of different Autonomy Levels',
      d: ['Principle 01: Decoupled Operational Layers', 'Principle 04: Endogenous Intelligence', 'Principle 05: Single Domain Autonomy'],
      exp: 'Principle 07 explicitly supports heterogeneous autonomy levels and dynamic runtime competence changes.',
      tip: 'D-I-C-E-S-C-H: H = Heterogeneous Levels (Principle 07)!',
    },
    {
      stageId: 'stage-2',
      branchId: 'b2-ad-blocks',
      specRef: 'IG1251 Table 9',
      q: 'Which four sub-blocks compose the cross-layer Knowledge and Intelligence (K&I) Platform connected via K1, K2, and K3?',
      a: 'Application Catalog (AC), Model Training (MT), Knowledge Base (KB), and Data Services (DS)',
      d: ['Knowledge Governance (KG), Knowledge Optimization (KO), Knowledge Base (KB), and Site Intelligence (SI)', 'Awareness (Aw), Analysis (An), Decision (D), and Execution (E)', 'Business, Service, Resource, and User Closed Loops'],
      exp: 'IG1251 Table 9 defines K&I = AC + MT + KB + DS.',
      tip: 'K&I = A-M-K-D | AD Local DI = G-O-B.',
    },
    {
      stageId: 'stage-3',
      branchId: 'b3-aade',
      specRef: 'IG1230 §7.2.2 Fig 7-6',
      q: 'What does the control-loop operational model acronym FOCALE (referenced in IG1230 §7.2.2) stand for?',
      a: 'Foundation – Observe – Compare – Act – Learn – rEason',
      d: ['Federated – Open – Cloud – Autonomous – Loop – Engine', 'Fast – Optical – Core – Access – Layer – Execution', 'Formal – Ontology – Condition – Action – Lifecycle – Evaluation'],
      exp: 'Strassner et al. (2006) FOCALE = Foundation, Observe, Compare, Act, Learn, rEason.',
      tip: 'FOCALE = Foundation-Observe-Compare-Act-Learn-rEason.',
    },
    {
      stageId: 'stage-3',
      branchId: 'b3-layered-ai',
      specRef: 'IG1230 §8.2.4',
      q: 'In IG1230 §8.2.4’s Inference Framework, what triggers automated Local Optimization / policy-driven retraining at the Management Layer?',
      a: 'Degradation below a policy threshold (e.g., model accuracy dropping below 75%), triggering incremental online learning and best-version upgrade',
      d: ['Waiting 12 months for a manual software waterfall release', 'Deleting the Knowledge Base whenever an alarm fires', 'Turning off Site Intelligence at every Network Element'],
      exp: 'IG1230 §8.2.4 details Local Optimization with incremental online learning and policy-driven retraining (e.g. accuracy < 75%).',
      tip: 'Local Inference self-watches accuracy (<75% → retrain & upgrade!).',
    },
    {
      stageId: 'stage-5',
      branchId: 'b5-conflicts',
      specRef: 'IG1253 §18.1',
      q: 'When an Intent requests a valid new customer customization that the Autonomous Network lacks implementation artifacts (policies/rApps/ML models) to fulfill, what does IG1253 §18.1 call this?',
      a: 'A "Breach of Autonomy" (requiring human developers/data scientists to add new capability artifacts)',
      d: ['A "Subsumption Resolution"', 'A "Periphery DSL Translation"', 'A "Proxy URI Collision"'],
      exp: 'IG1253 §18.1 defines a breach of autonomy as a valid business customization the system cannot self-adapt to without human coding.',
      tip: 'Valid new wish + missing implementation artifact = Breach of Autonomy!',
    },
    {
      stageId: 'stage-7',
      branchId: 'b7-federation',
      specRef: 'IG1253 §21 Table 3',
      q: 'In IG1253 Appendix B Table 3 (Mapping TM Forum Intent Model to 3GPP TS 28.312 Rel. 17), what does `icm:target` map to in 3GPP?',
      a: '`expectationObject.ObjectInstance`',
      d: ['`expectationTargets`', '`expectationObject.objectType`', '`imo:handlingState`'],
      exp: 'Table 3 maps `icm:target` → `expectationObject.ObjectInstance`; `icm:propertyParams` → `expectationTargets` + `expectationContexts`; `icm:deliveryParams` → `expectationObject.objectType` + `ObjectContexts`.',
      tip: '3GPP Map: target → ObjectInstance | propertyParams → Targets+Contexts | deliveryParams → objectType+ObjectContexts.',
    },
    {
      stageId: 'stage-8',
      branchId: 'b8-anatomy',
      specRef: 'IG1253A §1',
      q: 'How does IG1253A §1 enforce ontology versioning and immutability for published RDF intent models?',
      a: 'The publication date is embedded in the model URI, and published models are IMMUTABLE — any change requires publishing a new URI',
      d: ['Models are overwritten in-place at the exact same URI every week', 'Versions are stored only in human `rdfs:comment` text', 'Old URIs are deleted immediately upon a minor update'],
      exp: 'IG1253A §1 guarantees semantic stability by embedding publication dates in URIs and forbidding in-place mutation.',
      tip: 'Published Ontology URIs = Immutable Time Capsules!',
    },
  ];

  // Expand cross-stage synthesis scenarios across all 10 telecom verticals × contexts (~800 questions)
  crossPairs.forEach((cp, idx) => {
    for (let k = 0; k < 100; k++) {
      const sc = TELECOM_SCENARIOS[k % TELECOM_SCENARIOS.length];
      const shuf = shuffleWithCorrect(cp.a, cp.d, 280000 + idx * 120 + k);
      push({
        stageId: cp.stageId,
        branchId: cp.branchId,
        specRef: cp.specRef,
        difficulty: k % 3 === 0 ? 'Master' : 'Architect',
        category: 'Cross-Spec Synthesis',
        prompt: `[${sc.name} — Mastery Drill #${k + 1}] ${cp.q}`,
        options: shuf.options,
        correctIndex: shuf.correctIndex,
        explanation: cp.exp,
        memoryTip: cp.tip,
      });
    }
  });

  return qs;
}

export function getQuestionBank(): QuizQuestion[] {
  if (!CACHED_BANK) {
    CACHED_BANK = buildQuestionBank();
  }
  return CACHED_BANK;
}

export function getBankStats() {
  const bank = getQuestionBank();
  const byStage: Record<string, number> = {};
  for (const q of bank) {
    byStage[q.stageId] = (byStage[q.stageId] || 0) + 1;
  }
  return { total: bank.length, byStage };
}

/**
 * Generates a fresh, non-repeating adaptive quiz set.
 * Prioritizes UNSEEN questions first, then MISSED questions, then full bank shuffle,
 * so even after mastering a topic, clicking "Generate Fresh Mastery Drill" always serves new questions!
 */
export function generateAdaptiveQuiz(params: {
  mode: 'stage-gate' | 'branch-drill' | 'stage-drill' | 'fresh-mastery' | 'overall-exam' | 'spaced-recall';
  stageId?: string;
  branchId?: string;
  count: number;
  answeredIds: string[];
  missedIds: string[];
  exploredStageIds: string[];
  seed?: number;
}): { questions: QuizQuestion[]; recallCount: number } {
  const bank = getQuestionBank();
  const answeredSet = new Set(params.answeredIds);
  const missedSet = new Set(params.missedIds);
  const rng = mulberry32((params.seed ?? Date.now()) % 2147483647);

  const pickFresh = (pool: QuizQuestion[], n: number, excludeIds: Set<string>): QuizQuestion[] => {
    const filtered = pool.filter((q) => !excludeIds.has(q.id));
    const unseen = filtered.filter((q) => !answeredSet.has(q.id));
    const missed = filtered.filter((q) => missedSet.has(q.id));
    const rest = filtered.filter((q) => answeredSet.has(q.id) && !missedSet.has(q.id));

    const shuffle = <T,>(arr: T[]): T[] => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    const ordered = [...shuffle(unseen), ...shuffle(missed), ...shuffle(rest)];
    // Deduplicate near-identical prompts inside a single short quiz session by category/prefix
    const chosen: QuizQuestion[] = [];
    const seenCats = new Map<string, number>();
    for (const q of ordered) {
      if (chosen.length >= n) break;
      const catKey = `${q.stageId}:${q.category}`;
      const used = seenCats.get(catKey) || 0;
      if (used < Math.max(2, Math.ceil(n / 3))) {
        chosen.push(q);
        excludeIds.add(q.id);
        seenCats.set(catKey, used + 1);
      }
    }
    if (chosen.length < n) {
      for (const q of ordered) {
        if (chosen.length >= n) break;
        if (!excludeIds.has(q.id)) {
          chosen.push(q);
          excludeIds.add(q.id);
        }
      }
    }
    return chosen;
  };

  const chosenIds = new Set<string>();

  if (params.mode === 'stage-gate' && params.stageId) {
    // Stage transition gate: ~65% current stage + ~35% interleaved SPACED RECALL from earlier stages!
    const currentIdx = parseInt(params.stageId.replace('stage-', ''), 10);
    const pastStageIds = Array.from({ length: currentIdx }, (_, i) => `stage-${i}`);
    const recallTarget = currentIdx > 0 ? Math.max(2, Math.floor(params.count * 0.35)) : 0;
    const currentTarget = params.count - recallTarget;

    const currentPool = bank.filter((q) => q.stageId === params.stageId);
    const pastPool = bank.filter((q) => pastStageIds.includes(q.stageId));

    const currentQs = pickFresh(currentPool, currentTarget, chosenIds);
    const recallQs = recallTarget > 0 ? pickFresh(pastPool, recallTarget, chosenIds) : [];

    // Interleave nicely
    const merged: QuizQuestion[] = [];
    let ci = 0;
    let ri = 0;
    while (ci < currentQs.length || ri < recallQs.length) {
      if (ci < currentQs.length) merged.push(currentQs[ci++]);
      if (ci < currentQs.length) merged.push(currentQs[ci++]);
      if (ri < recallQs.length) merged.push(recallQs[ri++]);
    }
    return { questions: merged, recallCount: recallQs.length };
  }

  if (params.mode === 'branch-drill' && params.branchId) {
    const branchPool = bank.filter((q) => q.branchId === params.branchId);
    const fallbackStage = params.stageId ? bank.filter((q) => q.stageId === params.stageId) : bank;
    const picked = pickFresh(branchPool.length >= params.count ? branchPool : [...branchPool, ...fallbackStage], params.count, chosenIds);
    return { questions: picked, recallCount: 0 };
  }

  if ((params.mode === 'stage-drill' || params.mode === 'fresh-mastery') && params.stageId) {
    const pool = bank.filter((q) => q.stageId === params.stageId);
    return { questions: pickFresh(pool, params.count, chosenIds), recallCount: 0 };
  }

  if (params.mode === 'spaced-recall') {
    const missedPool = bank.filter((q) => missedSet.has(q.id));
    const exploredPool = params.exploredStageIds.length > 0
      ? bank.filter((q) => params.exploredStageIds.includes(q.stageId))
      : bank;
    const first = pickFresh(missedPool, Math.min(missedPool.length, Math.ceil(params.count * 0.6)), chosenIds);
    const second = pickFresh(exploredPool, params.count - first.length, chosenIds);
    return { questions: [...first, ...second], recallCount: first.length + second.length };
  }

  // Overall Exam: balanced evenly across all 10 stages!
  const perStage = Math.max(1, Math.floor(params.count / 10));
  const examQs: QuizQuestion[] = [];
  for (let s = 0; s < 10; s++) {
    const sPool = bank.filter((q) => q.stageId === `stage-${s}`);
    examQs.push(...pickFresh(sPool, perStage, chosenIds));
  }
  if (examQs.length < params.count) {
    examQs.push(...pickFresh(bank, params.count - examQs.length, chosenIds));
  }
  return { questions: examQs.slice(0, params.count), recallCount: 0 };
}
