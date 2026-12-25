import React from 'react';
import { StageDefinition } from '../types';
import {
  OriginTimelineDiagram,
  ThreeLayerArchDiagram,
  DomainRefPointsDiagram,
  ClosedLoopAIDiagram,
  LevelsEvalSimDiagram,
} from './DiagramsPart1';
import {
  IntentFirstPrinciplesDiagram,
  LifecycleRaciDiagram,
  RdfFederationDiagram,
  ExpectationBuilderDiagram,
  ReportingLoopDiagram,
} from './DiagramsPart2';

export const StageInteractiveDiagram: React.FC<{ diagramId: StageDefinition['diagramId'] }> = ({ diagramId }) => {
  switch (diagramId) {
    case 'origin-timeline':
      return <OriginTimelineDiagram />;
    case 'three-layer-arch':
      return <ThreeLayerArchDiagram />;
    case 'domain-ref-points':
      return <DomainRefPointsDiagram />;
    case 'closed-loop-ai':
      return <ClosedLoopAIDiagram />;
    case 'levels-eval-sim':
      return <LevelsEvalSimDiagram />;
    case 'intent-first-principles':
      return <IntentFirstPrinciplesDiagram />;
    case 'lifecycle-raci':
      return <LifecycleRaciDiagram />;
    case 'rdf-federation':
      return <RdfFederationDiagram />;
    case 'expectation-builder':
      return <ExpectationBuilderDiagram />;
    case 'reporting-loop':
      return <ReportingLoopDiagram />;
  }
};
