import { SpecId, StageDefinition } from '../types';
import { STAGES_PART_1 } from './stagesPart1';
import { STAGES_PART_2 } from './stagesPart2';

export const STAGES: StageDefinition[] = [...STAGES_PART_1, ...STAGES_PART_2];

export interface SpecMeta {
  id: SpecId;
  version: string;
  title: string;
  pages: number;
  date: string;
  role: string;
  stages: string[];
}

export const SPEC_CATALOG: SpecMeta[] = [
  {
    id: 'IG1260',
    version: 'v5.0.0',
    title: 'Autonomous Networks Project Deliverables Guide',
    pages: 35,
    date: 'Mar 2025',
    role: 'Master blueprint, 7 workstreams, 67-signatory Manifesto & L4 (2025–2030) roadmap',
    stages: ['stage-0', 'stage-4'],
  },
  {
    id: 'IG1218',
    version: 'v3.0.0',
    title: 'Autonomous Networks Business Requirements and Framework',
    pages: 38,
    date: 'May 2024',
    role: 'Zero-X / Self-X vision, 5 roles, 5 AN services, 3-layers + 4-loops, eTOM vs Design-Test-Runtime',
    stages: ['stage-0', 'stage-1', 'stage-3', 'stage-4'],
  },
  {
    id: 'IG1230',
    version: 'v1.1.1',
    title: 'Autonomous Networks Technical Architecture',
    pages: 90,
    date: 'Dec 2022',
    role: '4 A’s, 5 HMI principles, AI Safety Quadrants, Security AD, Integration Adapters, AADE Loops, Layered AI & Infra',
    stages: ['stage-0', 'stage-1', 'stage-2', 'stage-3', 'stage-4', 'stage-5'],
  },
  {
    id: 'IG1251',
    version: 'v1.0.1',
    title: 'Autonomous Networks Reference Architecture',
    pages: 36,
    date: 'Jul 2022',
    role: '7 Core Principles, ARC/ANC/DOM reqs, IM/DI/CLM/K&I blocks, 9 Ref Points (I/F/K), ZSM & 30-step call flows',
    stages: ['stage-1', 'stage-2'],
  },
  {
    id: 'IG1252',
    version: 'v1.2.0',
    title: 'Autonomous Network Levels Evaluation Methodology',
    pages: 54,
    date: 'Jun 2023',
    role: 'L0–L5 matrix, DIKW pyramid, 6 Operation Flows (75 tasks), Scoring Method 1 & Method 2',
    stages: ['stage-4'],
  },
  {
    id: 'IG1253',
    version: 'v1.3.0',
    title: 'Intent in Autonomous Networks',
    pages: 104,
    date: 'Aug 2022',
    role: 'Intent definition, 5 properties, 10 expressiveness areas, DIDDO lifecycle, RACI, TMF921, UML vs RDF, Federation, Conflicts',
    stages: ['stage-5', 'stage-6', 'stage-7', 'stage-8'],
  },
  {
    id: 'IG1253A',
    version: 'v1.0.0',
    title: 'Intent Modeling',
    pages: 25,
    date: 'May 2021',
    role: 'imm:Intent, 8 Expectation patterns, 5 Delivery subclasses, non-binding Context & mirror IntentReport',
    stages: ['stage-8', 'stage-9'],
  },
  {
    id: 'IG1253D',
    version: 'v1.0.0',
    title: 'Intent Manager Capability Profiles',
    pages: 32,
    date: 'Nov 2021',
    role: '1:1 non-overlapping Scopes, SPARQL Registry, imcp: RDF vocabulary (8 scopes, 16 properties)',
    stages: ['stage-6'],
  },
  {
    id: 'TR290B',
    version: 'v3.6.0',
    title: 'Intent Common Model — Intent Reporting',
    pages: 28,
    date: 'Jul 2024',
    role: 'TIO v3.6.0 report graph, boolean icm:result, IRI-only scope, Target Splitting, handling/update states, met:Observation',
    stages: ['stage-9'],
  },
  {
    id: 'TR292',
    version: 'v3.6.0',
    title: 'TM Forum Intent Ontology (TIO)',
    pages: 15,
    date: 'Jul 2024',
    role: 'TIO Release 3 (23 specs), synchronized versioning, TMF921 intersection rule, 12 imo: vocabulary terms',
    stages: ['stage-7', 'stage-9'],
  },
];

export const THREE_DAY_PLAN = [
  {
    day: 1 as const,
    title: 'Day 1 — Architecture & Closed-Loop Foundations',
    subtitle: 'Build the mental palace of WHY AN exists, the 3-Layer Stack, 9 Reference Points & AI Closed Loops',
    stageIds: ['stage-0', 'stage-1', 'stage-2', 'stage-3'],
    studyTip:
      'Spend ~35 min per stage: explore the interactive diagram first (Dual Coding), walk through the 5 branches, then pass the Transition Gate before moving on.',
  },
  {
    day: 2 as const,
    title: 'Day 2 — Levels Scoring, Intent Philosophy & Governance',
    subtitle: 'Master L0–L5 math (Method 1 vs 2), Declarative Intent, DIDDO Lifecycle, RACI Traps & SPARQL Registry',
    stageIds: ['stage-4', 'stage-5', 'stage-6'],
    studyTip:
      'Start Day 2 with a 5-min Spaced Recall drill on Day 1 stages. Then use the live L0–L5 Simulator and RACI Spotlight until Method 2 and Handler-R tasks feel effortless.',
  },
  {
    day: 3 as const,
    title: 'Day 3 — Semantic RDF/Turtle, 8 Expectations & TR290B Reporting',
    subtitle: 'Read & compose real Turtle Intent graphs, master TIO v3.6.0 Federation & Target-Splitting Reports',
    stageIds: ['stage-7', 'stage-8', 'stage-9'],
    studyTip:
      'Build live intents in the 8-Expectation Composer, inspect Report Splitting in Stage 9, then conquer the 30-question Overall Synthesis Exam across all 10 specs!',
  },
];
