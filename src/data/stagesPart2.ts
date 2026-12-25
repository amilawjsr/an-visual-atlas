import { StageDefinition } from '../types';

export const STAGES_PART_2: StageDefinition[] = [
  {
    id: 'stage-5',
    index: 5,
    dayNumber: 2,
    title: 'Intent from First Principles: What, Not How',
    shortTitle: '5. Intent Foundations',
    tagline: 'Why policies fail in unseen worlds, the official TMF definition, properties, 10 expressiveness areas & conflicts',
    specs: ['IG1253', 'IG1230'],
    color: 'violet',
    mapPosition: { x: 850, y: 310 },
    firstPrinciplesHook:
      'If a policy engine already automates execution, why did the telecom industry invent "Intent"? Because policies only execute human recipes invented at design time — when reality changes, only a system that knows YOUR UTILITY & EXPECTATIONS can invent a new recipe itself.',
    problemBefore:
      'Policy/workflow automation breaks whenever user behavior, traffic patterns, or custom enterprise offers fall outside pre-programmed Event-Condition-Action (ECA) rules.',
    breakthroughIdea:
      'Intent is the formal, declarative specification of ALL expectations (requirements, goals, constraints, utility) given to a technical system — strictly excluding HOW to implement them — allowing machines to reason, resolve conflicts, and close the gap to the Wanted Ideal System State.',
    memoryAnchor: {
      palaceRoom: 'Room 6 — The Philosopher’s Kitchen & Utility Scale',
      palaceVisual:
        'Imagine a glowing restaurant menu floating in mid-air: the diner hands over a crystal card saying "Nutritious, <10ms wait, zero peanuts, vegetarian" (WHAT = Intent), NEVER handing over a step-by-step recipe (HOW = Policy/Implementation). On a golden scale, conflicting wishes are balanced by a glowing crystal marked "UTILITY".',
      feynmanAnalogy:
        'Ordering a taxi by saying "Take me to the airport before 5 PM, safely, under $40" is Intent (declarative goal + constraints). Saying "Turn left in 200m, shift to 3rd gear, brake if light is red" is an Imperative Policy. If a road closes, the Intent taxi reroutes automatically; the Policy car crashes or stops.',
      mnemonicCode: 'D-C-P-I-M + 10E + No-Subclasses',
      mnemonicExpansion:
        'IG1253 5 Properties: Declarative, Composable/Additive, Persistent/Lifecycle, Infra-agnostic/Portable, Measurable | Rule: Intent class has NO formal subclasses!',
    },
    diagramId: 'intent-first-principles',
    branches: [
      {
        id: 'b5-history-def',
        stageId: 'stage-5',
        title: 'History & Official Definition of Intent',
        subtitle: 'From RFC 7575 (2015 "high-level policy") to IETF NMRG (2020) to TM Forum',
        specRefs: ['IG1253 §2–3', 'IG1230 §6.1'],
        firstPrinciples:
          'Understanding the history of the word "Intent" prevents the #1 misconception in telecom: confusing Intent with a high-level policy.',
        whyItExists:
          'Strictly separating declarative expectations from imperative recipes (policies, workflows, rules, decision trees) enables true black-box encapsulation and AI reasoning.',
        originHistory: [
          { year: '2015', actor: 'IETF RFC 7575 (Autonomic/SDN)', event: 'Defined intent as "an abstract, high-level policy used to operate the network" — tightly coupled to predefined policy recipes.' },
          { year: '2019', actor: 'Ericsson Research', event: 'Decoupled intent from Event-Condition-Action (ECA) policies toward pure declarative goals.' },
          { year: '2020', actor: 'IETF NMRG (Clemm et al.)', event: 'Defined intent as declarative operational goals & outcomes WITHOUT specifying how to achieve/implement them.' },
          { year: '2021–2022', actor: 'TM Forum IG1253 & IG1230', event: 'Formalized: "Intent is the formal specification of all expectations including requirements, goals, and constraints given to a technical system."' },
        ],
        keyTakeaways: [
          'Official TM Forum Definition: "Intent is the formal specification of all expectations including requirements, goals, and constraints given to a technical system."',
          'Purpose of Intent (IG1253 §2.4): Communicate knowledge about expectations so automated processes can REASON about it and derive suitable decisions and actions.',
          'External vs Internal Intent: External intent entering the AN = Terminal Goals (human/business wishes). Internal intent generated between layers/domains = Instrumental Goals traced back to terminal goals.',
          'Policies ≠ Intent: Policies, rules, workflows, decision trees, and ML models are IMPLEMENTATION artifacts (HOW), never part of intent.',
          'Why ML alone isn’t full autonomy (§2.2): Conventional ML optimizes human-defined cost functions or labeled data — human intelligence still sits behind the decision until Utility & Intent let machines reason over changing goals.',
        ],
        feynmanAnalogy:
          'In 2015, people thought Intent meant "pick Policy #4 from a menu". By 2020–2022, TM Forum realized Intent means "state your destination and constraints, and let the AI invent Policy #99 if needed".',
        mnemonicHook: '2015 = Policy (Old!) → 2020 = Declarative (IETF) → 2022 = Formal Spec of ALL Expectations (TMF).',
      },
      {
        id: 'b5-properties',
        stageId: 'stage-5',
        title: 'Properties of Intent & Why Intent Has NO Formal Subclasses',
        subtitle: '5 IG1253 core properties (+ Complete & Comprehensible in IG1230/IG1218) & Categorization',
        specRefs: ['IG1253 §4, §6', 'IG1230 §6.3', 'IG1218 §4.3.3'],
        firstPrinciples:
          'Every intent object obeys universal structural laws — and crucially, TM Forum deliberately FORBIDS creating formal subclasses of `Intent` (like `SliceIntent` or `SecurityIntent`) in the ontology!',
        whyItExists:
          'An intent can simultaneously express slice delivery, regulatory encryption, AND reporting rules. Hard-coding intent subclasses creates brittle taxonomies; composing `Expectation` objects keeps the model infinitely flexible.',
        originHistory: [
          { year: '2022', actor: 'IG1253 §4 & §6', event: 'Established the 5 core properties and explicitly forbade formal Intent subclasses in the common model.' },
        ],
        keyTakeaways: [
          '5 Core Properties (IG1253 §4): (1) Declarative goals & utility (wanted state), (2) Composable & additive (shared pool of requirements), (3) Persistent & lifecycle-managed (sustains ASSURANCE, not one-shot provisioning!), (4) Infrastructure-agnostic & portable, (5) Measurable & grounded in data ("you can only control what you can measure").',
          'Additional Properties cited in IG1230/IG1218: Complete (includes explicit common sense), Comprehensible (human-readable yet formally machine-unambiguous), Layered (Business/Service/Resource).',
          'NO Formal Intent Subclasses (§6): `Intent` has no subclasses and no formal `type` property! Handlers match intents by supported `Expectation` & information models, not intent types.',
          '4 Descriptive Human Categorization Dimensions (§6): By ANF layer/scope (Business/Service/Resource), By concerns addressed, By origin type (Human vs System), By origin role (customer, technician, product manager).',
          'IG1230 §6.4 4-Way Classification: Service-specific (SLA/SLO, SLS, TOSCA), Service-agnostic (regulatory, financial margin), "Common sense" (save resources, avoid bias, conflict hints), Behavioral & Interaction (reporting, risk-taking, human escalation).',
        ],
        feynmanAnalogy:
          'Think of an Intent as a shopping cart (`imm:Intent`) and Expectations as the items inside it. You don’t need a special "DairyCart" vs "BakeryCart" — one universal Cart holds any mix of items!',
        mnemonicHook: '5 Core = D-C-P-I-M (Declarative, Composable, Persistent, Infra-agnostic, Measurable) + Universal Cart (NO Intent subclasses!).',
      },
      {
        id: 'b5-expressiveness',
        stageId: 'stage-5',
        title: 'All 10 Dimensions of Intent Expressiveness',
        subtitle: 'From SLA margins and geo-fencing to bias avoidance, risk trade-offs & common sense',
        specRefs: ['IG1253 §5.1–5.10'],
        firstPrinciples:
          'Most engineers think intent is only for "bandwidth = 1 Gbps, latency < 10ms". IG1253 Chapter 5 shatters that narrow view with 10 rich business, ethical, legal, and behavioral expressiveness domains!',
        whyItExists:
          'If unspoken human judgment ("don’t waste power", "don’t discriminate", "ask me before risky failovers") isn’t expressed formally, an autonomous AI will optimize blindly.',
        originHistory: [
          { year: '2022', actor: 'IG1253 §5', event: 'Cataloged 10 concrete expressiveness areas showing intent governs business, ethics, risk, and human escalation — not just QoS.' },
        ],
        keyTakeaways: [
          '1. SLA Negotiations & Agreement (e.g., 10% financial margin across autonomous contracts).',
          '2. Delivery of User Services (functional + non-functional KPIs + constraints like data/service stays inside a country).',
          '3. Behavior of Resource Services (hierarchical breakdown: Business → Service → Resource intent for NF deployment & slice KPIs).',
          '4. Regulatory & Legislative (regulator directly sends machine-readable intent, e.g. disaster prioritization, OR CSP encodes laws).',
          '5. Solution Bias (bias-avoidance metrics guarding against social/racial/religious bias in ML training data).',
          '6. Limit Risk Taking (risk vs expected-gain trade-off metrics instead of rigid zero-risk bans).',
          '7. Common Sense (CRITICAL trap: DON\'T say "use least resources" → AI turns off all services! DO say "maximize resource utilization").',
          '8. Communicate & Escalate to Humans (reporting expectations + escalation thresholds enabling gradual authority delegation).',
          '9. Customer & Resource Value (Silver/Gold/Platinum utility weights guiding prioritization under scarcity).',
          '10. Default / Minimum Requirements (global floors like "encrypt all links" or minimum availability across all services).',
        ],
        feynmanAnalogy:
          'The "Common Sense" trap is King Midas: if you tell an AI "minimize electricity cost", it unplugs every cell tower! Saying "maximize resource utilization" aligns efficiency with serving customers.',
        mnemonicHook: '10E Pairs: Business (SLA, UserSvc) + Tech (ResSvc, Defaults) + Law/Ethics (Reg, Bias) + Judgment (Risk, CommonSense, Escalation, Value).',
      },
      {
        id: 'b5-conflicts',
        stageId: 'stage-5',
        title: 'Conflict Detection, Resolution & Wanted Ideal State',
        subtitle: 'Explicit contradictions vs Action conflicts, Subsumption & Autonomy Breaches',
        specRefs: ['IG1253 §18.1–18.3'],
        firstPrinciples:
          'Because intents are composable and additive from many owners (customers, regulators, finance, ops), conflicts are NOT errors — they are normal reality in a shared-resource network.',
        whyItExists:
          'Explains exactly how an Intent Handler reconciles competing wishes without crashing or rejecting valid business goals.',
        originHistory: [
          { year: '2022', actor: 'IG1253 §18', event: 'Distinguished explicit logical contradictions vs resource-induced action conflicts, subsumption, and "breach of autonomy".' },
        ],
        keyTakeaways: [
          'Conflict Type 1 — Explicit Contradictions: Direct logical clash (e.g., "encrypt all links" vs "no links encrypted"). NOT a conflict if contexts don’t overlap (different user groups) OR if Subsumption applies (one bound automatically satisfies the looser bound, e.g. ≤5ms satisfies ≤10ms).',
          'Conflict Type 2 — Conflicting Handling Actions: Intents look compatible on paper (Intent A wants RAN coverage, Intent B wants throughput), but actions fight over one physical knob (antenna tilt).',
          'Resolution Strategy: Maximize GLOBAL UTILITY across the active intent pool — even if lower-utility intents become partially degraded (which MUST be reported to their owners!).',
          'Wanted Ideal System State: Additive intents define an ideal target region; when unreachable, the handler steers the network AS CLOSE AS POSSIBLE to the ideal state.',
          'Autonomy Breach (§18.1): When a valid new customization intent asks for a variant lacking implementation artifacts (policies/rApps/ML models), forcing humans to code new capabilities.',
        ],
        feynmanAnalogy:
          'Two passengers want different AC temperatures (20°C vs 24°C) — that’s an Action Conflict over one thermostat. The driver compromises at 22°C (closest to ideal global utility) and tells both passengers.',
        mnemonicHook: '2 Conflicts: Explicit (check Context & Subsumption!) vs Action (maximize Global Utility → Report Degradation).',
      },
      {
        id: 'b5-dsl',
        stageId: 'stage-5',
        title: 'Periphery DSL / Natural Language & Real-Time Control Loops',
        subtitle: 'Intent Interpreter Proxy Owner + Two-tier non-real-time vs real-time loop decoupling',
        specRefs: ['IG1253 §16.1, §17'],
        firstPrinciples:
          'Two critical architectural boundaries protect Intent Handlers from chaos: (1) messy natural language stays strictly at the PERIPHERY, and (2) millisecond real-time control loops stay strictly BELOW intent reasoning.',
        whyItExists:
          'Prevents "telephone-game" meaning distortion across chained translators and prevents heavy RDF/AI reasoning from slowing down 1ms radio/packet loops.',
        originHistory: [
          { year: '2022', actor: 'IG1253 §16.1 & §17', event: 'Introduced the Periphery Intent Interpreter (Proxy Owner) and two-tier real-time loop steering pattern.' },
        ],
        keyTakeaways: [
          'Periphery Interpretation Principle (§17): Natural language (text/speech) and external DSLs are ambiguous and MUST be translated at a SINGLE point as close to the originator as possible — never propagated internally!',
          'Intent Interpreter (Proxy Owner): Produces an Intent Interpretation MnS for the DSL, translates to Formal RDF Intent, acts as standard Intent Owner to downstream handlers, and translates formal Intent Reports back to DSL feedback.',
          '3 Intent-Related Loops (§16): (1) Outer Intent Control Loop (Owner ↔ Handler over Intent Interface), (2) Unified Inner IMF Loop (ONE single loop inside an IMF even when it is both Handler and Owner!), (3) Non-Intent Legacy Control Loops.',
          'Real-Time Loop Decoupling (§16.1): Intent handling is best-effort/non-real-time. It sits OUTSIDE millisecond real-time control functions, monitors their results retrospectively, and steers them indirectly by reconfiguring, updating models, or swapping the real-time controller.',
        ],
        feynmanAnalogy:
          'The Intent Interpreter is a Simultaneous Translator at the border gate (never let un-translated slang wander inside the embassy). Real-time loops are the car’s ABS brakes — the GPS navigator (Intent Handler) never pumps the brakes directly!',
        mnemonicHook: 'DSL = Translate ONCE at Periphery (Proxy Owner) | Real-Time = Sit OUTSIDE & Steer via Config/Models.',
      },
    ],
  },

  {
    id: 'stage-6',
    index: 6,
    dayNumber: 2,
    title: 'Intent Lifecycle, RACI, Interfaces & Capability Profiles',
    shortTitle: '6. Lifecycle & Registry',
    tagline: '5 Lifecycle Phases, RACI Matrix, Mandatory vs Optional Procedures, Scopes & SPARQL Registry',
    specs: ['IG1253', 'IG1253D'],
    color: 'rose',
    mapPosition: { x: 690, y: 450 },
    firstPrinciplesHook:
      'Once an Intent exists, how does an Intent Owner FIND the right Intent Handler, CHECK if a request is feasible before committing, SEND it, NEGOTIATE trade-offs, and know WHO is Responsible at every single step?',
    problemBefore:
      'Hard-coding endpoint URLs and guessing which domain supports which KPIs breaks multi-vendor plug-and-play and causes overlapping handlers to fight over the same network resources.',
    breakthroughIdea:
      'Run a 5-phase Intent Lifecycle governed by strict RACI roles, a universal domain-independent Intent Interface (TMF921: 3 mandatory + 3 optional negotiation procedure pairs), non-overlapping 1:1 Intent Management Scopes, and a SPARQL-queryable Intent Manager Registry storing RDF Capability Profiles.',
    memoryAnchor: {
      palaceRoom: 'Room 7 — The Diplomatic Registry & 5-Arch Rotunda',
      palaceVisual:
        'Walk around a circular rotunda with 5 glowing arches: Detection → Investigation → Definition → Distribution → Operation (looping back via Push Reports). In the center sits a glowing Yellow Pages podium (SPARQL Registry) where every Handler pins its Passport (Capability Profile) stamped with a unique non-overlapping territory seal (1:1 Scope).',
      feynmanAnalogy:
        'Hiring a specialist contractor: You check the Yellow Pages (Registry via SPARQL), read their Resume/Passport (Capability Profile), ask for a Free Estimate (`PROBE/ESTIMATE`) or Best Offer (`BEST/PROPOSAL`), sign the contract (`SET`), get status updates (`REPORT`), pick between options (`JUDGE/PREFERENCE`), and close out (`REMOVE`).',
      mnemonicCode: 'D-I-D-D-O + SRR / JPB + 1:1 Non-Overlap',
      mnemonicExpansion:
        '5 Lifecycle Phases: Detection, Investigation, Definition, Distribution, Operation | Mandatory API: SET, REMOVE, REPORT | Optional API: JUDGE/PREFERENCE, PROBE/ESTIMATE, BEST/PROPOSAL | 1:1 Non-Overlapping Scope',
    },
    diagramId: 'lifecycle-raci',
    branches: [
      {
        id: 'b6-lifecycle',
        stageId: 'stage-6',
        title: 'The 5-Phase Intent Lifecycle (D-I-D-D-O)',
        subtitle: 'Exactly 1 Owner & 1 Handler per intent object — cyclic assurance loop',
        specRefs: ['IG1253 §8 Fig 8-1'],
        firstPrinciples:
          'Every distinct intent object has EXACTLY ONE Owner (sole party allowed to create/modify/remove it) and EXACTLY ONE Handler (cannot modify it, may reject it, must fulfill & report if accepted).',
        whyItExists:
          'Prevents split-brain edits and turns intent fulfillment into a continuous closed-loop lifecycle rather than a fire-and-forget API call.',
        originHistory: [
          { year: '2022', actor: 'IG1253 §8', event: 'Formalized the 5-phase cyclic lifecycle connecting Owner Detection through Handler Operation and Push Reporting.' },
        ],
        keyTakeaways: [
          'Phase 1 — Detection (Owner): Identifies need to create/modify/remove intent based on terminal goals or incoming intent reports.',
          'Phase 2 — Investigation (Owner + Handler): (a) Discover handlers via Registry, (b) Run feasibility checks / negotiation (may cascade probes downstream or use predictive models/digital twins).',
          'Phase 3 — Definition (Owner): Formulates and creates the formal intent object using Detection + Investigation inputs.',
          'Phase 4 — Distribution (Owner → Handler): Sends intent; Handler accepts (enters Operation) or rejects (returns report with rejection reason, ending lifecycle & cycling Owner back to Detection).',
          'Phase 5 — Operation (Handler → Owner): Incorporates intent into active pool, continuously defends against deviations, pushes Intent Reports back to Owner’s Detection phase.',
          'Acceptance Criteria (IG1230 §6.5.1): Handler accepts ONLY if (1) parseable format, (2) understood semantics within its scope, (3) feasible with available means.',
        ],
        feynmanAnalogy:
          'DIDDO is like launching a satellite mission: Detect need → Investigate orbit feasibility → Define flight plan → Distribute launch command (Go/No-Go) → Operate & beam telemetry back.',
        mnemonicHook: 'D-I-D-D-O (Detect, Investigate, Define, Distribute, Operate).',
      },
      {
        id: 'b6-raci',
        stageId: 'stage-6',
        title: 'RACI Matrix & The Legal Accountability Rule',
        subtitle: 'Who holds R, C, I across all 13 lifecycle tasks — and why A is NEVER a machine',
        specRefs: ['IG1253 §9 Tables 1–2'],
        firstPrinciples:
          'In RACI (Responsible, Accountable, Consulted, Informed), Accountable (A) carries legal liability — so ONLY legal persons (corporations) or humans can hold A. Autonomous systems hold R in normal operation, never A!',
        whyItExists:
          'Clarifies exact ownership of every single task (especially tricky handoffs like Feasibility Assessment & Accept Intent where the Handler is R, not the Owner!).',
        originHistory: [
          { year: '2022', actor: 'IG1253 §9', event: 'Published Table 1 (13 operational lifecycle tasks) and Table 2 (Capability Management RACI) excluding A from technical columns.' },
        ],
        keyTakeaways: [
          'Accountability Rule: Service Provider is Accountable for internal intent & accepted external intent; Beneficiaries (customers, shareholders, regulators) are Accountable for external intent they own. Machines are NEVER Accountable.',
          'Owner is R for: Monitor ops state (handlers/infra), Identify need to change intent, Investigate intent options, Decide intent details (Definition — Owner ONLY!), Select intent handler, Communicate intent.',
          'Handler is R for: Feasibility assessment (Investigation!), Register capability profile (Distribution!), Assess & accept intent (Distribution!), AND ALL 5 Operation tasks (Monitor infra, Detect deviations, Plan action, Execute action plan, Report handling status).',
          'Humans are C (Consulted) in ONLY 2 specific tasks during normal operation: "Identify the need to change intent" (Detection) and "Plan action" (Operation — via escalation/approval). On exceptional failure, R shifts back to humans.',
          'Registry ("Other management functions"): Informed (I) on Register capability profile; Consulted (C) on Select intent handler.',
        ],
        feynmanAnalogy:
          'In a hospital surgery, the Owner (Primary Doctor) is Responsible for diagnosing & picking a Surgeon; the Handler (Surgeon) is Responsible for feasibility check, accepting the case, operating, and reporting post-op status; the Hospital Board holds legal Accountability.',
        mnemonicHook: 'Handler R Traps: Feasibility + Register + Accept + ALL 5 Operation tasks! Humans C = ONLY Identify Need & Plan Action.',
      },
      {
        id: 'b6-interface',
        stageId: 'stage-6',
        title: 'Intent Interface (TMF921): 3 Mandatory vs 3 Optional Pairs',
        subtitle: 'Intent Handling Management Service (3GPP MnS style) & Push Reporting',
        specRefs: ['IG1253 §7.2, §10', 'IG1253D §2'],
        firstPrinciples:
          'The Intent Interface is 100% DOMAIN-INDEPENDENT — it never has methods like `configureSlice()` or `tuneAntenna()`. It exclusively manages intent object lifecycles; all domain semantics live INSIDE the RDF payload.',
        whyItExists:
          'One single API (`TMF921`) works identically at I1, I2, I3, F1, F2, and F3 across every telecom domain and industry.',
        originHistory: [
          { year: '2021–2022', actor: '3GPP TR 28.812 & TM Forum IG1253C', event: 'Modeled Intent Interface as an Intent Handling MnS (Producer = Handler, Consumer = Owner).' },
          { year: 'Mar 2023', actor: 'TM Forum TMF921 v4/v5', event: 'Standardized REST/Open API realization of the Intent Management Interface.' },
        ],
        keyTakeaways: [
          'Producer = Intent Handler | Consumer = Intent Owner (never both for the same intent object).',
          '3 Mandatory Procedures (MUST be supported by every IMF): SET (create or modify intent → initial accept/reject report), REMOVE (retire intent → final report), REPORT (PUSH-based from Handler to Owner per reporting expectations).',
          '3 Optional Negotiation Procedures (require predictive ML / digital twins; advertised in Capability Profile):',
          '  • PROBE / ESTIMATE (Investigation phase): Dry-run — estimate outcome without touching live network.',
          '  • BEST / PROPOSAL (Investigation or Operation): Ask handler for the strongest/most ambitious intent configuration it can handle.',
          '  • JUDGE / PREFERENCE (Operation phase): Handler asks Owner to pick among alternative projected outcomes when priorities aren’t explicit.',
          'Why Push Reporting (not Pull)? Only the Handler has real-time visibility to detect degradation immediately.',
        ],
        feynmanAnalogy:
          'Mandatory = Place Order (SET), Cancel Order (REMOVE), Delivery Alerts (REPORT). Optional = Ask Price Quote (PROBE/ESTIMATE), Ask "What’s the fastest option you can do?" (BEST/PROPOSAL), Chef asks "Out of salmon — prefer trout or cod?" (JUDGE/PREFERENCE).',
        mnemonicHook: 'Mandatory = S-R-R (Set, Remove, Report) | Optional = P-E, B-P, J-P (Probe/Estimate, Best/Proposal, Judge/Preference).',
      },
      {
        id: 'b6-scopes',
        stageId: 'stage-6',
        title: 'Intent Management Scopes: 1:1 Non-Overlapping Governance',
        subtitle: 'Horizontal & Vertical layering + Business/Service/Resource Scope Exemplars',
        specRefs: ['IG1253 §11', 'IG1253D §1, §4.4.2'],
        firstPrinciples:
          'An Intent Management Scope is the exact territory of resources, tasks, and processes over which ONE AND ONLY ONE IMF instance holds exclusive authority.',
        whyItExists:
          'If two Intent Managers both had write authority over the same radio cells without an intent interface between them, their closed loops would fight in endless oscillations.',
        originHistory: [
          { year: 'Nov 2021', actor: 'IG1253D v1.0.0', event: 'Defined 1:1 non-overlapping Scope governance and standardized 8 `imcp:Scope*` individuals.' },
        ],
        keyTakeaways: [
          '3 Golden Scope Rules: (1) 1:1 Correspondence per scope (one IMF instance owns it, though one IMF may cover multiple distinct scopes), (2) Strict NON-OVERLAP across IMFs, (3) Single Point of Contact / Isolation (external IMFs MUST issue intents — never reach inside another IMF’s scope directly).',
          'Horizontal vs Vertical Range: Horizontal = sibling domains on same layer (Cloud, Transport, RAN); Vertical = nested sub-domains forming inter-layer closed loops.',
          'Partial Coverage Allowed: Not every legacy domain needs to be intent-aware.',
          '8 Standardized Scope Instances in IG1253D §4.4.2: Business (`ScopeContractNegotiation`, `ScopeOrderManagement`, `ScopeRegulatoryPolicies`, `ScopeOperatorPolicies`), Service (`ScopeService`), Resource (`ScopeSliceManagment`, `ScopeTransport`, `ScopeRadio` — plus Core & NF Management in prose §1.2.3).',
        ],
        feynmanAnalogy:
          'Air Traffic Control sectors: every cubic mile of sky belongs to EXACTLY ONE controller (1:1 non-overlapping). Neighboring controllers hand off flights at the border (Intent Interface), never grabbing each other’s radar screens.',
        mnemonicHook: '8 `imcp:` Scopes = 4 Biz (Contract, Order, Regulatory, Operator) + 1 Svc (Service) + 3 Res (Slice, Transport, Radio).',
      },
      {
        id: 'b6-registry',
        stageId: 'stage-6',
        title: 'Intent Manager Capability Profiles (`imcp:`) & SPARQL Registry',
        subtitle: '4 Capability Dimensions, 16 RDF Properties & Registration/Discovery',
        specRefs: ['IG1253 §12', 'IG1253D §2–4'],
        firstPrinciples:
          'Before an Owner can talk to a Handler, it must discover 4 things: (1) Scope & address, (2) Supported LCM roles & optional interface procedures, (3) Supported RDF notations (TURTLE, RDF/XML, JSON-LD), and (4) Supported Model Federation (exact versions + full vs partial artifact lists!).',
        whyItExists:
          'Enables dynamic zero-touch plug-and-play: when a Handler installs a new ML model or policy, it updates its Profile in the Registry and Owners automatically discover its new skills via SPARQL!',
        originHistory: [
          { year: 'Nov 2021', actor: 'IG1253D Appendix A', event: 'Published the `imcp:` RDF/RDFS vocabulary (2 classes, 8 scopes, 16 properties) with SPARQL discovery.' },
        ],
        keyTakeaways: [
          '2 Registry Interfaces: Registration Interface (IMFs dynamically upload/update profiles) & Discovery Interface (Owners & Handlers query RDF profiles using SPARQL!).',
          '2 Core `imcp:` Classes: `imcp:IntentManagerProfile` and `imcp:IntentManagementScope` (spelled `IntentManagemetScope` in §4.4.1 heading).',
          'Full vs Partial Model Support (Critical Nuance!): `imcp:supportedModel` (and Role-specific `supportedModelHandler` / `supportedModelOwner`) assumes ALL artifacts supported EXCEPT those excluded via `imcp:notSupportedModelArtifact`. By contrast, `imcp:partiallySupportedModel` (`*Hander` / `*Owner`) assumes artifacts are UNSUPPORTED unless explicitly whitelisted via `imcp:supportedModelArtifact`!',
          'Key Properties: `imcp:managerAddress`, `imcp:hasIntentManagementScope`, `imcp:hasScopeDifferentiation` (e.g. geographic region), `imcp:canTakeLCMrole` (`imo:intentOwner` / `imo:intentHandler`), `imcp:supportedNotation`, `imcp:supportedInterfaceProcedure`, `imcp:interfaceVersion`.',
        ],
        feynmanAnalogy:
          '`supportedModel` is a buffet with an allergen blacklist (`notSupportedModelArtifact`: "everything except peanuts"). `partiallySupportedModel` is an à-la-carte whitelist (`supportedModelArtifact`: "ONLY these 4 KPIs").',
        mnemonicHook: 'Full Model = Blacklist (`notSupportedModelArtifact`) | Partial Model = Whitelist (`supportedModelArtifact`) | Query = SPARQL.',
        codeOrFormula: {
          title: 'IG1253D Capability Profile Pattern (Turtle)',
          language: 'turtle',
          content: `ex:SliceManagerProfile a imcp:IntentManagerProfile ;
  imcp:managerAddress "https://operator.com/Core/SliceMgmt/IM/" ;
  imcp:hasIntentManagementScope [
    a imcp:ScopeSliceManagment ;
    imcp:hasScopeDifferentiation [ ope:region ope:NorthEast ]
  ] ;
  imcp:canTakeLCMrole imo:intentOwner, imo:intentHandler ;
  imcp:supportedNotation [ a iio:TURTLEnotation ; imcp:notationVersion "1.0" ] ;
  imcp:supportedInterfaceProcedure [ a iio:SetProcedure ; imcp:interfaceVersion "1.1" ] ,
                                   [ a iio:BestProcedure ; imcp:interfaceVersion "1.0" ] ;
  imcp:supportedModel [
    a imo:IntentExtensionModel ;
    imo:modelReference "https://sdo2.com/SliceIntent/2021/12/" ;
    imcp:notSupportedModelArtifact "https://sdo2.com/SliceIntent/2021/12/SliceLatency"
  ] ;
  imcp:partiallySupportedModel [
    a imo:IntentExtensionModel ;
    imo:modelReference "http://sdo1.org/Metrics/v2" ;
    imcp:supportedModelArtifact "http://sdo1.org/Metrics/v2/SliceKPI/Latency"
  ] .`,
        },
      },
    ],
  },

  {
    id: 'stage-7',
    index: 7,
    dayNumber: 3,
    title: 'Semantic Knowledge Modeling, RDF/Turtle & TIO Federation',
    shortTitle: '7. RDF & TIO Ontology',
    tagline: 'Why RDF/OWL beats UML for Intent, reading Turtle triples, Model Federation & TIO Release 3 (v3.6.0)',
    specs: ['IG1253', 'TR292'],
    color: 'teal',
    mapPosition: { x: 510, y: 490 },
    firstPrinciplesHook:
      'Why didn’t TM Forum just use JSON, YAML, or UML for Intent? Because JSON and UML are built for human programmers to hard-code software — whereas Intent must be a machine-reasoned KNOWLEDGE GRAPH federated across dozens of SDOs without a central committee!',
    problemBefore:
      'A single monolithic UML/YANG schema for every telecom domain (5G RAN, Core, Fiber, Cloud, Billing, Regulatory) would be impossibly huge, slow to govern, and trapped in a Closed World Assumption where direct inference fails.',
    breakthroughIdea:
      'Adopt a Hybrid Architecture: UML for API transport envelopes, W3C RDF/RDFS/OWL (serialized in human-readable Turtle) for Intent Knowledge Graphs! Organize vocabularies as a Decentralized Model Federation under TM Forum Intent Ontology (TIO v3.6.0) using globally unique IRIs.',
    memoryAnchor: {
      palaceRoom: 'Room 8 — The Semantic Web Library & 3-Layer Federation Cake',
      palaceVisual:
        'Inside a cosmic library, glowing 3-node arrows (Subject → Predicate → Object) snap together in Turtle syntax (`a`, `;`, `,`, `.`). On the center table sits a 3-tier Federation Cake: Bottom Tier = Base Ontology (`TR292A–I` + RDF/RDFS/W3C Time), Middle Mandatory Tier = Intent Common Model (`TR290A/B/V`), Top Wild-West Tier = Optional Extension & Info Models (`TR291x`, 3GPP, Vendor).',
      feynmanAnalogy:
        'UML is a blueprint for pouring concrete (Closed World: anything not drawn is forbidden). RDF/OWL is Wikipedia for machines (Open World: anyone can link new facts globally using URLs/IRIs, and a reasoner deduces new truths automatically).',
      mnemonicCode: 'S-P-O + a ; , . + B-C-E Cake',
      mnemonicExpansion:
        'RDF Triple: Subject-Predicate-Object | Turtle shortcuts: `a` (rdf:type), `;` (same subject), `,` (same subject+predicate), `.` (end) | Federation: Base (`TR292`) → Common (`TR290` mandatory) → Extensions (`TR291x`/SDO)',
    },
    diagramId: 'rdf-federation',
    branches: [
      {
        id: 'b7-uml-vs-owl',
        stageId: 'stage-7',
        title: '9 Modeling Requirements & UML vs RDF/OWL Hybrid Proposal',
        subtitle: 'Closed World (Constructional) vs Open World (Representational) semantics',
        specRefs: ['IG1253 §13.3–13.4 Fig 13-1/13-2'],
        firstPrinciples:
          'UML and OWL look superficially similar (both have classes and properties), yet they have OPPOSITE philosophical foundations — making lossless translation between them mathematically impossible!',
        whyItExists:
          'Explains why TM Forum’s Proposal 1 uses UML and RDF side-by-side natively instead of converting one to the other.',
        originHistory: [
          { year: '2008', actor: 'Kiko & Atkinson', event: 'Proved semantic incompatibility between UML (closed-world constructional) and OWL (open-world representational).' },
          { year: '2022', actor: 'IG1253 §13.4.3', event: 'Adopted Proposal 1 (UML for API/architecture, RDF for intent payload semantics) and Proposal 2 (Model Federation via Global IRIs).' },
        ],
        keyTakeaways: [
          '9 Modeling Requirements (§13.3): (1) Intent is knowledge, (2) Ambiguity-free semantics, (3) Domain awareness + independence, (4) Semantics for automated inference, (5) Knowledge base & efficient SPARQL query, (6) Efficient serialization (TURTLE, RDF/XML, JSON-LD), (7) Human oversight, (8) Industry competence, (9) Open W3C standards.',
          'UML: Constructional (constrains legal software states), Closed World Assumption (unwritten = false/forbidden), standardized visual boxes + XMI, MOF + OCL.',
          'RDF/OWL: Representational (describes partial knowledge & INFERS new facts), Open World Assumption (unwritten = unknown), global IRIs, SPARQL queries, TURTLE/RDF-XML/JSON-LD.',
          'Hybrid Proposal 1: Use UML for system architecture & Intent API envelope (`intent` string payload in TMF921); use RDF natively for Intent & Intent Report vocabulary and semantics — NO translation!',
        ],
        feynmanAnalogy:
          'UML is a strict bouncer with a fixed guest list (not on list = rejected). RDF/OWL is a detective’s evidence board (new clues from anywhere in the world can be pinned on at any time without breaking old facts).',
        mnemonicHook: 'UML = Closed + Constructional (API Envelope) | RDF/OWL = Open + Representational (Intent Graph).',
        comparisonTable: {
          headers: ['Dimension', 'UML (+ OCL / XMI)', 'RDF / RDFS / OWL (+ Turtle)'],
          rows: [
            { label: 'Core Purpose', values: ['Constructional (build software)', 'Representational (knowledge & inference)'] },
            { label: 'World Assumption', values: ['Closed World (complete model)', 'Open World (partial, extensible knowledge)'] },
            { label: 'Query & Serialization', values: ['XMI + standard graphical diagrams', 'SPARQL + TURTLE / RDF-XML / JSON-LD'] },
            { label: 'Role in TM Forum AN', values: ['System architecture & TMF921 API shell', 'Intent & Intent Report graph payloads'] },
          ],
        },
      },
      {
        id: 'b7-turtle',
        stageId: 'stage-7',
        title: 'Mastering RDF/RDFS/OWL & Reading Turtle in 3 Minutes',
        subtitle: 'Triples, IRIs, Prefixes, Blank Nodes (`_:x`, `[...]`), `;`, `,`, and Domain/Range',
        specRefs: ['IG1253 Appendix A (§19)'],
        firstPrinciples:
          'Every complex 100-line TM Forum intent document is literally just a pile of tiny 3-word sentences: `SUBJECT  PREDICATE  OBJECT .` Statement order does not even matter!',
        whyItExists:
          'Once you can fluently read Turtle syntax, every single spec in IG1253A, IG1253D, TR290B, and TR292 becomes crystal-clear plain English.',
        originHistory: [
          { year: '2014', actor: 'W3C RDF 1.1', event: 'Standardized Turtle (Terse RDF Triple Language) alongside RDF/XML and JSON-LD.' },
          { year: '2022', actor: 'IG1253 Appendix A', event: 'Provided the official telecom engineer’s primer to Turtle, blank nodes, and Domain/Range inference.' },
        ],
        keyTakeaways: [
          'Triples: `SUBJECT PREDICATE OBJECT .` (Classes start UpperCase; predicates/properties start lowerCase).',
          '4 Magic Punctuation Marks: `a` = shorthand for `rdf:type`; `;` = Predicate List (keep same Subject); `,` = Object List (keep same Subject AND Predicate); `.` = end statement.',
          '4 Kinds of Objects: (1) Global IRI/URI resource (`icm:Intent`), (2) Typed Literal (`"10ms"^^quan:quantity`, `"1"^^xsd:positiveInteger`), (3) Labeled Blank Node (`_:slice` — placeholder variable!), (4) Unlabeled Blank Node (`[ a icm:Expectation ; ... ]` — inline anonymous node).',
          'Domain & Range Inference (§19.8): `rdfs:domain` tells a reasoner the Subject’s class (`icm:hasExpectation` → Subject is `icm:Intent`); `rdfs:range` tells it the Object’s class (`icm:Expectation`), though specific subclasses must still be stated explicitly.',
        ],
        feynmanAnalogy:
          'Turtle punctuation works just like English grammar: `;` says "and it also has…", `,` says "and also…", `a` says "is a", and `[ ... ]` is a sticky note describing an unnamed thing right inline.',
        mnemonicHook: 'a = is-a | ; = same Subject | , = same Subject+Verb | _:x = named placeholder | [...] = inline sticky note.',
        codeOrFormula: {
          title: 'Turtle Cheat Sheet — Every Symbol in 8 Lines',
          language: 'turtle',
          content: `@prefix icm: <http://tio.models.tmforum.org/tio/v3.6.0/IntentCommonModel/> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ex:Intent1 a icm:Intent ;                     # 'a' = rdf:type | ';' = same Subject (ex:Intent1)
  icm:hasExpectation ex:E1, ex:E2 ;           # ',' = Object list (same Subject & Predicate)
  icm:hasExpectation [                        # '[' = unlabeled inline blank node
    a icm:DeliveryExpectation ;
    icm:target _:slice                        # '_:slice' = labeled placeholder variable
  ] .                                         # '.' = end of statement`,
        },
      },
      {
        id: 'b7-federation',
        stageId: 'stage-7',
        title: 'Model Federation, Lean Governance, Proxy URIs & 3GPP Mapping',
        subtitle: 'Intersection Rule on TMF921, 3 Extension Rules, Constructed IRIs (TS 32.158) & 3GPP TS 28.312',
        specRefs: ['IG1253 §14, §21', 'TR292 §2.1'],
        firstPrinciples:
          'Instead of one giant committee governing every telecom KPI on Earth, Model Federation lets ANY SDO, vendor, or CSP publish independent ontology modules that snap cleanly onto the ONE mandatory Intent Common Model.',
        whyItExists:
          'Eliminates standardization bottlenecks while preserving 100% machine-readable interoperability across industries (telecom, IoT, manufacturing, utilities).',
        originHistory: [
          { year: '2022', actor: 'IG1253 §14 & §21', event: 'Established 3-layer federation, 3GPP TS 32.158 Proxy URI construction, and 3GPP TS 28.312 expectation mapping.' },
          { year: 'Jul 2024', actor: 'TR292 v3.6.0 §2.1', event: 'Codified the TMF921 Intersection Rule and co-design mandate (every expectation model MUST co-define its report vocabulary).' },
        ],
        keyTakeaways: [
          '3 Federation Layers: (1) Base Foundation (RDF/RDFS/OWL, XSD, W3C Time, TR292 Base Ontology), (2) Intent Common Model (`TR290` — ONLY mandatory root model), (3) Intent Extension Models (`TR291x`/SDO — subclass ICM) & Intent Information Models (KPIs/Catalogs/Inventories — NOT subclassed from ICM).',
          'Lean Governance: NO TM Forum approval needed for extension models! Just obey 3 Rules (§14.3): (1) Build against ICM, (2) Contribute cross-domain terms upstream instead of siloing, (3) NEVER introduce imperative HOW artifacts.',
          'TMF921 Intersection Rule (TR292 §2.1): Communicating IMFs MUST restrict payloads to the INTERSECTION of their mutually supported ontologies (checked via Capability Profiles).',
          'Co-Design Rule (TR292 §2): Never add an intent expression class without defining its matching Intent Report vocabulary.',
          'Proxy URI for Legacy DNs (3GPP TS 32.158): 3 parts = `[Admin Domain] + [Target System Path] + [Local LDN]` (plus W3C Selectors & RDB2RDF for dynamic/relational data).',
          '3GPP TS 28.312 Mapping (IG1253 Table 3): `icm:target` ↔ `expectationObject.ObjectInstance`; `icm:propertyParams` ↔ `expectationTargets + expectationContexts`; `icm:deliveryParams` ↔ `expectationObject.objectType + ObjectContexts`.',
        ],
        feynmanAnalogy:
          'Model Federation is USB-C: everyone agrees on ONE small mandatory connector (`TR290`), and then Apple, 3GPP, Ericsson, or a factory can plug in any specialized peripheral (`TR291x` extensions) without asking permission.',
        mnemonicHook: 'Mandatory = ICM (`TR290`) ONLY | Rule = Intersection on TMF921 + Co-design Reports | Proxy URI = Domain + System + LDN.',
      },
      {
        id: 'b7-tio-r3',
        stageId: 'stage-7',
        title: 'TM Forum Intent Ontology (TIO v3.6.0): All 23 Specs & Versioning',
        subtitle: 'Synchronized `<major>.<minor>.<admin>` versioning across TR292, TR290 & TR291 series',
        specRefs: ['TR292 §2.2, §3'],
        firstPrinciples:
          'TIO Release 3 (v3.6.0) is the complete modular ontology suite powering modern TM Forum Intent-Based Operations — cleanly partitioned into Base Ontology (`TR292x`), Common Model (`TR290x`), and Extension Models (`TR291x`).',
        whyItExists:
          'Guarantees that any two documents sharing the same `<major>.<minor>` (e.g. `3.6.x`) are 100% mutually consistent and compatible.',
        originHistory: [
          { year: 'Mar 2022', actor: 'TIO v1/v2', event: 'Initial TR290/291/292 beta releases replacing IG1253A/B.' },
          { year: 'Jul 2024', actor: 'TR292 v3.6.0 (GA)', event: 'Published 23 synchronized TIO Release 3 specifications with strict synchronized stepping.' },
        ],
        keyTakeaways: [
          'Versioning (`<major>.<minor>.<admin>`): Major = breaking concept/feature boundary; Minor = compatible concepts (vocabulary may be added/removed); Admin = typos/clarifications ONLY (zero vocabulary changes).',
          'Synchronized Release Stepping: Every major or minor TIO release bumps ALL TIO documents to the exact same version (even unchanged ones!) so `3.6.x` guarantees compatibility.',
          'Overview (2): `TR292` (TIO Overview), `TR292R` (References).',
          'Base Ontology (10): `TR292A` (Elements), `TR292B` (State Machines), `TR292C` (Functions), `TR292D` (Quantity), `TR292E` (Logical Ops), `TR292F` (Set Ops), `TR292G` (Metrics & Observations), `TR292H` (Math Functions), `TR292I` (Security Ontology), `TR299` (Intent Specification rules).',
          'Intent Common Model (4): `TR290` (Intro), `TR290A` (Part 1: Intent Expression), `TR290B` (Part 2: Intent Reporting), `TR290V` (Combined Vocabulary Reference).',
          'TIO Release 3 Extension Models (7): `TR291` (Overview), `TR291A` (Validity), `TR291B` (Probing), `TR291C` (Proposal of Best Intent), `TR291G` (Preference of Handling Outcomes), `TR291H` (Intent Guarantee), `TR291I` (Utility). (Note: D–F not yet updated to R3.)',
        ],
        feynmanAnalogy:
          'Synchronized release stepping is like releasing an entire orchestra’s sheet music as "Edition 3.6" together — even if the triangle part didn’t change, every musician opens "3.6" knowing all parts harmonize.',
        mnemonicHook: '292 = Base (A–I + 299) | 290 = Common (A-Expr, B-Report, V-Vocab) | 291 = Extensions (A,B,C,G,H,I).',
      },
      {
        id: 'b7-imo-vocab',
        stageId: 'stage-7',
        title: 'Intent Management Base Vocabulary (`imo:` Appendix A)',
        subtitle: 'All 12 foundational classes & properties in TR292 / TR292A',
        specRefs: ['TR292 §5 / Appendix A'],
        firstPrinciples:
          'TR292 Appendix A defines the 12 atomic `imo:` terms that glue together TIO models, Intent Managers, Lifecycle Roles (`Owner` vs `Handler`), and Associated Values.',
        whyItExists:
          'Provides exact class vs property distinctions (notice UpperCase `imo:Owner` Class vs lowerCase `imo:owner` Property!).',
        originHistory: [
          { year: '2024', actor: 'TR292 v3.6.0 Appendix A', event: 'Cataloged the 12 core `imo:` terms under `http://tio.models.tmforum.org/tio/v3.6.0/IntentManagmentOntology/`.' },
        ],
        keyTakeaways: [
          'Model Hierarchy (`imo:TIOmodel` root): 3 subclasses — `imo:BaseOntologyModel`, `imo:IntentCommonModel`, `imo:IntentExtensionModel`.',
          'Manager & Role Classes: `imo:IntentManager` (an IMF), `imo:LCMrole` (base lifecycle role class) with 2 subclasses: `imo:Owner` and `imo:Handler`.',
          'Assignment Properties (lowerCase!): `imo:owner` (range: `imo:IntentManager` — links an intent/report to its Owner IMF) and `imo:handler` (range: `imo:IntentManager` — links to its Handler IMF).',
          'Associated Value Metadata Properties: `imo:associatedValueType` (domain `rdfs:Class` — defines type of associated value) and `imo:associatedValueCombination` (domain `rdfs:Class`, range `fun:Function` — combines multiple contributors).',
        ],
        feynmanAnalogy:
          'UpperCase `imo:Owner` is the JOB TITLE on a badge (Class); lowerCase `imo:owner` is the ARROW pointing from a specific contract to the person holding that job (Property).',
        mnemonicHook: '4 Models (`TIOmodel` → Base/Common/Ext) + 4 Role/IMF (`IntentManager`, `LCMrole`→`Owner`/`Handler`) + 2 Links (`owner`/`handler`) + 2 Value (`associatedValueType`/`Combination`) = 12!',
      },
    ],
  },

  {
    id: 'stage-8',
    index: 8,
    dayNumber: 3,
    title: 'Intent Modeling Deep Dive: 8 Expectations & Context',
    shortTitle: '8. Intent Modeling',
    tagline: 'Inside IG1253A: Anatomy of an Intent object, all 8 Expectation patterns, 5 Delivery subclasses & Context',
    specs: ['IG1253A', 'IG1253'],
    color: 'orange',
    mapPosition: { x: 310, y: 460 },
    firstPrinciplesHook:
      'Now that you know RDF & Turtle, how do you actually WRITE a real-world telecom Intent for a 5G manufacturing slice with two co-located apps, <10ms latency, single-tenant isolation, and hourly reporting?',
    problemBefore:
      'Without reusable Expectation building blocks, every use case invents ad-hoc schemas for latency thresholds, anti-sharing rules, datacenter placement, and connectivity.',
    breakthroughIdea:
      'IG1253A builds EVERY intent from just 4 core primitives: `Intent` → `hasExpectation` → `Expectation` (8 standard patterns, each with `target` + `params`) + optional non-binding `Context` — which then mirror-maps 1-to-1 into an `IntentReport`!',
    memoryAnchor: {
      palaceRoom: 'Room 9 — The Architect’s Blueprint Table (8 Crystal Stamps)',
      palaceVisual:
        'On a glowing drafting table sits a blueprint labeled `imm:Intent` owned by `imm:owner`. Around it are 8 luminous crystal stamps (the 8 Expectations) that stamp requirements onto `_:slice` and `_:app` placeholders — plus a translucent sticky note labeled `imm:Context` ("FYI only — never causes violation, never echoed in report!").',
      feynmanAnalogy:
        'Building a house order: (1) WHAT to build [Delivery], (2) State it must be in [Property], (3) Size/Speed limits [Min/Max Metric], (4) Which neighborhood [Allocation], (5) Garage attached to house [Coexistence], (6) No roommates [Sharing], (7) Driveway connecting them [Connection], (8) Weekly progress photos [Reporting] — plus a non-binding Context note ("we have a toddler").',
      mnemonicCode: 'D-P-M-A-C-S-C-R + SAPFS',
      mnemonicExpansion:
        '8 Expectation Patterns: Delivery, Property, Metrics (Min/Max), Allocation, Coexistence, Sharing, Connection, Reporting | 5 Delivery Subclasses: Service, Application, Product, Function, Slice',
    },
    diagramId: 'expectation-builder',
    branches: [
      {
        id: 'b8-anatomy',
        stageId: 'stage-8',
        title: 'Intent Object Anatomy: Intent, Owner, Expectation, Target & Params',
        subtitle: 'Core classes, blank-node placeholders & immutable URI versioning',
        specRefs: ['IG1253A §1–2.2'],
        firstPrinciples:
          'An intent object is a lightweight container (`imm:Intent`) linked via `imm:hasExpectation` to one or more `imm:Expectation` objects, each binding a `imm:target` to `imm:params`.',
        whyItExists:
          'Separating Target (`_:slice`) from Parameters (`kpi:latency 10`) lets multiple expectations point to the EXACT SAME yet-to-be-created resource via labeled blank nodes!',
        originHistory: [
          { year: 'May 2021', actor: 'IG1253A v1.0.0', event: 'Defined the foundational `imm:` Intent Modeling patterns later evolved into TIO `TR290A` (`icm:`).' },
        ],
        keyTakeaways: [
          '`imm:Intent`: Root class of all intent objects — NO subclasses (`rdfs:comment` used for optional human descriptions).',
          '`imm:owner`: Assigns the Intent Owner IMF to which intent reports MUST be sent (note prose §2.2.1 briefly calls it `imm:creator` before formally defining `imm:owner`).',
          '4 Expectation Primitives: `imm:Expectation` (root class), `imm:hasExpectation` (Intent → Expectation), `imm:target` (resource/placeholder `_:slice`), `imm:params` (goals, thresholds, constraints).',
          'Blank-Node Placeholder Magic: In the intent, `_:slice` means "whatever concrete slice you create/select". In the report, the handler replaces `_:slice` with the real inventory IRI `inv:slice012345`!',
          'Immutable URI Versioning (§1): Published ontology URIs embed their publication date and are IMMUTABLE — changes require a brand-new URI.',
        ],
        feynmanAnalogy:
          'A blank node `_:slice` is like writing "TBD — Room X" across three clauses of a hotel contract; once checked in, the hotel stamps "Room 402" (`inv:slice012345`) onto the receipt.',
        mnemonicHook: 'Intent → hasExpectation → (target + params) | Blank Node `_:x` becomes real `inv:id` in Report!',
      },
      {
        id: 'b8-deliv-prop-met',
        stageId: 'stage-8',
        title: 'Expectations 1–3: Delivery (5 Subclasses), Property & Min/Max Metrics',
        subtitle: 'What to deliver, discrete states (`imm:oneOff`), and quantitative KPI bounds',
        specRefs: ['IG1253A §2.3.1–2.3.3'],
        firstPrinciples:
          'These first 3 patterns answer the foundational triad of any telecom service: (1) What asset must exist? (2) What state must it be in? (3) What KPI thresholds must it hold?',
        whyItExists:
          'Covers functional delivery, discrete state compliance, and continuous SLA metric bounds with clean semantics.',
        originHistory: [
          { year: '2021', actor: 'IG1253A §2.3.1–2.3.3', event: 'Introduced 5 readability subclasses of `DeliveryExpectation`, `PropertyExpectation` with `imm:oneOff`, and `MinMetricExpectation`/`MaxMetricExpectation`.' },
        ],
        keyTakeaways: [
          'Pattern 1 — `imm:DeliveryExpectation`: Points to catalog assets to deliver. Has 5 readability subclasses: `ServiceExpectation`, `ApplicationExpectation`, `ProductExpectation`, `FunctionExpectation`, `SliceExpectation` (SAPFS).',
          'Pattern 2 — `imm:PropertyExpectation`: Instance property MUST equal an exact value OR one of a set via `imm:oneOff` (e.g., `tel:deploymentState [ a imm:oneOff rdf:value tel:up, tel:available ]`); otherwise violated.',
          'Pattern 3 — Metrics-Based Requirements: `imm:MinMetricExpectation` (floor — exceeding is OK, e.g., throughput ≥ 4, availability ≥ 99.999%, subscribers ≥ 1000) & `imm:MaxMetricExpectation` (ceiling — staying below is OK, e.g., latency ≤ 25ms, packetLoss ≤ 0.0001).',
        ],
        feynmanAnalogy:
          'Ordering a car: Delivery = "a Sedan", Property = "color is oneOf [Black, Silver]", MinMetric = "range ≥ 500km", MaxMetric = "0-100 km/h ≤ 6s".',
        mnemonicHook: '5 Delivery Subclasses = S-A-P-F-S (Service, App, Product, Function, Slice).',
      },
      {
        id: 'b8-alloc-coex-share',
        stageId: 'stage-8',
        title: 'Expectations 4–6: Allocation, Coexistence & Multi-Tenancy Sharing',
        subtitle: 'Placement sovereignty, relative co-location, and tenant isolation defaults',
        specRefs: ['IG1253A §2.3.4–2.3.6'],
        firstPrinciples:
          'Crucial Default Rule: By default, an autonomous handler has MAXIMUM FREEDOM to place workloads anywhere and share resources across tenants — these 3 expectations exist specifically to CONSTRAIN that freedom when needed!',
        whyItExists:
          'Handles data sovereignty laws ("keep in China"), low-latency app pairing ("same datacenter, I don’t care which one"), and strict enterprise security isolation.',
        originHistory: [
          { year: '2021', actor: 'IG1253A §2.3.4–2.3.6', event: 'Distinguished absolute Allocation vs relative Coexistence vs Sharing restrictions.' },
        ],
        keyTakeaways: [
          'Pattern 4 — `imm:AllocationExpectation`: Pins WHERE an instance must run — either geographically (`geo:country [ China ]`) or to a specific operator asset (`inv:dataCenter001`). Default if omitted = NO allocation restriction.',
          'Pattern 5 — `imm:CoexistanceExpectation` (exact PDF spelling: `Coexistance`!): Requires two instances (`_:service1` & `_:service2`) to share a common local environment (e.g. same DC) WITHOUT hard-coding which DC!',
          'Pattern 6 — `imm:SharingExpectation`: Restricts multi-tenancy/reuse (e.g., `tel:sharingRestriction tel:sameCustomer` or `tel:exclusiveInstance`). Default if omitted = SHARING IS ALLOWED!',
        ],
        feynmanAnalogy:
          'Allocation = "Book us in the Hilton Tokyo". Coexistence = "Put my kids’ room in the SAME hotel as mine, whichever hotel you pick". Sharing = "Private room only — no hostel roommates!" (Default = hostel allowed!).',
        mnemonicHook: 'Default = Free Placement & Free Sharing! Constrain via A-C-S (Allocate, Coexist, Share-restrict).',
      },
      {
        id: 'b8-conn-rep',
        stageId: 'stage-8',
        title: 'Expectations 7–8: Connection & Push Reporting Expectations',
        subtitle: 'Linking endpoints (with or without a slice) & eliminating polling',
        specRefs: ['IG1253A §2.3.7–2.3.8'],
        firstPrinciples:
          'Deployed services are useless in isolation, and owners are blind without telemetry — Patterns 7 & 8 wire services together and configure owner-controlled push reporting.',
        whyItExists:
          'Avoids wasteful polling loops and lets owners specify connectivity either abstractly (handler chooses transport) or explicitly bound to a target slice.',
        originHistory: [
          { year: '2021', actor: 'IG1253A §2.3.7–2.3.8', event: 'Defined `ConnectionExpectation` (also `ConnectivityExpectation` in §4) and `ReportingExpectation`.' },
        ],
        keyTakeaways: [
          'Pattern 7 — `imm:ConnectionExpectation` (used as `imm:ConnectivityExpectation` in §4): Connects endpoints of deployed instances (`tel:ConnectEndpointsOf [ _:service1, _:service2 ]`) and/or connects to the end user (`tel:ConnectEndpointToUser`). Can target an abstract `_:connection` (handler picks method) OR a specific `_:slice`!',
          'Pattern 8 — `imm:ReportingExpectation`: Defines push-reporting criteria targeting the intent itself (`imm:target ope:ApplicationIntent0001`), supporting periodic (`imm:regularReporting tim:hourly`) AND/OR event-based (`imm:eventReporting imm:intent_violation` / `imm:HandlingStateReached [ imm:degraded, imm:complient ]`).',
        ],
        feynmanAnalogy:
          'ConnectionExpectation says "connect my factory sensor app to my analytics app over the slice". ReportingExpectation says "text me every hour AND immediately if anything degrades".',
        mnemonicHook: 'Connection = Abstract `_:connection` OR bound `_:slice` | Reporting = Periodic + Event Push.',
      },
      {
        id: 'b8-context-mirror',
        stageId: 'stage-8',
        title: 'The `imm:Context` Class & IG1253A Mirror-Image Report Example',
        subtitle: 'Non-binding guidance vs binding expectations + full worked Intent↔Report pair',
        specRefs: ['IG1253A §2.4, §3–4'],
        firstPrinciples:
          'Sometimes you want to tell the AI helpful background info ("this is a VIP customer during Black Friday") WITHOUT making that info a pass/fail compliance condition. That is `imm:Context`!',
        whyItExists:
          'Guides prioritization and trade-off decisions cleanly without polluting compliance evaluations or bloating reports.',
        originHistory: [
          { year: '2021', actor: 'IG1253A §2.4 & §3–4', event: 'Defined non-binding `imm:Context` and the Mirror-Image `imm:IntentReport` pattern (later generalized in TR290B).' },
        ],
        keyTakeaways: [
          '`imm:Context` (via `imm:hasContext`): Optional, NON-BINDING background attached to an entire intent or individual expectations/targets/properties. NEVER evaluated for compliance/violation! NOT mirrored into IG1253A intent reports!',
          '4 Context Themes: Customer Context, Market Context, Geographical Context, Intent Context (related higher-level or sibling intents).',
          'IG1253A Mirror-Image Report Principle (§3–4): Every `imm:<X>Expectation` mirrors to `imm:<X>ExpectationReport`; blank nodes (`_:slice`, `_:app`) become real inventory IRIs (`inv:slice012345`, `inv:app12345678`); violated thresholds move into `imm:paramsViolated` (e.g. `tel:availability 98.761` vs required `99.999` → `imm:degraded`)!',
          'Report Metadata (IG1253A §3.3): `imm:baseIntent`, `imm:handlingStatus` (e.g. `DEGRADED`, `END`), `imm:reportSequenceNumber` (starts at 1), `imm:reportDate`, `imm:reportTime`.',
        ],
        feynmanAnalogy:
          'Context is the "FYI" cover note stapled to a contract — the judge helps interpret priorities using it, but you can’t be sued for violating an FYI note!',
        mnemonicHook: 'Context = Non-Binding FYI (Customer, Market, Geo, Intent) | IG1253A Report = Mirror Image + `paramsViolated`.',
      },
    ],
  },

  {
    id: 'stage-9',
    index: 9,
    dayNumber: 3,
    title: 'Intent Reporting & Closed-Loop Verification (TR290B v3.6.0)',
    shortTitle: '9. Intent Reporting',
    tagline: 'Production TIO v3.6.0 Reporting: Boolean results, Reporting Scope, Target Splitting, States & Observations',
    specs: ['TR290B', 'TR292', 'IG1253A'],
    color: 'fuchsia',
    mapPosition: { x: 140, y: 400 },
    firstPrinciplesHook:
      'An Intent without an Intent Report is an OPEN loop — you shouted into the dark! How does TIO Release 3 (`TR290B v3.6.0`) structure scalable, unambiguous, machine-readable Intent Reports without flooding the network with 100,000 resource IDs?',
    problemBefore:
      'Early report designs lacked strict scoping rules, struggled when 1 expectation targeted 50,000 cells (half compliant, half degraded), and blurred boolean evaluation results with lifecycle handling states.',
    breakthroughIdea:
      'TR290B v3.6.0 models every report as an exact evaluation tree (`icm:IntentReport` → `icm:resultFrom` → `ExpectationReport` → `ConditionReport`), enforces the IRI-Only Reporting Scope Rule, introduces `icm:TargetReport` with `targetCount` & dynamic Splitting, cleanly separates boolean `icm:result` from `imo:handlingState`/`imo:updateState`, and adds `met:Observation` telemetry!',
    memoryAnchor: {
      palaceRoom: 'Room 10 — The Crystal Control Tower & Mirror Tree',
      palaceVisual:
        'At the apex of the Citadel, a shimmering mirror tree reflects every Expectation & Condition with green `true` / red `false` lanterns (`icm:result`). A glowing stamp enforces "NO BLANK NODES IN SCOPE!". Below, a prism splits mixed targets into Compliant vs Degraded `TargetReport` branches, while a stopwatch (`t:Instant`), odometer (`reportNumber`), and KPI microscope (`met:Observation`) seal the closed loop!',
      feynmanAnalogy:
        'A TR290B Intent Report is an audited medical lab report: it tells you Pass/Fail (`icm:result` true/false), WHY (`icm:Reason`), exact timestamp (`t:Instant`), report # (`reportNumber`), patient status (`imo:StateCompliant` vs `StateDegraded`), what event triggered the test (`imo:event`), and actual lab numbers (`met:Observation`: `8ms`) — ONLY for the tests you ordered (Reporting Scope)!',
      mnemonicCode: 'R-A-R + No-Blanks + Split-Target + Obs',
      mnemonicExpansion:
        'Report Graph Triad: `icm:result` (boolean), `icm:about` (links to intent element), `icm:resultFrom` (child tree) | Rules: IRI-only Scope, TargetCount + Split, `imo:handlingState`/`updateState`, `met:Observation`',
    },
    diagramId: 'reporting-loop',
    branches: [
      {
        id: 'b9-graph-namespaces',
        stageId: 'stage-9',
        title: 'TR290B Report Graph Structure & All 12 Namespaces',
        subtitle: '`icm:IntentReport`, `icm:resultFrom`, `icm:about`, `icm:result` & TIO v3.6.0 prefixes',
        specRefs: ['TR290B §1–2 Table 1'],
        firstPrinciples:
          'TR290B v3.6.0 upgrades IG1253A’s early `imm:` draft into the production TIO v3.6.0 `icm:` ontology graph, mirroring the logical tree of expectations and conditions via `icm:resultFrom` and linking back to every intent node via `icm:about`.',
        whyItExists:
          'Enables automated root-cause tracing up the intent hierarchy: an Owner sees in 1 hop WHICH exact condition turned `false` and degraded which expectation.',
        originHistory: [
          { year: 'May 2021', actor: 'IG1253A v1.0.0', event: 'Used early `imm:` namespace and `imm:paramsViolated`.' },
          { year: 'Jul 2024', actor: 'TR290B v3.6.0 (GA)', event: 'Standardized production `icm:` / `imo:` / `log:` / `quan:` / `met:` / `t:` report graph across 12 prefixes.' },
        ],
        keyTakeaways: [
          'Tree Spine: `icm:IntentReport` —[`icm:resultFrom`]→ `icm:ExpectationReport` —[`icm:resultFrom`]→ `icm:ConditionReport` (and nested contributing `ConditionReport`s).',
          'Back-Pointer: `icm:about` links each report node directly to the exact intent element (`icm:Intent`, `icm:Expectation`, `log:Condition`) it evaluates.',
          'All 7 TM Forum v3.6.0 Prefixes: `icm:` (IntentCommonModel), `imo:` (IntentManagmentOntology), `log:` (LogicalOperators), `quan:` (QuantityOntology), `set:` (SetOperators), `fun:` (FunctionOntology), `met:` (MetricsAndObservations).',
          '5 W3C / Example Prefixes: `t:` (W3C Time Ontology in OWL), `rdf:`, `rdfs:`, `xsd:`, `ex:`.',
        ],
        feynmanAnalogy:
          '`icm:resultFrom` is the family tree of grades (Final Grade ← Subject Grades ← Exam Questions); `icm:about` is the hyperlink pointing each grade back to the exact exam question.',
        mnemonicHook: '7 TMF Prefixes = I-I-L-Q-S-F-M (`icm, imo, log, quan, set, fun, met`) + W3C (`t, rdf, rdfs, xsd`).',
      },
      {
        id: 'b9-scope-blanks',
        stageId: 'stage-9',
        title: 'Reporting Scope & The Strict "No Blank Nodes" Rule',
        subtitle: 'Controlling report size, the Root Exception, and IRI addressing',
        specRefs: ['TR290B §3–4'],
        firstPrinciples:
          'An intent can contain hundreds of expectations and conditions. The Owner controls EXACTLY what appears in reports via `icm:ReportingExpectation`’s `icm:target` container (`rdfs:member` elements).',
        whyItExists:
          'Prevents verbose telemetry storms while ensuring every reported node has a globally unambiguous identity (`icm:about`).',
        originHistory: [
          { year: 'Jul 2024', actor: 'TR290B v3.6.0 §3–4', event: 'Codified the strict Reporting Scope filter, the IntentReport root exception, and the No-Blank-Nodes rule.' },
        ],
        keyTakeaways: [
          'Reporting Scope Rule: Report SHALL ONLY contain explicit reports for intent elements listed as `rdfs:member` inside the `icm:ReportingExpectation`’s `icm:target` (`icm:Target`).',
          'Root Exception: `icm:IntentReport` itself is ALWAYS generated as the base — even if the `icm:Intent` is NOT listed in `icm:Target`!',
          'Hidden-Contributor Nuance: Overall `icm:IntentReport` `icm:result` still evaluates ALL expectations (including unreported ones!) — so an IntentReport can show `icm:result true` (e.g. an `anyOf` intent) even when the single reported `ex:ER1` has `icm:result false`!',
          'Strict No-Blank-Nodes Rule (§4): ONLY intent elements identified by an IRI/URI can be explicitly reported about. Blank nodes CANNOT receive individual expectation/condition reports!',
        ],
        feynmanAnalogy:
          'If you ask a mechanic "only report on my brakes", they STILL hand you an overall Safety Inspection Sheet (`IntentReport` root), and they can only label parts that actually have a serial number (IRI — never an anonymous blank node).',
        mnemonicHook: 'Scope = `rdfs:member` of `icm:Target` | Root ALWAYS present | NO Blank Nodes can be reported!',
      },
      {
        id: 'b9-eval-states',
        stageId: 'stage-9',
        title: 'Boolean `icm:result`, `icm:Reason`, Timestamp, Sequence & States',
        subtitle: 'Why `icm:result` is boolean while `imo:handlingState` holds `StateCompliant`/`StateDegraded`',
        specRefs: ['TR290B §6.1–6.3, §6.8.1'],
        firstPrinciples:
          'A favorite exam trap: in TR290B v3.6.0, compliance evaluation (`icm:result`) is a pure `xsd:boolean` (`true`/`false`), whereas `imo:StateCompliant` and `imo:StateDegraded` live on `imo:handlingState`!',
        whyItExists:
          'Cleanly separates instantaneous logical evaluation of an expression (`true`/`false`) from the Intent Management State Machine (`TR292B`) and update lifecycle.',
        originHistory: [
          { year: 'Jul 2024', actor: 'TR290B v3.6.0 §6.1–6.3', event: 'Integrated W3C Time `t:Instant`, `xsd:positiveInteger` sequence numbers, and `TR292B` handling/update state machines + `imo:event` triggers.' },
        ],
        keyTakeaways: [
          '`icm:result` (`xsd:boolean`): On IntentReport/ExpectationReport, `true` = compliant, `false` = non-compliant/degraded. On ConditionReport, pure boolean evaluation of the `log:Condition` (does NOT mean compliance on its own!).',
          '`icm:reason` → `icm:Reason`: Human-readable `rdf:label`/`rdf:comment` explaining `icm:result` (standardized catalog planned in future TIO updates).',
          '`icm:reportGenerated` → `t:Instant` (e.g. `t:inXSDDateTimeStamp`): Exact snapshot instant of the knowledge base.',
          '`icm:reportNumber` (`xsd:positiveInteger`): Starts at `1`, strictly increments per generated report. Gaps at one receiver are VALID (when multiple receivers/reporting expectations exist) — higher strictly means later!',
          'State Machines (`TR292B`): `imo:handlingState` (e.g., `imo:StateCompliant`, `imo:StateDegraded`) and `imo:updateState` (e.g., `imo:StateNoUpdate`). If a state machine hasn’t started yet, OMIT that property!',
          'Triggering Event (§6.8.1): `imo:event` states WHICH event triggered the report (e.g. `imo:Degrades`); multiple `imo:event` entries allowed if events fire together.',
        ],
        feynmanAnalogy:
          '`icm:result` is the thermometer reading (Fever: true/false). `imo:handlingState` is the patient chart status (Stable vs Degraded). `imo:event` is the nurse’s note ("Triggered by fever spike at 13:30").',
        mnemonicHook: '`icm:result` = boolean! `imo:handlingState` = StateCompliant/Degraded! Gaps in `reportNumber` = OK! Unstarted state machine = OMIT!',
      },
      {
        id: 'b9-target-split',
        stageId: 'stage-9',
        title: 'Target Reports, Unknown Targets & Dynamic Target Splitting',
        subtitle: 'Preventing report bloat with `icm:targetCount` and splitting mixed outcomes',
        specRefs: ['TR290B §6.4–6.8'],
        firstPrinciples:
          'Suppose a PropertyExpectation targets "all 10,000 5G cells in Metro Area" and 3 cells fail latency while 9,997 pass. How do you report that cleanly without dumping 10,000 IRIs or lying about the 3 failures?',
        whyItExists:
          'Solves real-world telecom scale: avoids bloating reports with dynamically matched resources while giving surgical visibility into degraded subsets.',
        originHistory: [
          { year: 'Jul 2024', actor: 'TR290B v3.6.0 §6.5', event: 'Specified explicit-only target enumeration, `icm:targetCount`, Unknown Target = non-compliant rule, and Target Report Splitting.' },
        ],
        keyTakeaways: [
          'Every `icm:ExpectationReport` has at least one `icm:targetReport` pointing to an `icm:TargetReport`.',
          'Unknown Target Rule (§6.4): If a target resource is unavailable/unknown, observations cannot be made → interpreted as NOT COMPLIANT (triggers degradation!).',
          'Anti-Bloat Rule (§6.5.1): `icm:TargetReport` does NOT re-run abstract selection functions and does NOT dump thousands of dynamically matched IDs. It explicitly lists ONLY resources that were explicitly enumerated in the intent, and reports total count via `icm:targetCount`!',
          'Target Report Splitting (§6.5.2): If ALL target members share the same outcome → 1 `ExpectationReport` + 1 `TargetReport`. If subsets DIFFER (some compliant, some non-compliant, or distinct per-resource KPI observations) → SPLIT into multiple `ExpectationReport`s each linked to a partial `TargetReport` (often single-member for KPIs)!',
          '3 Expectation Report Types: `icm:DeliveryExpectationReport` (result + dynamically selected targets + optional reason like pending vs failed), `icm:PropertyExpectationReport` (result + `resultFrom` ConditionReports), `icm:ReportingExpectationReport` (reports on reporting scope + `imo:event`).',
        ],
        feynmanAnalogy:
          'Instead of listing all 500 healthy passengers on a flight, the manifest says "498 passengers compliant (`targetCount: 498`)" and splits out a separate report for the 2 passengers whose bags are delayed.',
        mnemonicHook: 'Unknown Target = Non-Compliant! Dynamic Targets = `targetCount` (no bloat)! Mixed Outcomes = SPLIT ExpectationReport + TargetReport!',
      },
      {
        id: 'b9-observations',
        stageId: 'stage-9',
        title: 'Observation Reports (`met:Observation`), Context Reports & Extensions',
        subtitle: 'Upgrading from Basic pass/fail to measured KPIs with `ObservationReportingExpectation`',
        specRefs: ['TR290B §5, §7–8'],
        firstPrinciples:
          'Basic `icm:ReportingExpectation` tells you ONLY pass/fail (`icm:result true/false`). To see the ACTUAL measured value (`"8ms"^^quan:quantity`), the Owner asks for `icm:ObservationReportingExpectation`!',
        whyItExists:
          'Gives Owners fine-grained control over telemetry overhead: ask for lightweight boolean reports by default, or rich KPI observations when tuning/debugging.',
        originHistory: [
          { year: 'Jul 2024', actor: 'TR290B v3.6.0 §7–8 & TR292G', event: 'Standardized `icm:ObservationReportingExpectation`, `met:Observation`, `icm:ContextReport`, and `icm:Information`.' },
        ],
        keyTakeaways: [
          'Basic vs Observation Content: `icm:ReportingExpectation` → Basic Intent Report Content. `icm:ObservationReportingExpectation` (subclass) → Basic content PLUS `met:Observation` objects!',
          '4 `met:` Observation Terms (`TR292G`): `met:Observation` (class), `met:observed` (attaches Observation to the `ConditionReport` or `ExpectationReport` that used the KPI), `met:observedMetric` (which KPI/state), `rdf:value` (actual measured value, e.g. `"8ms"^^quan:quantity`).',
          'Extension Report Content (§8): `icm:ContextReport` (via `icm:contextReport` — note how TR290B v3.6.0 enables extension-model context reporting!) and `icm:Information` (via `icm:information` to attach extra metadata to any report element).',
        ],
        feynmanAnalogy:
          '`ReportingExpectation` = "Did I pass the speed test? (Yes)". `ObservationReportingExpectation` = "Yes — and your exact measured latency was 8ms!"',
        mnemonicHook: '`ObservationReportingExpectation` unlocks `met:observed` → `[ a met:Observation ; met:observedMetric ... ; rdf:value ... ]`!',
        codeOrFormula: {
          title: 'TR290B v3.6.0 Observation ConditionReport (Turtle)',
          language: 'turtle',
          content: `# Condition in Intent: Latency must be smaller than 10ms
ex:C1 a log:Condition ;
  quan:smaller ( ex:Latency1 "10ms"^^quan:quantity ) .

# Report with ObservationReportingExpectation:
ex:IR1 a icm:IntentReport ;
  icm:about ex:Intent1 ;
  icm:reportNumber "1"^^xsd:positiveInteger ;
  icm:reportGenerated [ t:inXSDDateTimeStamp "2023-02-06T13:30:10+01:00"^^xsd:dateTime ] ;
  imo:handlingState imo:StateCompliant ;
  imo:updateState imo:StateNoUpdate ;
  icm:result true ;
  icm:resultFrom ex:ER1 .

ex:CR1 a icm:ConditionReport ;
  icm:about ex:C1 ;
  icm:result true ;
  met:observed [
    a met:Observation ;
    met:observedMetric ex:latency ;
    rdf:value "8ms"^^quan:quantity
  ] .`,
        },
      },
    ],
  },
];
