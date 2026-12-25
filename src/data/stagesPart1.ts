import { StageDefinition } from '../types';

export const STAGES_PART_1: StageDefinition[] = [
  {
    id: 'stage-0',
    index: 0,
    dayNumber: 1,
    title: 'First Principles: Why Autonomous Networks Exist',
    shortTitle: '0. Origins & Autonomy',
    tagline: 'From manual work orders and brittle scripts to self-governing human-machine collaboration',
    specs: ['IG1260', 'IG1218', 'IG1230'],
    color: 'cyan',
    mapPosition: { x: 110, y: 150 },
    firstPrinciplesHook:
      'Why did telecom networks hit an operational complexity wall? Because 5G, cloud-native functions, network slicing, and multi-vendor domains multiplied configuration states faster than human teams or static scripts could ever keep up.',
    problemBefore:
      'Traditional O&M forces specialists to translate business goals into thousands of vendor-specific CLI/API commands. Even scripted automation moves human intelligence to design time: the moment an unforeseen event hits, scripts break and escalate back to humans.',
    breakthroughIdea:
      'Deliver simplicity to users; leave complexity inside self-governing Autonomous Domains. Shift from telling machines HOW to act (imperative recipes) to declaring WHAT outcomes matter (Intent) while humans retain legal Accountability.',
    memoryAnchor: {
      palaceRoom: 'Room 1 — The Citadel Gate & Statue of the Pilot',
      palaceVisual:
        'Imagine walking through a towering glass gate labeled "ZERO-X". On the left stands a clockwork robot (Automatic), in the center a beating glass heart (Autonomic), and on the right a human pilot beside an AI co-pilot holding a glowing steering slider (Autonomous — Human holds Accountability crown, AI holds Responsibility wheel).',
      feynmanAnalogy:
        'A thermostat is Automatic (follows a fixed threshold rule). Your heartbeat is Autonomic (involuntary reflex, no thinking). A commercial airline pilot with fly-by-wire autopilot is Autonomous — adapting, learning, and collaborating while the captain remains legally Accountable.',
      mnemonicCode: '4A + ZERO-5 + H-R-P',
      mnemonicExpansion:
        '4A (Autonomy, Automatic, Autonomic, Autonomous) | ZERO-5 (Wait, Touch, Trouble, Trust, Friction) | H-R-P (Humans in AN, Responsibility delegated vs Accountability kept, Party vs PartyRole)',
    },
    diagramId: 'origin-timeline',
    branches: [
      {
        id: 'b0-4as',
        stageId: 'stage-0',
        title: 'The 4 A’s: Automatic vs Autonomic vs Autonomous',
        subtitle: 'Precise boundary between Doing, Responding, and Deciding',
        specRefs: ['IG1230 §2.1 Table 3', 'IG1251 §1.2'],
        firstPrinciples:
          'Every word starting with "auto-" is frequently confused in industry. TM Forum draws a razor-sharp first-principles line based on WHERE decisions happen and whether LEARNING occurs in the decision cycle.',
        whyItExists:
          'Without distinguishing scripted automation from true autonomy, operators buy rigid workflow scripts expecting self-healing adaptability.',
        originHistory: [
          { year: '2003', actor: 'Kephart & Chess (IBM)', event: 'Coined "Autonomic Computing" inspired by the human autonomic nervous system.' },
          { year: '2019', actor: 'TM Forum (7 founding CSPs/vendors)', event: 'Published AN Whitepaper v1.0 launching the Autonomous Networks vision.' },
          { year: '2022', actor: 'TM Forum IG1230 v1.1.1', event: 'Codified Table 3 ("The 4 A\'s") separating Automatic (doing), Autonomic (responding), and Autonomous (deciding + learning).' },
        ],
        keyTakeaways: [
          'Autonomy: Capability to make decisions free from human control.',
          'Automatic ("doing"): Operates independently within strict parameters via predefined heuristics — no learning.',
          'Autonomic ("responding"): Involuntary/unconscious response to internal stimuli, without cognition or explicit policy.',
          'Autonomous ("deciding"): Adapts, learns from past decisions by measuring effectiveness over time, and governs its own affairs.',
        ],
        feynmanAnalogy:
          'Automatic = a washing machine timer. Autonomic = pulling your hand from a hot stove. Autonomous = a master chef tasting a soup and adjusting spices based on past dinners.',
        mnemonicHook: 'D-R-D: Automatic = Doing, Autonomic = Responding, Autonomous = Deciding.',
        comparisonTable: {
          headers: ['Term', 'Core Verb', 'Cognition / Learning', 'Telecom Example'],
          rows: [
            { label: 'Automatic', values: ['Doing', 'Predefined heuristics; zero learning', 'Cron script backing up router configs'] },
            { label: 'Autonomic', values: ['Responding', 'Involuntary reflex; no conscious policy', 'Hardware optical protection switch (<50ms)'] },
            { label: 'Autonomous', values: ['Deciding', 'Adapts & learns from prior decision outcomes', 'AI slice manager balancing SLA vs energy in unseen traffic'] },
          ],
        },
      },
      {
        id: 'b0-hmi',
        stageId: 'stage-0',
        title: '5 Principles of Human–Machine Interaction',
        subtitle: 'Continuum slider, Agents, Responsibility vs Accountability, PartyRole',
        specRefs: ['IG1230 §2.2', 'IG1253 §9'],
        firstPrinciples:
          'Autonomy is NOT "humans vs. machines". Because Level 5 is distant and telecom is heavily regulated, AN is designed from day one as a dynamic Human–Machine Collaboration model.',
        whyItExists:
          'Prevents the "all-or-nothing automation trap" and resolves legal liability when AI makes live network changes.',
        originHistory: [
          { year: '2014', actor: 'Brookshire', event: 'Introduced "Sliding / Adjustable Autonomy" dynamically merging human and machine control.' },
          { year: '2020', actor: 'LF-AI Trusted AI & TM Forum SID', event: 'Formalized Accountability governance and Party/PartyRole abstraction for Machine agents.' },
          { year: '2022', actor: 'IG1230 §2.2 & IG1253 §9', event: 'Mandated that humans delegate Responsibility to machines, NEVER legal Accountability.' },
        ],
        keyTakeaways: [
          '1. Autonomy is a Continuum: "Slider of Autonomy" (L0–L5) is tuned per component/domain.',
          '2. Humans are part of AN: Remain in the loop to supervise, train AI, tune algorithms, and resolve edge cases.',
          '3. Humans & Machines are Agents: Both have sensors (eyes/ears vs virtual/physical probes) and actuators (hands vs APIs).',
          '4. Responsibility vs. Accountability: Humans delegate operational Responsibility, NEVER legal Accountability (Principal-Agent Problem; machines cannot be legally liable).',
          '5. Machine is a Party, Decision Maker is a PartyRole: Using TM Forum SID, the role stays identical whether filled by a Human Party or Machine Party.',
        ],
        feynmanAnalogy:
          'An airline captain delegates flying straight-and-level (Responsibility) to the autopilot, but if the plane violates airspace, the captain — not the software — faces the aviation board (Accountability).',
        mnemonicHook: 'C-H-A-R-P: Continuum, Humans inside, Agents (both), Responsibility ≠ Accountability, Party/PartyRole.',
      },
      {
        id: 'b0-zero-self',
        stageId: 'stage-0',
        title: 'Business Vision: Zero-X & Self-X',
        subtitle: 'What customers feel (Zero-X) vs what operations do (Self-X)',
        specRefs: ['IG1218 §2.1, §3.2.1, §4.3.5', 'IG1230 §1.3'],
        firstPrinciples:
          'Every technical architecture must serve a business North Star. IG1218 splits the AN vision into two mirrors: Outside-In Customer Experience (Zero-X) and Inside-Out Operational Capability (Self-X).',
        whyItExists:
          'Connects boardroom goals (Increased Revenue & Increased Efficiency) directly to engineering capabilities.',
        originHistory: [
          { year: '2019', actor: 'TM Forum AN Whitepaper v1.0', event: 'Coined Zero-wait, Zero-touch, Zero-trouble and Self-configuring/healing/optimizing.' },
          { year: '2024', actor: 'IG1218 v3.0.0', event: 'Expanded to 5 Zero-X metrics (adding Zero-trust & Zero-friction) and 3×3 Self-X matrix (9 sub-capabilities).' },
        ],
        keyTakeaways: [
          '5 Zero-X Experience Metrics (IG1218 Table 5): Zero Wait (launch/delivery/care), Zero Touch (ops/dev/maint), Zero Trouble (infra/business/service), Zero Trust (protection anywhere), Zero Friction (onboarding/partner integration).',
          '3×3 Self-X Operating Capabilities (IG1218 Table 9): Self-Serving (self-planning, self-ordering, self-marketing), Self-Fulfilling (self-organizing, self-orchestration, self-configuration), Self-Assuring (self-monitoring/reporting, self-healing, self-optimizing).',
          '3 Business SLA Characteristics: Experience (real-time, on-demand, personalized), Availability (always on), Security (risk free).',
        ],
        feynmanAnalogy:
          'Using Uber feels like Zero-X (tap once, zero wait, zero friction). Behind the scenes, dispatch matching, rerouting around traffic, and surge pricing are Self-X.',
        mnemonicHook: 'Zero-X = W-T-T-T-F (Wait, Touch, Trouble, Trust, Friction). Self-X = S-F-A (Serving, Fulfilling, Assuring — 3 each!).',
        comparisonTable: {
          headers: ['Self-X Pillar', 'Sub-Capability 1', 'Sub-Capability 2', 'Sub-Capability 3'],
          rows: [
            { label: 'Self-Serving', values: ['Self-planning / capability delivery', 'Self-ordering (1-click)', 'Self-marketing'] },
            { label: 'Self-Fulfilling', values: ['Self-organizing', 'Self-orchestration', 'Self-configuration'] },
            { label: 'Self-Assuring', values: ['Self-monitoring / reporting', 'Self-healing', 'Self-optimizing'] },
          ],
        },
      },
      {
        id: 'b0-roadmap',
        stageId: 'stage-0',
        title: 'AN Project Organization, 7 Workstreams & L4 Roadmap',
        subtitle: '67 Manifesto signatories, 2024–2030 trajectory, and the AN Blueprint',
        specRefs: ['IG1260 §2–5'],
        firstPrinciples:
          'Transforming global telecom requires synchronized standards across operators, vendors, and SDOs. IG1260 v5.0.0 is the master compass of the entire TM Forum AN ecosystem.',
        whyItExists:
          'Maps how Business Architecture, Technical Architecture, AI/GenAI, Level Evaluation, Self-Healing, Computing Networks, and Multi-SDO alignment fit together.',
        originHistory: [
          { year: 'May 2019', actor: '7 Founding Companies', event: 'Whitepaper v1.0 (BT, China Mobile, Ericsson, Huawei, Orange, Telstra, etc.).' },
          { year: '2021–2023', actor: 'TM Forum & MSDO Group', event: 'Published IG1260 v1–v4, IG1230, IG1251, IG1252, IG1253, TR290–292, TMF921.' },
          { year: 'Oct 2024', actor: 'IG1401 (v6.0 Blueprint)', event: 'Defined L4 Industry Blueprint & 20 High-Value Scenarios (IG1339).' },
          { year: '2025–2027', actor: 'L4 Phase 1', event: 'Autonomous closed-loop within a domain powered by AI agents & ANLE guidebooks (GB1059).' },
          { year: '2028–2030', actor: 'L4 Phase 2', event: 'End-to-end closed loops for complex cross-domain scenarios via Multi-Agent Collaboration.' },
        ],
        keyTakeaways: [
          '67 global CSPs & ecosystem partners signed the AN Manifesto.',
          '7 Workstreams: (1) Business Architecture (BA), (2) Technical Architecture (TA), (3) AI for AN (AI4AN, formerly GenAI for AN), (4) AN Level Evaluation / CSP Pilot Studies (ANLET GB1059), (5) Self-Healing Domains (SHD — IG1373), (6) Autonomous Computing Network (ACN — IG1389), (7) Multi-SDO Collaboration (MSDO — ETSI, 3GPP, GSMA, BBF, IETF, Kubernetes).',
          'AN Framework (IG1218F) rests on 4 Key Elements: KEIs (IG1256), AN Levels (IG1252), Target Architecture (IG1230), and AN Map/Navigator (IG1339).',
        ],
        feynmanAnalogy:
          'Think of IG1260 as the Subway Map of TM Forum AN: 7 color-coded workstream lines converging at Level 4 Station (Phase 1 Single-Domain Agents 2025–27, Phase 2 Multi-Agent E2E 2028–30).',
        mnemonicHook: '7 Workstreams = B-T-A-L-S-C-M (Business, Tech, AI, Levels, Self-Healing, Computing, Multi-SDO).',
      },
      {
        id: 'b0-biz-models',
        stageId: 'stage-0',
        title: '5 AN Roles, 3 Business Models & 5 Common AN Services',
        subtitle: 'Ecosystem XaaS, KaaS, CSC/CSP/NOP/NSP, and User Stories',
        specRefs: ['IG1218 §1, §2.2, §3'],
        firstPrinciples:
          'IG1218 uses a User-Centric, Top-Down, Business-Driven, Rapid-Iterative methodology: start from real vertical user stories, generalize into 5 AN services, decompose into AN cases, and distill metrics & framework.',
        whyItExists:
          'Prevents technology-for-technology’s-sake by tying every network capability to concrete vertical growth (Smart City, Manufacturing, Autonomous Vehicles, Media, Public Safety) or internal O&M efficiency.',
        originHistory: [
          { year: '2019–2020', actor: 'IG1218 v1.0', event: 'Established User-story -> AN Service -> AN Case -> Capability methodology.' },
          { year: '2024', actor: 'IG1218 v3.0.0', event: 'Refined Knowledge-as-a-Service (KaaS) and collaborative digital partner ecosystem models.' },
        ],
        keyTakeaways: [
          '3 New Models: (1) Digital partner collaboration & ecosystem ("Everything as a Service"), (2) Collaborative production model (best-of-breed win-win), (3) Knowledge-as-a-Service (KaaS — delivering the right knowledge to the right person in the right context at the right time).',
          '5 AN Roles: CSC (Customer), CSP (Service Provider), NOP (Network Operator providing CFS & RFS), NSP (Domain Network Solution Provider), OSS/BSS Solution Provider.',
          '5 Common AN Services (2×2 Growth/Efficiency × Automation/Autonomous): (1) Network Services Automation, (2) Autonomous ICT Services, (3) Autonomous Digital Enabling Services, (4) Network/Pipeline Ops Automation, (5) Flexible Agile Autonomous Ops.',
          '7 Focused User Story Domains: Smart City, Smart Manufacturing, Autonomous Vehicles, Media/Entertainment, Public Safety, Efficiency 1 (Automated O&M), Efficiency 2 (Innovative Services).',
        ],
        feynmanAnalogy:
          'Instead of one telco building everything alone like a vertical farm, AN turns telecom into an App Store ecosystem where CSP, NOP, NSP, and KaaS knowledge providers assemble on-demand slices.',
        mnemonicHook: '5 Roles = C-C-N-N-O (CSC, CSP, NOP, NSP, OSS/BSS).',
      },
    ],
  },

  {
    id: 'stage-1',
    index: 1,
    dayNumber: 1,
    title: 'Overarching Architecture: 3 Layers, 4 Loops & 7 Principles',
    shortTitle: '1. 3-Layer Architecture',
    tagline: 'Decoupling Business, Service, and Resource operations with Lego-block principles & legacy adapters',
    specs: ['IG1218', 'IG1230', 'IG1251'],
    color: 'sky',
    mapPosition: { x: 270, y: 110 },
    firstPrinciplesHook:
      'How do you stop a change in a radio antenna vendor from breaking your billing portal or enterprise SLA portal? By slicing the entire telecom stack into 3 strictly decoupled Operational Layers connected ONLY by declarative Intent.',
    problemBefore:
      'Tightly coupled monolithic OSS/BSS integrations take 18+ months for 5G features because upper layers must understand every vendor’s fine-grained VRF, port, and parameter model.',
    breakthroughIdea:
      'Stack 3 Decoupled Operational Layers (Business, Service, Resource) wrapped in 4 Nested Closed Loops (User, Business, Service, Resource), governed by 7 Core Architectural Principles and bridged to legacy non-AN gear via Integration Adapters.',
    memoryAnchor: {
      palaceRoom: 'Room 2 — The Three-Story Glass Tower & Adapter Bridge',
      palaceVisual:
        'Picture a 3-story skyscraper: Penthouse = Business Ops (Storefronts & SLAs), Middle Floor = Service Ops (Cross-domain Orchestrator), Ground Floor = Resource Ops (Lego Autonomous Domains). Four glowing conveyor loops wrap the floors, while a mechanical drawbridge with a Slider Gauge connects an old stone castle (Legacy Non-AN Systems).',
      feynmanAnalogy:
        'Like a hotel: The Reception Desk (Business Ops) takes your wish ("quiet room with ocean view"). The Floor Manager (Service Ops) coordinates housekeeping and maintenance across rooms. Each Specialist Team (Resource Ops AD) knows its own tools without bothering reception.',
      mnemonicCode: '3L-4C + 7P (D-I-C-E-S-C-H)',
      mnemonicExpansion:
        '3 Layers (Business, Service, Resource) + 4 Closed Loops (User, Business, Service, Resource) | 7 IG1251 Principles: Decoupled, Intent-driven, Closed-loop, Endogenous AI, Single-domain, Cross-domain, Heterogeneous levels',
    },
    diagramId: 'three-layer-arch',
    branches: [
      {
        id: 'b1-3layers',
        stageId: 'stage-1',
        title: '3 Decoupled Operational Layers & 4 Closed Loops',
        subtitle: 'Business, Service, Resource layers + User/Business/Service/Resource loops',
        specRefs: ['IG1218 §4.1 Fig 5', 'IG1230 §3.3.1', 'IG1251 §3.1 ARC-001/002'],
        firstPrinciples:
          'Each operational layer hides its internal implementation behind a black-box boundary ("different independent outputs based on independent inputs" per ETSI GANA) and runs its own closed loop.',
        whyItExists:
          'Allows Business agility (fast product launches), Service agility (cross-domain orchestration), and Resource agility (vendor swap-out) to evolve at completely different speeds.',
        originHistory: [
          { year: '2016', actor: 'ETSI GANA', event: 'Defined independent operating regions for autonomic control loops.' },
          { year: '2020–2024', actor: 'IG1218 & IG1251', event: 'Standardized ARC-001 (3 layers) and ARC-002 (4 closed loops: Business, Service, Resource, and End-to-End/User).' },
        ],
        keyTakeaways: [
          'Business Operations Layer: Customer, partner, ecosystem enabling, storefronts, contracts, Business Intent.',
          'Service Operations Layer: E2E planning, design, rollout, provisioning, assurance, optimization across multiple ADs, Service Intent.',
          'Resource Operations Layer: Single-domain network resource/capability automation inside Autonomous Domains, Resource Intent.',
          '4 Closed Loops: User (E2E main thread across all 3 layers), Business (Business ↔ Service), Service (Service ↔ Resource), Resource (inside each AD).',
          'Operational Flexibility: Requestors express tolerance boundaries instead of brittle exact-or-reject specs.',
        ],
        feynmanAnalogy:
          'Just like OSI network layers let you change Wi-Fi to Ethernet without rewriting your web browser, the 3 AN layers let you swap 5G RAN vendors without rewriting your BSS ordering portal.',
        mnemonicHook: 'B-S-R Layers + U-B-S-R Loops (ARC-001 & ARC-002).',
      },
      {
        id: 'b1-7principles',
        stageId: 'stage-1',
        title: 'The 7 Core Architectural Principles (IG1251)',
        subtitle: 'The constitutional laws of the AN Reference Architecture',
        specRefs: ['IG1251 §2.2', 'IG1230 §2.3'],
        firstPrinciples:
          'If you memorize these 7 principles from IG1251 §2.2, you can derive almost every architectural decision across all 10 specifications from scratch.',
        whyItExists:
          'Provides a vendor-, service-, and technology-agnostic constitution so multi-vendor telecom ecosystems interoperate cleanly.',
        originHistory: [
          { year: 'Jul 2022', actor: 'TM Forum IG1251 v1.0.1', event: 'Distilled 7 Core Architectural Principles guiding all AN Reference Architecture realizations.' },
        ],
        keyTakeaways: [
          'P01 — Decoupled Operational Layers supporting Operational Flexibility (Business, Service, Resource).',
          'P02 — Intent-driven, Open Interfaces (standardized APIs hiding internal details).',
          'P03 — Closed Loop Automation (continuous AADE adaptation without external intervention).',
          'P04 — Endogenous Intelligence (local knowledge "from within" in both ADs and NEs — edge/site inference).',
          'P05 — Single Domain Autonomy (Lego-block atomic self-governing ADs).',
          'P06 — Cross Domain Collaboration (E2E orchestration, neighbor peer federation, and domain aggregation).',
          'P07 — Interactions between ADs of Different Autonomy Levels (supports smooth L0→L5 evolution and dynamic competence changes).',
        ],
        feynmanAnalogy:
          'Think of rolling DICE in a game of Space Chess: D-I-C-E-S-C-H — Decoupled, Intent, Closed-loop, Endogenous AI, Single-domain, Cross-domain, Heterogeneous levels.',
        mnemonicHook: 'D-I-C-E-S-C-H (Roll the DICE, Play Single/Cross Heterogeneous!).',
      },
      {
        id: 'b1-reqs',
        stageId: 'stage-1',
        title: 'ARC, ANC & DOM Requirements + 4 Business Service Categories',
        subtitle: '20 formal requirements (Tables 4–6) and how ADs expose services',
        specRefs: ['IG1251 §3 Tables 4–6', 'IG1230 §3.3.2 Fig 3-4'],
        firstPrinciples:
          'IG1251 codifies concrete requirement IDs across three scopes: General Architecture (ARC-001..005), AN Consumer (ANC-001..007), and Autonomous Domain (DOM-001..008).',
        whyItExists:
          'Turns high-level vision into testable architectural checklists — including sustainability ("No waste" ARC-005) and Isolation Mode (DOM-003).',
        originHistory: [
          { year: '2022', actor: 'IG1251 §3 & IG1230 §3.3.2', event: 'Defined ARC/ANC/DOM requirement tables and 4 Business Service categories aligned with GB986-CP & TOGAF.' },
        ],
        keyTakeaways: [
          'ARC-001..005: 3 layers, 4 closed loops, hierarchical ADs, AI at every layer, ARC-005 = No waste (sustainability/recycling).',
          'ANC-001..007: Customer APIs, Self-Service, On-demand scale, Customized vertical services, Ecosystem offerings, Consumability, External regulation.',
          'DOM-001..008: Independent self-operating, Intent API + verification/reporting, DOM-003 Isolation Mode (survive peer failure), Designed for uncertainty, Clear supported AN levels, Local KB deployed locally, Atomic or Composite, Federatable.',
          '4 Business Service Categories (IG1230 Fig 3-4): (1) Management Business Service (tenants), (2) AN Supervision & Control Business Services (SP planners/supervisors), (3) Network Transport (Control Plane), (4) Network Transport (User/Data Plane).',
        ],
        feynmanAnalogy:
          'DOM-003 ("Isolation Mode") is like watertight bulkheads on a ship: if one domain floods or crashes, neighboring Autonomous Domains seal the hatch and stay operational.',
        mnemonicHook: '5 ARC + 7 ANC + 8 DOM = 20 Architectural Commandments.',
      },
      {
        id: 'b1-adapters',
        stageId: 'stage-1',
        title: 'AN-to-Non-AN Integration Adapters & Slider of Automation',
        subtitle: 'Coexisting cleanly with brownfield legacy OSS/EMS/NMS systems',
        specRefs: ['IG1230 §3.5–3.6 Fig 3-7'],
        firstPrinciples:
          'No telecom operator can rip-and-replace a live network overnight. Brownfield legacy systems speak imperative APIs, not Intent — so IG1230 defines the Adapter-to-Intent Integration Pattern.',
        whyItExists:
          'Enables incremental evolution from L0/L1 legacy gear to L4 autonomy without breaking live production operations.',
        originHistory: [
          { year: '2019', actor: 'ETSI ENI 005', event: 'Introduced the "assisted system" adaptation approach for legacy equipment.' },
          { year: '2022', actor: 'IG1230 §3.6', event: 'Defined 1:1 Integration Adapters per non-AN API + Slider of Automation isolation controls.' },
        ],
        keyTakeaways: [
          'AN-to-AN integration: Direct Intent-to-Intent interaction.',
          'AN-to-Non-AN integration: Legacy systems talk to 1:1 Integration Adapters inside the AN system, which translate requests to/from the Intent Handler.',
          '4 Adapter Mapping Duties: (1) Maintain request state synced with intent state, (2) Map requests to pre-created intents, (3) Dynamically generate intents from requests, (4) Synthesize legacy responses from intent state.',
          'Outbound Rule: Outbound AN-to-non-AN calls pass through the Intent Handler (not overloaded onto inbound adapters).',
          'Slider of Automation: Allows safe isolation during outages/upgrades and autonomous disconnection of degraded legacy links.',
        ],
        feynmanAnalogy:
          'An Integration Adapter is a diplomatic translator at the UN: the legacy system speaks Morse code (imperative calls), the Adapter translates it into Intent for the AN council, and translates the council’s Intent Report back into Morse code.',
        mnemonicHook: '1:1 Inbound Adapter + Outbound via Intent Handler + Isolation Slider.',
      },
      {
        id: 'b1-metamodel-ops',
        stageId: 'stage-1',
        title: 'SID Metamodel & Dual Operational Lifecycles',
        subtitle: 'Managed Entities, Domain Ownership, eTOM SIP+Ops vs Design-Test-Runtime',
        specRefs: ['IG1230 §3.7 Fig 3-8/3-9', 'IG1218 §5.1–5.2 Fig 10–11'],
        firstPrinciples:
          'IG1230 extends TM Forum SID into a formal metamodel linking Products/Services/Resources, Intents, Control Loops, Domains, and Platforms — while IG1218 defines two operational lifecycles: one for existing services (eTOM) and one for innovative autonomous services (with Chaos Monkeys!).',
        whyItExists:
          'Guarantees machine-readable design/deployment ("Agile by Design" via config, not coding) and clear single-domain ownership of every control loop.',
        originHistory: [
          { year: '2022', actor: 'IG1230 §3.7', event: 'Mapped SID Managed Entities (`Product`, `Service`, `Resource`) to `Cognitive Concept (Intent)`, `Pattern (Control loop)`, `Domain`, and `Platform`.' },
          { year: '2024', actor: 'IG1218 §5.2', event: 'Introduced the 8-step Design–Test–Runtime lifecycle incorporating WHAT-IF modeling and Chaos Monkeys.' },
        ],
        keyTakeaways: [
          'Metamodel Ownership Rule (IG1230 Fig 3-9): Even in multi-domain control loops, ONE SINGLE Domain is always responsible for running a control loop (though execution may be delegated).',
          'Existing Service Automation (IG1218 §5.1, eTOM SIP + Operations): Self-Planning (6 caps), Self-Capability Delivery (5 caps), Self-Fulfillment (5 caps), Self-Assurance (7 caps).',
          'Innovative Autonomous Services (IG1218 §5.2, Design–Test–Runtime, 8 steps): Design (map domains + WHAT-IF scenarios) → Test (program escalations + Chaos Monkeys + establish SLA) → Runtime (allocate on demand + real-time SLA prevention + optimize).',
        ],
        feynmanAnalogy:
          'Existing service automation automates an existing assembly line (eTOM). Innovative autonomous services act like Netflix engineering: map WHAT-IF scenarios, unleash Chaos Monkeys in testing, then self-optimize at runtime.',
        mnemonicHook: 'Single Domain owns every Loop | Existing = eTOM (6-5-5-7) | Innovative = D-T-R (WHAT-IF + Chaos Monkeys).',
      },
    ],
  },

  {
    id: 'stage-2',
    index: 2,
    dayNumber: 1,
    title: 'Autonomous Domains, Functional Blocks & Reference Points',
    shortTitle: '2. Domains & Ref Points',
    tagline: 'Inside the Lego block: IM, DI, CLM, K&I, 9 Reference Points (I/F/K), ETSI ZSM & 30-Step Call Flows',
    specs: ['IG1251', 'IG1230'],
    color: 'indigo',
    mapPosition: { x: 440, y: 150 },
    firstPrinciplesHook:
      'If an Autonomous Domain is the "atom" of an Autonomous Network, what is inside the atom, how do atoms bond vertically and horizontally, and what exact messages fly across the wires?',
    problemBefore:
      'Without standardized internal building blocks and named reference points, every vendor draws incompatible architecture boxes and builds bespoke point-to-point integrations.',
    breakthroughIdea:
      'Every Autonomous Domain contains 3 core engines — Intent Management (IM), Domain Intelligence (DI), and Domain Control Loop Management (CLM) — wired through 9 universal Reference Points (I1–I3 vertical, F1–F3 horizontal federation, K1–K3 AI/Knowledge linkages).',
    memoryAnchor: {
      palaceRoom: 'Room 3 — The Lego Foundry & 9 Neon Bridges',
      palaceVisual:
        'See a glowing Lego cube split into 3 chambers: Front Door (IM — Intent Manager), Brain Vault (DI — KG/KO/KB), and Engine Room (CLM — AADE pistons), sitting atop a Network Element with a Site Intelligence chip. Exactly 9 neon bridges connect the foundry: 3 vertical Ivory escalators (I1–I3), 3 horizontal Fuchsia walkways (F1–F3), and 3 side Cobalt data tubes (K1–K3) leading to the Cloud K&I Library.',
      feynmanAnalogy:
        'An Autonomous Domain is like an autonomous restaurant franchise: Front Counter (IM) takes orders, Recipe & Quality Brain (DI) improves dishes locally, Kitchen Line (CLM) cooks & checks taste, and Corporate HQ (K&I) trains new recipes via K-tubes while sister franchises coordinate via F-bridges.',
      mnemonicCode: 'IM-DI-CLM + IFK (1-2-3)',
      mnemonicExpansion:
        'Inside AD: IM (Intent Mgmt), DI (KG, KO, KB), CLM (Aw, An, D, E) | 9 Ref Points: I1-3 (Vertical Intent, TMF921), F1-3 (Horizontal Federation, TMF921), K1-3 (AI Cloud Link, TMF919)',
    },
    diagramId: 'domain-ref-points',
    branches: [
      {
        id: 'b2-ad-blocks',
        stageId: 'stage-2',
        title: 'Inside the Autonomous Domain: IM, DI, CLM & NE/SI',
        subtitle: 'Exact functional blocks and sub-blocks from IG1251 Tables 7–9',
        specRefs: ['IG1251 §4.4 Tables 7–9', 'IG1230 §5.2'],
        firstPrinciples:
          'Every Autonomous Domain is an administrative governance boundary containing everything needed to sense, think, decide, act, and report within its scope.',
        whyItExists:
          'Creates clean separation between external Intent handling (IM), local AI/knowledge management (DI), real-time operational closed-loop control (CLM), and cloud-scale training (K&I).',
        originHistory: [
          { year: '2022', actor: 'IG1251 §4.4', event: 'Standardized Table 7 (AD Functional Blocks), Table 8 (NE + Site Intelligence), and Table 9 (K&I Platform).' },
        ],
        keyTakeaways: [
          'Intent Management (IM): System Class (registration, discovery, capability release) + Intention Interaction Class (receive, negotiate, report) + Intent Instance & Lifecycle Mgmt.',
          'Domain Intelligence (DI): KG (Knowledge Governance — local inference & continuous training), KO (Knowledge Optimization — lightweight on-site model dev & retraining), KB (Knowledge Base — local facts & AI asset management).',
          'Domain Control Loop Management (CLM): Aw (Awareness — data correlation, impact, risk prediction), An (Analysis — trend prediction & suggestions), D (Decision — evaluate & choose ops), E (Execution — act & report feedback).',
          'Network Element (NE) + Site Intelligence (SI): Managed device + embedded AI inference unit at the edge.',
          'Cross-layer Knowledge & Intelligence (K&I) Platform: AC (Application Catalog / app market), MT (Model Training — IDE, federated learning, KG), KB (Explicit + tacit reasoning), DS (Data Services — security, digital insight, simulation).',
        ],
        feynmanAnalogy:
          'IM is the Ears & Mouth (talks Intent), DI is the Hippocampus (local memory & learning), CLM is the Motor Cortex (AADE loop), SI is the Spinal Reflex chip, and K&I is the University that trains the brains.',
        mnemonicHook: 'DI = G-O-B (Governance, Optimization, Base) | K&I = A-M-K-D (App Catalog, Model Training, KB, Data Services).',
      },
      {
        id: 'b2-composite-fed',
        stageId: 'stage-2',
        title: 'Atomic, Composite & Federated Autonomous Domains',
        subtitle: 'Vertical nesting vs horizontal peer-to-peer collaboration',
        specRefs: ['IG1251 §4.3 Fig 4-2..4-5', 'IG1230 §5.2–5.3'],
        firstPrinciples:
          'Complex nationwide networks cannot be one giant domain. IG1251 solves scale through two mathematical composition patterns: Nesting (Composite) and Peering (Federated).',
        whyItExists:
          'Lets operators compose small single-technology domains (RAN, Core, Optical) into end-to-end network slices without losing domain independence.',
        originHistory: [
          { year: '2022', actor: 'IG1251 §4.3.3–4.3.4', event: 'Illustrated AD1–AD7 composition hierarchy and horizontal F1/F2/F3 peer federation.' },
        ],
        keyTakeaways: [
          'Atomic AD: Independent functional block (e.g., AD1 Access, AD2 Core).',
          'Composite AD: Couples dependent ADs — single-layer (AD5 = AD1+AD2 at Resource layer), multi-layer (AD6 = Service AD3 + Business AD4), or full-network (AD7 spanning all 3 layers). Outer domain governance applies to inner domains, which may add tighter constraints.',
          'Federated ADs: Peer-to-peer collaboration across independent self-governing domains to achieve a shared goal using the exact same TMF921 Intent API.',
          'Platform vs Domain (IG1230 §5.2.2): A Platform exposes "the what" via Open APIs; a Domain is the administrative governance boundary that can encompass one or more platforms.',
        ],
        feynmanAnalogy:
          'Composite AD = Russian Matryoshka dolls (departments inside a division inside a company). Federated AD = Two independent airlines codesharing a connecting flight via a standard booking interface.',
        mnemonicHook: 'Atomic = 1 Lego | Composite = Nested Dolls (AD5/6/7) | Federated = Peer Handshake.',
      },
      {
        id: 'b2-ref-points',
        stageId: 'stage-2',
        title: 'The 9 Reference Points (I1–I3, F1–F3, K1–K3) & Open APIs',
        subtitle: 'TMF921 Intent API, TMF919 AI Closed Loop API, and TMF640/664/635/628',
        specRefs: ['IG1251 §4.5 Tables 10–11', 'IG1230 §5.2 Fig 5.6'],
        firstPrinciples:
          'There is a stunning symmetry in IG1251: 3 Operational Layers × 3 Interaction Directions = exactly 9 Reference Points!',
        whyItExists:
          'Standardizes every boundary in the telecom stack using just two primary API suites: TMF921 (for Intent I & F) and TMF919 (for AI/Data K).',
        originHistory: [
          { year: 'Jul 2022', actor: 'IG1251 Tables 10–11', event: 'Formalized I1–I3, F1–F3, K1–K3 and mapped them to TMF921 and TMF919.' },
          { year: 'Mar 2023', actor: 'TM Forum Open API Program', event: 'Published TMF921 Intent Management API v4 and v5 (GA).' },
        ],
        keyTakeaways: [
          'Vertical Intent Interfaces (TMF921): I1 (AN Consumer ↔ Business Ops), I2 (Business Ops ↔ Service Ops), I3 (Service Ops ↔ Resource Ops).',
          'Horizontal Federation Interfaces (TMF921): F1 (between Business ADs), F2 (between Service ADs), F3 (between Resource ADs).',
          'Local-Cloud AI Linkages (TMF919): K1 (Business ↔ K&I), K2 (Service ↔ K&I), K3 (Resource ↔ K&I) carrying training data, federated learning updates, and AI inference models.',
          'Self-Healing Domain Open API Example (IG1230 §5.2): TMF640 (Service Config & Activation) / TMF664 (Resource Function Activation) start service; TMF635 (Usage/Output) & TMF628 (Performance Management) monitor status.',
        ],
        feynmanAnalogy:
          'Picture a 3-floor building: "I" = Elevators going up/down (1, 2, 3), "F" = Skybridges across floors (1, 2, 3), "K" = Knowledge pipes to the AI power plant (1, 2, 3).',
        mnemonicHook: 'I = In/Vertical (TMF921) | F = Flat/Federation (TMF921) | K = Knowledge/AI (TMF919).',
        comparisonTable: {
          headers: ['Layer', 'Vertical (Intent)', 'Horizontal (Federation)', 'K&I Cloud Link (AI)'],
          rows: [
            { label: 'Business Ops', values: ['I1 (Consumer ↔ Biz) [TMF921]', 'F1 (Biz AD ↔ Biz AD) [TMF921]', 'K1 (Biz ↔ K&I) [TMF919]'] },
            { label: 'Service Ops', values: ['I2 (Biz ↔ Service) [TMF921]', 'F2 (Svc AD ↔ Svc AD) [TMF921]', 'K2 (Svc ↔ K&I) [TMF919]'] },
            { label: 'Resource Ops', values: ['I3 (Service ↔ Resource) [TMF921]', 'F3 (Res AD ↔ Res AD) [TMF921]', 'K3 (Res ↔ K&I) [TMF919]'] },
          ],
        },
      },
      {
        id: 'b2-zsm',
        stageId: 'stage-2',
        title: 'ETSI ZSM Realization & Multi-SDO Harmonization',
        subtitle: 'How TM Forum AN RA maps cleanly onto ETSI ZSM002',
        specRefs: ['IG1251 §5.1 Fig 5-1', 'IG1230 §3.8 Fig 3-10'],
        firstPrinciples:
          'TM Forum AN RA is an abstract architecture designed to harmonize — not compete — with ETSI ZSM (Zero-touch network and Service Management), 3GPP, and ITU-T.',
        whyItExists:
          'Operators deploy standards from multiple SDOs simultaneously; knowing exact layer equivalences prevents duplicate orchestration layers.',
        originHistory: [
          { year: '2019–2021', actor: 'ETSI ZSM002', event: 'Defined Zero-touch E2E Service Management Domain & Management Domains.' },
          { year: '2022', actor: 'IG1251 §5.1 & IG1230 §3.8', event: 'Mapped ZSM E2E Service Management Domain to AN Service Ops and ZSM Management Domains to AN Resource Ops.' },
        ],
        keyTakeaways: [
          'ZSM sits BELOW AN Business Operations (Business Ops acts as the ZSM Framework Consumer).',
          'ZSM E2E Service Management Domain ↔ AN Service Operations Layer.',
          'ZSM Management Domains ↔ AN Resource Operations Layer (Autonomous Domains).',
          'ZSM Cross-domain Integration Fabric & Cross-domain Data Services coordinate across Management Domains.',
          'ZSM Domain Managed Infrastructure Resources (Physical, Virtual, XaaS) ↔ AN ICT Infrastructure / Network Elements.',
        ],
        feynmanAnalogy:
          'TM Forum AN RA is the full 3-story house (Business + Service + Resource). ETSI ZSM is a detailed architectural blueprint specifically for the middle and ground floors (Service + Resource).',
        mnemonicHook: 'ZSM = Bottom 2 Floors (E2E Service MD = Service Ops; MDs = Resource Ops).',
      },
      {
        id: 'b2-callflows',
        stageId: 'stage-2',
        title: '30-Step E2E Intent Call Flow & Cross-AD Slice Call Flow',
        subtitle: 'Tracing an Intent from Customer down to NE + Site Intelligence and back as Reports',
        specRefs: ['IG1251 §6.1–6.2 Fig 6-1..6-3'],
        firstPrinciples:
          'Intent flows DOWN the stack (I1 → I2 → I3) transforming from Business → Service → Resource Intent, triggers AADE + NE/Site Intelligence at the bottom, and Intent Reports bubble UP (I3 → I2 → I1) to close every loop.',
        whyItExists:
          'Visualizes the exact runtime choreography between IM, Intelligence (KB), CLM (Analysis → Decision → Execution → Awareness), and NE/SI.',
        originHistory: [
          { year: 'Jul 2022', actor: 'IG1251 §6', event: 'Specified both the 30-step single-chain E2E UML sequence (Fig 6-3) and the 22-step 4-AD Cross-Domain Slice sequence (Fig 6-2).' },
        ],
        keyTakeaways: [
          'Recursive Pattern at EVERY Layer: Receive Intent → Query Shared Knowledge → Directive ("Handle Intent") to CLM → CLM runs Analysis → Decision → Execution → Awareness → Report CLM outcome to IM → Cascade child Intent southbound (or IntentReport northbound).',
          'Resource Layer Bottom Turnaround (Steps 23–27): CLM executes action on NE → Optional Site Intelligence (SI) runs at NE → Data collected back to CLM Awareness → Resource IM emits IntentReport(I3).',
          '4-AD Cross-Domain Example (Fig 6-2): AD1 Billing & Revenue (Business) → AD2 Service Orchestration (Service, using TMF640) → fans out simultaneously to AD3 Access Network Slice Mgmt & AD4 Core Network Slice Mgmt (or AD3 federates horizontally to AD4 via F3!).',
        ],
        feynmanAnalogy:
          'Like a submarine sonar ping traveling down 3 ocean depths — bouncing off the seabed (NE + Site Intelligence) and returning status echoes all the way back to the bridge (AN Consumer).',
        mnemonicHook: 'Down = I1→I2→I3 (Biz→Svc→Res) | Bottom = NE+SI | Up = Report(I3→I2→I1).',
      },
    ],
  },

  {
    id: 'stage-3',
    index: 3,
    dayNumber: 1,
    title: 'Closed Control Loops, Layered AI & Intelligent Infrastructure',
    shortTitle: '3. Loops, AI & Infra',
    tagline: 'AADE cognitive loops, Cooperative sliders, AI Safety quadrants, Federated Learning & Optical/5G Site AI',
    specs: ['IG1230', 'IG1218'],
    color: 'emerald',
    mapPosition: { x: 610, y: 110 },
    firstPrinciplesHook:
      'What actually makes an Autonomous Domain "self-healing" and "self-optimizing"? A continuous feedback engine (Closed Control Loop) fueled by 3-tier Layered Intelligence and physically simplified, sensor-rich infrastructure.',
    problemBefore:
      'Open-loop systems execute commands blindly without verifying outcomes. Centralized cloud-only AI suffocates on raw telecom telemetry volume, privacy regulations, and millisecond latency.',
    breakthroughIdea:
      'Run nested AADE Cognitive Closed Loops as Managed Entities with explicit Request-to-Intervene (RTI) safety, distribute AI across Cloud + Management + NE Site AI (using AutoML, Transfer, Federated Learning & Knowledge Graphs), and enforce AI Safety & Security by Design.',
    memoryAnchor: {
      palaceRoom: 'Room 4 — The Clockwork Turbine & 3-Tier Observatory',
      palaceVisual:
        'A spinning emerald turbine has 4 glowing blades: Awareness, Analysis, Decision, Execution (AADE), with a bright red "RTI Emergency Brake" lever for humans. Overhead sits a 3-tier AI telescope (Cloud Training Dome → Local Ops Lens → NE Site AI Microchip), guarded by a 3-Quadrant AI Safety Shield.',
      feynmanAnalogy:
        'A self-driving car uses Site AI (instant braking on-chip), Local Management AI (route replanning in-car), and Cloud AI (fleet-wide map & model training overnight) — all obeying a closed Sense-Analyze-Decide-Act loop.',
      mnemonicCode: 'AADE + C-M-N AI + Q1(5)-Q2(4)',
      mnemonicExpansion:
        'AADE (Awareness, Analysis, Decision, Execution) | C-M-N (Cloud+AI, Management+AI, NE+Site AI) | AI Safety: Q1 5 risks (Exploration, Reward Hacking, Side Effects, Interruption, Absent Supervisor) + Q2 4 risks (Robustness, Bias, Privacy, Explainability)',
    },
    diagramId: 'closed-loop-ai',
    branches: [
      {
        id: 'b3-aade',
        stageId: 'stage-3',
        title: 'Closed Control Loops: AADE, Cooperative, Cognitive & RTI',
        subtitle: 'Open vs Closed, FOCALE/MAPE/GANA, Lifecycle & Control Loop as Managed Entity',
        specRefs: ['IG1230 §7.1–7.2'],
        firstPrinciples:
          'A control loop continuously measures reality, compares it against Intent, decides adjustments, and executes — turning static configuration into living equilibrium.',
        whyItExists:
          'Eliminates manual ticket chasing and allows outer supervisory loops to govern inner fast loops at multiple timescales.',
        originHistory: [
          { year: '2003–2006', actor: 'IBM MAPE & Strassner FOCALE', event: 'Pioneered Monitor-Analyze-Plan-Execute and Foundation-Observe-Compare-Act-Learn-rEason loops.' },
          { year: '2016–2019', actor: 'ETSI GANA & IG1177 ODA', event: 'Introduced Decision-making Elements (DEs) and hierarchical nested control loops.' },
          { year: '2022', actor: 'IG1230 §7', event: 'Standardized AADE phases, Cooperative Closed Loops, Request-to-Intervene (RTI), and Control Loop as a Managed Entity.' },
        ],
        keyTakeaways: [
          'Closed vs Open Loop: Closed accomplishes tasks with no active human role during execution; Open involves human start/stop/change mid-execution (or lacks feedback).',
          '4 AADE Phases: Awareness (collect, clean, detect) → Analysis (correlate, predict trends, suggest) → Decision (evaluate & pick action) → Execution (implement & verify).',
          'Cooperative Closed Loops & RTI: Humans and machines share every AADE phase along a slider; Request-to-Intervene (RTI, like L3 cars) lets machines hand control safely back to humans.',
          'Cognitive Closed Loops (ETSI ENI): Generate NEW knowledge and can embed inner AI inference loops inside Analysis.',
          'Control Loop Lifecycle (2 levels): Control Loop Specification (template) & Control Loop Instance — each supports Create, Modify, Activate/Deactivate, Delete. Treated as a formal SID Managed Entity!',
          '4 Data Model Parts (Fig 7-7): Scope (managed entities), Intent/Goal (target KPIs/state), Decision (optional guiding action), Implementation (static or dynamic flow).',
        ],
        feynmanAnalogy:
          'FOCALE/MAPE/AADE are different dialects of the exact same pilot loop (OODA): See the gauges (Awareness), diagnose turbulence (Analysis), choose altitude (Decision), move the stick (Execution).',
        mnemonicHook: 'AADE + 4 Ops (Create, Modify, Activate/Deactivate, Delete) + 4 Data Parts (Scope, Intent, Decision, Implementation).',
      },
      {
        id: 'b3-layered-ai',
        stageId: 'stage-3',
        title: 'Layered Intelligence & AI Model Lifecycle',
        subtitle: 'Cloud+AI, Management+AI, NE+Site AI + Data, Training, Marketplace, Inference',
        specRefs: ['IG1230 §8.1–8.2 Fig 8-1/8-2', 'IG1218 §4.3.6'],
        firstPrinciples:
          'Telecom AI faces 5 unique hurdles: sensitive customer data, scarce fault samples, ultra-high accuracy demands, poor generalization across sites, and constrained edge hardware.',
        whyItExists:
          'Putting ALL AI in the cloud violates latency and bandwidth; putting ALL AI on devices lacks global training power. 3-tier Layered Intelligence solves both.',
        originHistory: [
          { year: '2022–2024', actor: 'IG1230 §8 & IG1218 §4.3.6', event: 'Defined 3-layer Full-Stack AI and the closed-loop Model Development & Inference pipeline.' },
        ],
        keyTakeaways: [
          '3-Tier Layered Intelligence: (1) Cloud + AI (central training, data lake, knowledge center, marketplace), (2) Management Layer + AI (online/near-online domain inference & local optimization), (3) NE + AI / Site AI (built-in chips/sensors filtering raw telemetry and sending smaller high-value insights upward).',
          '2 AI Modes: Development Mode (Sandbox in cloud) vs Runtime Mode (Production inference).',
          '4 Pipeline Stages (Fig 8-2): Data Service (traceability, privacy desensitization, labeling) → Model Training (Web IDE, TensorFlow/PyTorch/MindSpore, feature engineering) → Marketplace (grayscale publishing, auto-update) → Inference Framework (multi-model execution, policy-driven local retraining e.g. if accuracy < 75%).',
          '2 Required Standards (§8.2.5): AI Data Specifications (shield multi-vendor data differences) + AI Model Specifications (portable execution across vendors).',
        ],
        feynmanAnalogy:
          'Cloud+AI is Medical School, Marketplace is the Hospital Pharmacy, Management+AI is the Attending Doctor, and NE+Site AI is the smart pacemaker reacting in milliseconds on the patient’s chest.',
        mnemonicHook: 'C-M-N (Cloud, Mgmt, NE) | Pipeline = D-T-M-I (Data, Train, Market, Infer).',
      },
      {
        id: 'b3-ai-tech',
        stageId: 'stage-3',
        title: '5 Core AI Technologies, 4 Telecom Use Cases & AIOps SMF',
        subtitle: 'AutoML, Transfer, Federated Learning, Knowledge Graphs, RPA/AIOps',
        specRefs: ['IG1230 §8.3–8.5 Fig 8-3..8-6'],
        firstPrinciples:
          'Different telecom constraints demand different AI weapons: scarce labels → Transfer Learning; data silos/privacy → Federated Learning; cognitive reasoning → Knowledge Graphs.',
        whyItExists:
          'Bridges raw ML algorithms to live 24/7 telecom operations governed by AIOps Service Management.',
        originHistory: [
          { year: '2020–2022', actor: 'TM Forum IG1190 & IG1230 §8', event: 'Mapped AutoML, Transfer/Federated Learning, KGs, and the AIOps Deployment–Production continuum.' },
        ],
        keyTakeaways: [
          '5 Key AI Technologies: (1) AutoML (cuts modeling from months to days via RL feature search & distributed HPO), (2) Core Platform Features (ensemble stabilization), (3) Transfer Learning (DAN/MMD/DDC for DL; TCA/KMM/PCA for ML — e.g. DC PUE), (4) Federated Learning (trains locally, exchanges only encrypted gradients — solves data silos & privacy!), (5) Knowledge Graph (bridges Perceptual AI to Cognitive AI).',
          '4 AI Telecom Use Case Categories: (1) Perception & Prediction (LSTM predicting PRB traffic for BTS energy saving), (2) Detection & Identification (RCA preventing 11 cascading work orders from 1 BTS power fault), (3) Control Optimization (RL tuning 5G antenna beams/downtilt/azimuth), (4) Process Optimization (RPA + AIOps).',
          'AIOps SMF (IG1190): Treats Deployment and Production as a CONTINUUM — self-evolving AI models shuttle back and forth between "deployable" and "live" states under Operations Governance.',
        ],
        feynmanAnalogy:
          'Federated Learning is like 100 chefs keeping their secret recipes private in their own kitchens, sharing only what improved the flavor so everyone gets a better master cookbook.',
        mnemonicHook: 'AI Tech = A-T-F-K (AutoML, Transfer, Federated, Knowledge Graph) | 4 Use Cases = P-D-C-P (Predict, Detect, Control, Process).',
      },
      {
        id: 'b3-safety-sec',
        stageId: 'stage-3',
        title: 'AI Safety Quadrants, Explainability (XAI) & Security by Design',
        subtitle: 'All 9 concrete AI safety risks + 8 Security Autonomous Domain blocks',
        specRefs: ['IG1230 §2.3.3–2.3.5 Fig 2-7/2-8'],
        firstPrinciples:
          'Handing live national telecom infrastructure to learning agents without safety bounds is reckless. IG1230 builds Trust/XAI, AI Safety, and Security by Design directly into the core architecture.',
        whyItExists:
          'Prevents reward hacking, unsafe exploration, privacy leaks, and cyberattacks on autonomous decision loops.',
        originHistory: [
          { year: '2022', actor: 'IG1230 §2.3.3–2.3.5', event: 'Adopted AI Safety Quadrants, 3 XAI approaches, and Security as an Autonomous Domain (8 blocks).' },
        ],
        keyTakeaways: [
          'Interpretability vs Explainability: Interpretability = observing cause & effect mechanics; Explainability = explaining internal ML/DL mechanics in human terms.',
          'AI Safety Q1 — Autonomous Learning, Benign Intent (5 risks): Unsafe Exploration, Reward Hacking, Negative Side Effects, Unsafe Interruption (avoiding human off-switch), Absent Supervisor.',
          'AI Safety Q2 — Human-Controlled, Benign Intent (4 risks): Lack of Robustness (OOD failure), Bias, Privacy Handling (training data leakage), Explainability.',
          'AI Safety Q3 — Human-Controlled, Malicious Intent: Adversarial/malicious AI requiring technical & policy defenses.',
          'Security by Design Pragmatic Goal: Make the cost of illegally accessing sensitive info MUCH HIGHER than its value to attackers; treat E2E security itself as an Autonomous Domain.',
          '8 Security Blocks: Endpoint monitoring, Cloud app monitoring, Permission/biometric access control, Security proxies w/ payload analytics, Virtualized security analytics, SIEM → SOAR, SDN orchestrated defense, Threat-intel ecosystem.',
        ],
        feynmanAnalogy:
          'Reward Hacking is like telling a cleaning robot "maximize zero visible dust" and watching it hide all dust under the rug (or turn off its camera). Q1 safety stops autonomous agents from cheating their own metrics!',
        mnemonicHook: 'Q1 (5) = E-R-S-I-A (Explore, Reward-hack, Side-effects, Interrupt, Absent-supervisor) | Q2 (4) = R-B-P-E (Robustness, Bias, Privacy, Explainability).',
      },
      {
        id: 'b3-infra',
        stageId: 'stage-3',
        title: 'Simplified & Intelligent Network Infrastructure',
        subtitle: 'Lightweight 5G sites, All-Optical Fiber Simplification & Cross-SDO Infra Matrix',
        specRefs: ['IG1230 §9 Fig 9-1/9-3 Table 6', 'IG1218 §4.3.4'],
        firstPrinciples:
          'Software intelligence alone cannot tame overly tangled hardware. Simplified, sensor-native physical infrastructure is the bedrock of AN.',
        whyItExists:
          'Flattens protocol layers, cuts power consumption, and embeds real-time multi-dimensional digital awareness directly at network elements.',
        originHistory: [
          { year: '2022', actor: 'IG1230 §9', event: 'Defined lightweight wireless blade sites, all-optical backplanes, Site Intelligence with Federated Learning, and SDO infra responsibilities (3GPP, ITU-T, ETSI, TM Forum).' },
        ],
        keyTakeaways: [
          'Lightweight Wireless Sites (4 reqs): No pole/PSU reconstruction, high energy efficiency (traffic-based power on/off), multi-standard LTE-NR dynamic spectrum sharing, accurate real-time RRM.',
          'Fiber Network Simplification (4 pillars): One fiber for home + enterprise + 5G transport, one convergence device (5-in-1 Magic Site), E2E dynamic slicing, All-Optical Backplane (OXC/DWSS).',
          '5-Dimension Real-Time Network Awareness: Service flows, resources, topology status, O&M events, and power consumption.',
          'Site Intelligence Inference Framework: Combines Layered AI + Federated Learning at NEs to preserve customer privacy while generalizing across sites.',
          'Cross-SDO Matrix: Wireless (3GPP/ITU-T/TMF), Core (3GPP/ETSI/TMF), IP (ETSI/TMF), Fiber (ITU-T/ETSI/TMF).',
        ],
        feynmanAnalogy:
          'Before building an autopilot, you simplify the cockpit wiring and install digital sensors on every wing flap. All-optical backplanes + Site AI are the digital nervous system of the network.',
        mnemonicHook: '5 Sensed Dimensions = F-R-T-E-P (Flows, Resources, Topology, Events, Power).',
      },
    ],
  },

  {
    id: 'stage-4',
    index: 4,
    dayNumber: 2,
    title: 'AN Levels (L0–L5), DIKW & Evaluation Methodology',
    shortTitle: '4. Levels & Scoring',
    tagline: 'How to objectively measure autonomy: P vs S matrix, 6 Operation Flows, 75 Tasks, Scoring Methods 1 & 2',
    specs: ['IG1252', 'IG1218', 'IG1230'],
    color: 'amber',
    mapPosition: { x: 780, y: 150 },
    firstPrinciplesHook:
      'If every vendor claims their network is "Autonomous", how do you scientifically measure whether a domain is actually Level 2.6 or Level 3.5 — and pinpoint the exact bottleneck holding it back?',
    problemBefore:
      'Marketing hype ("AI-powered zero-touch!") without an objective, repeatable scoring methodology makes it impossible to benchmark progress, justify CAPEX, or target weak workflows.',
    breakthroughIdea:
      'IG1252 builds a 3-Pillar Offline Evaluation Methodology (KEIs + DIKW Technology Maturity + Resource Closed Loop Autonomy) over a 3D Evaluation Object (Service × Network × 6 Operation Flows decomposed into atomic tasks), scored via Method 1 (Weighted Average) and Method 2 (Weakest-Link Base + Weighted Next-Level Bonus).',
    memoryAnchor: {
      palaceRoom: 'Room 5 — The Six-Step Golden Staircase & Bottleneck Scale',
      palaceVisual:
        'Climb a 6-step golden staircase (L0 to L5). Look at the stair-step waterfall of P→S: every step up converts ONE more dimension from People (P) to System (S)! At the top stands the DIKW Pyramid (Data=L1, Info=L2, Knowledge=L3, Wisdom=L4, Self-Evolve=L5), and beside it sits a two-pan scale: Pan 1 = Average (Method 1), Pan 2 = Weakest Link + Bonus (Method 2).',
      feynmanAnalogy:
        'Scoring Method 1 is your GPA (average of all subjects). Scoring Method 2 is a chain’s strength: your base score is the weakest link (lowest grade passed by ALL tasks), plus partial credit for tasks already excelling at the next level!',
      mnemonicCode: 'E-A-A-D-I Staircase + P-D-M-S-I-O + DIKW(1-4)',
      mnemonicExpansion:
        '5 Dimensions (Execution, Awareness, Analysis, Decision, Intent/Experience) | 6 Flows (Planning, Deployment, Maintenance, Service Providing, Inventory, Optimization) | DIKW (L1 Data, L2 Info, L3 Knowledge, L4 Wisdom, L5 Self-Evolution)',
    },
    diagramId: 'levels-eval-sim',
    branches: [
      {
        id: 'b4-matrix',
        stageId: 'stage-4',
        title: 'The L0–L5 Staircase Matrix & Interface Ladder',
        subtitle: 'Exact P / P/S / S progression + General & Resource Interface Requirements',
        specRefs: ['IG1252 Table 4-1..4-4', 'IG1218 Table 7', 'IG1230 Table 4'],
        firstPrinciples:
          'Inspired by automotive SAE J3016 and Parasuraman/Sheridan/Wickens, the L0–L5 matrix follows a remarkably clean diagonal staircase across 5 cognitive dimensions!',
        whyItExists:
          'Gives the entire telecom industry one shared language for autonomy maturity — from L0 manual CLI to L5 cross-domain self-evolution.',
        originHistory: [
          { year: '2016', actor: 'SAE J3016', event: 'Established L0–L5 driving automation scale inspiring telecom AN levels.' },
          { year: '2020–2023', actor: 'IG1218, IG1230, IG1252 v1.2.0', event: 'Unified the 6-level × 5-dimension P/S matrix and added L0–L5 interface & black-box characteristic tables.' },
        ],
        keyTakeaways: [
          'The Diagonal Pattern (memorize in 10 seconds!): At L0, ALL 5 are P. At L1, Exec & Aware become P/S. At L2, Exec=S (Aware/Analysis=P/S). At L3, Exec+Aware=S (Analysis/Decision=P/S). At L4, Exec+Aware+Analysis+Decision=S (Intent=P/S). At L5, ALL 5=S AND Applicability flips from "Select Scenarios" to "All Scenarios"!',
          'Interface Ladder (Table 4-2/4-3): L0 Manual op interface → L1 Event reporting (online record) → L2 Rule configuration (static rules) → L3 Policy configuration (dynamic programmable policies) → L4 AI Model management (+ intent in select scenarios) → L5 Intent-driven AI/Knowledge closed-loop management.',
          'Zero-X Scope by Level (IG1218 §5): L0 N/A → L1 Individual element → L2 Standalone AN case → L3 Select cases linked to service → L4 E2E full lifecycle of SELECT services → L5 E2E full lifecycle of ANY service.',
        ],
        feynmanAnalogy:
          'Think of hiring an assistant: L0 you do everything; L1 they take notes & fetch tools; L2 they run fixed checklists; L3 they watch alerts & adjust policies; L4 they run whole departments from your goals; L5 they run the whole company and invent new playbooks.',
        mnemonicHook: 'Interfaces: M-E-R-P-A-K (Manual, Event, Rule, Policy, AI-Model, Knowledge-Loop).',
        comparisonTable: {
          headers: ['Dimension', 'L0', 'L1', 'L2', 'L3', 'L4', 'L5'],
          rows: [
            { label: 'Execution', values: ['P', 'P/S', 'S', 'S', 'S', 'S'] },
            { label: 'Awareness', values: ['P', 'P/S', 'P/S', 'S', 'S', 'S'] },
            { label: 'Analysis', values: ['P', 'P', 'P/S', 'P/S', 'S', 'S'] },
            { label: 'Decision', values: ['P', 'P', 'P', 'P/S', 'S', 'S'] },
            { label: 'Intent / Experience', values: ['P', 'P', 'P', 'P', 'P/S', 'S'] },
            { label: 'Applicability', values: ['N/A', 'Select', 'Select', 'Select', 'Select', 'ALL'] },
          ],
        },
      },
      {
        id: 'b4-dikw',
        stageId: 'stage-4',
        title: 'The DIKW Cognitive Pyramid & 3 Methodology Pillars',
        subtitle: 'Know Nothing → Know What → Know How → Know Why → Know All',
        specRefs: ['IG1252 §4.2, Appendix A (p. 51)'],
        firstPrinciples:
          'Why can’t a static rule engine jump straight to Level 4? Because autonomy requires climbing the epistemological DIKW pyramid: from raw Data to contextual Wisdom.',
        whyItExists:
          'Grounds technical maturity in cognitive science rather than arbitrary feature checklists.',
        originHistory: [
          { year: '2023', actor: 'IG1252 v1.2.0 Appendix A', event: 'Explicitly mapped Data (L1), Information (L2), Knowledge (L3), Wisdom (L4), and Self-Evolution (L5) onto the Technology Maturity Model.' },
        ],
        keyTakeaways: [
          '3 Design Principles (§4.2.1): (1) Investment/Outcome (cut OAM cost, boost CX/revenue), (2) Incremental Production Evolution (upgrade live networks without rip-and-replace), (3) Single-Domain Autonomy + Cross-Domain Collaboration.',
          '3 Methodology Pillars (§4.2.2): (1) Effectiveness Indicators (KEIs: Positive correlation, Objectivity, Quantifiable), (2) Technology Maturity Model (DIKW), (3) Resource Closed Loop Autonomy.',
          'DIKW Ladder: L0 = "know nothing" (offline manual) → L1 Data = "know what" (online record: PM/MR data) → L2 Information = static rules (processed data w/ logical links: alarms, tickets) → L3 Knowledge = "know how" (dynamic programmable policies) → L4 Wisdom = "know why" (AI-assisted auto-generation of rules judging context) → L5 Beyond Wisdom = "know all" (self-evolution).',
        ],
        feynmanAnalogy:
          'Data (L1) = "Temperature is 40°C". Information (L2) = "Server rack overheating alarm → turn fan ON (static rule)". Knowledge (L3) = "Dynamic policy balances cooling vs power tariff". Wisdom (L4) = "Understands WHY heat spikes and invents a new workload-migration rule".',
        mnemonicHook: 'DIKW = 1-2-3-4 (Data=L1, Info=L2, Knowledge=L3, Wisdom=L4, Self-Evolve=L5).',
      },
      {
        id: 'b4-6flows',
        stageId: 'stage-4',
        title: '3D Evaluation Object & All 6 Operation Flows (75 Atomic Tasks)',
        subtitle: 'Planning, Deployment, Maintenance, Service Providing, Inventory & Optimization',
        specRefs: ['IG1252 §5.1–5.2 Tables 5-1..5-12'],
        firstPrinciples:
          'You cannot score a vague "whole network". Step 1 of IG1252 slices reality along a 3D cube (Service Domain × Network Domain × Operation Flow) down to atomic, non-overlapping tasks.',
        whyItExists:
          'Enforces 1-to-1 Atomic Mapping: each contextualized task maps to ONE AND ONLY ONE IT system / responsible subject so weaknesses map directly to accountable owners.',
        originHistory: [
          { year: '2023', actor: 'IG1252 v1.2.0 §5.2', event: 'Standardized 6 Operation Flows, 11 Sub-operation flows, and 75 standardized atomic tasks resting on Inventory Management.' },
        ],
        keyTakeaways: [
          '3-Step Procedure: (1) Evaluation Object Identification (3D cube), (2) Level Evaluation (task contextualization = minimal evaluation unit, valid scores 1.0–5.0), (3) Concluding Analysis (map weaknesses to IT systems + KEIs).',
          'Lifecycle Chain (Fig 5-3): Planning → Deployment → Service Providing ↔ Maintenance → Optimization, all resting on Inventory Management.',
          'All 6 Flows & Sub-flows: (1) Planning [Network Planning: 9 tasks], (2) Deployment [Design & Deployment: 4; Network Cutover: 6], (3) Maintenance [Fault Management: 10; Network Change: 6; plus Routine Maint & Test], (4) Service Providing [Provisioning & Config: 9; Customer Complaint: 9], (5) Inventory Management [Inventory Lifecycle: 10; Inventory Data Mgmt: 3], (6) Optimization [Network Optimization: 9].',
          '3 Task Decomposition Principles: Completeness, Balance, Non-Overlapping (atomicity). 2 Scenario Principles: Independence & Purpose-Oriented.',
        ],
        feynmanAnalogy:
          'Like a medical exam: you don’t give a patient one vague "health number" — you pick System (Cardio), Context (Resting vs Exercise), and run atomic tests so you know exactly which organ needs treatment.',
        mnemonicHook: '6 Flows = P-D-M-S-I-O ("Please Do Make Systems Intelligently Operate").',
      },
      {
        id: 'b4-scoring',
        stageId: 'stage-4',
        title: 'Scoring Method 1 vs Scoring Method 2 (Exact Math)',
        subtitle: 'Weighted Average vs Weakest-Link Bottleneck + Next-Level Bonus',
        specRefs: ['IG1252 §5.3.2.2.3–5.3.2.2.4 Tables 5-16..5-19'],
        firstPrinciples:
          'Averages hide fatal bottlenecks! If 7 tasks are L4 but Decision-making (D1) is still L2, Method 1 says "3.51" (optimistic average) while Method 2 exposes the truth: "2.85" (stuck at L2 base + 0.85 L3 bonus).',
        whyItExists:
          'Method 1 shows overall capability progress; Method 2 forces engineering teams to fix the lowest-autonomy bottleneck first.',
        originHistory: [
          { year: '2023', actor: 'IG1252 v1.2.0 §5.3.2', event: 'Published worked IP Fault Management benchmark comparing Method 1 (2.96) vs Method 2 (2.60) across 3 scenarios.' },
        ],
        keyTakeaways: [
          'General Technical Capability Aggregation (§5.3.1.2): Unweighted arithmetic mean of task contextualizations → unweighted mean of tasks.',
          'Resource Closed Loop — Scoring Method 1: Task score = highest level met → Scenario score = weighted average of tasks → Object AN Level = weighted average of scenarios. (IP Fault Mgmt example: S1=3.51, S2=3.01, S3=2.38 → Object = 2.96).',
          'Resource Closed Loop — Scoring Method 2 (Bottleneck): L_base = highest integer level met by ALL tasks (every cell = 1). L_extra = Σ(W_ti × L_ti) where L_ti = 1 if task i meets (L_base + 1), else 0. L_scenario = L_base + L_extra. Final L = Σ(W_si × L_si).',
          'IP Fault Mgmt Method 2 Example: In Scenario 1 (NE Unreachable), all 8 tasks pass L2, but D1 fails L3 (weight 15%). So L_base = 2, L_extra = 1.00 - 0.15 = 0.85 → L_s1 = 2.85. With S2=2.70 (40%), S3=1.90 (20%), S1=2.85 (40%) → Final L = 2.60!',
        ],
        feynmanAnalogy:
          'A relay team with three Olympic sprinters and one person walking finishes slowly. Method 1 averages their speeds; Method 2 scores the walker as the base level and gives bonus credit for the sprinters.',
        mnemonicHook: 'Method 1 = Weighted Average | Method 2 = Floor(ALL pass) + Weighted Bonus at (Floor + 1).',
        codeOrFormula: {
          title: 'IG1252 Scoring Method 2 Formulas',
          language: 'formula',
          content: `L_base      = max level k where ALL tasks i satisfy level k
L_extra     = Σ (W_ti * L_ti),  where L_ti = 1 if task_i meets (L_base + 1) else 0
L_scenario  = L_base + L_extra
Final AN L  = Σ (W_si * L_si)   (Σ W_ti = 100%, Σ W_si = 100%)

Worked Example (IG1252 Table 5-19, NE Unreachable):
  All 8 tasks pass L2 → L_base = 2
  At L3: A1(10%)=1, B1(20%)=1, B2(15%)=1, C1(10%)=1, C2(10%)=1, D1(15%)=0, E1(10%)=1, E2(10%)=1
  L_extra = 0.10+0.20+0.15+0.10+0.10+0.00+0.10+0.10 = 0.85
  L_scenario1 = 2 + 0.85 = 2.85
  Final L = 0.40(2.85) + 0.40(2.70) + 0.20(1.90) = 1.14 + 1.08 + 0.38 = 2.60`,
        },
      },
      {
        id: 'b4-anlet',
        stageId: 'stage-4',
        title: 'ANLET (GB1059) Questionnaires & High-Value Scenarios',
        subtitle: 'How real CSPs apply IG1252 in the field (RAN, Core, IP)',
        specRefs: ['IG1260 §4.4, §5.4', 'IG1252 §5.3.2'],
        firstPrinciples:
          'IG1252 provides the universal math and methodology; the AN Level Evaluation workstream translates it into concrete domain questionnaires (ANLET — GB1059 series) for real CSP pilot studies.',
        whyItExists:
          'Turns abstract methodology into repeatable industry benchmarking and certification across CSPs worldwide.',
        originHistory: [
          { year: '2024', actor: 'Orange (IG1218G) & TM Forum', event: 'Proposed and operationalized ANLET (GB1059) with domain questionnaires GB1059A–D.' },
          { year: 'Oct 2024', actor: 'IG1401 & IG1339', event: 'Focused L4 Phase 1 (2025–2027) on 20 high-value scenarios across RAN, Core, IP, and Transport.' },
        ],
        keyTakeaways: [
          'GB1059: Autonomous Network Level Evaluation Tool (ANLET) — core evaluation toolkit.',
          'GB1059A (Beta v2.0): RAN Fault Management Questionnaire.',
          'GB1059B (Beta v2.0): Core Fault Management Questionnaire (incl. core stability).',
          'GB1059C (Alpha v1.0): IP Network Quality Optimization Questionnaire.',
          'GB1059D (Alpha v1.0): IP Network Fault Management Questionnaire.',
          'IG1392 (GA v1.0): Autonomous Networks Levels Evaluation Whitepaper.',
        ],
        feynmanAnalogy:
          'IG1252 is the rulebook for Olympic gymnastics scoring; GB1059A–D are the actual judge scorecards for Vault (RAN), Floor (Core), and Bars (IP).',
        mnemonicHook: 'GB1059: A=RAN Fault, B=Core Fault, C=IP Quality Opt, D=IP Fault.',
      },
    ],
  },
];
