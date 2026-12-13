import React from 'react';
import {
  Unit02AufbauDiagram,
  Unit02ElectricFieldDiagram,
  Unit02IonizationDiagram,
  Unit02MassSpecDiagram,
  Unit02OrbitalShapesDiagram,
  Unit02RadiusDiagram,
  Unit02SemiconductorDiagram,
} from './diagrams/Unit02Diagrams';
import {
  Unit03EnBondScaleDiagram,
  Unit03HybridizationDiagram,
  Unit03HydrogenBondingDiagram,
  Unit03MotDiagram,
  Unit03VbtSigmaPiDiagram,
  Unit03VseprDiagram,
} from './diagrams/Unit03Diagrams';
import {
  Unit04LimitingYieldDiagram,
  Unit04MoleHubDiagram,
  Unit04StoichBridgeDiagram,
} from './diagrams/Unit04Diagrams';
import {
  Unit05CrystallineAmorphousDiagram,
  Unit05PhaseEnergeticsDiagram,
  Unit05VaporPressureBoilDiagram,
} from './diagrams/Unit05Diagrams';
import {
  Unit06BornHaberDiagram,
  Unit06HessCycleDiagram,
  Unit06ReactionPathwayDiagram,
  Unit06SolutionEntropyDiagram,
} from './diagrams/Unit06Diagrams';
import {
  Unit07BoltzmannCatalystDiagram,
  Unit07MechanismRdsDiagram,
  Unit07RateOrdersDiagram,
} from './diagrams/Unit07Diagrams';
import {
  Unit08DynamicEquilibriumDiagram,
  Unit08HaberContactHydrolysisDiagram,
  Unit08LeChatelierDiagram,
} from './diagrams/Unit08Diagrams';
import {
  Unit09ConjugateLewisDiagram,
  Unit09KspCommonIonDiagram,
  Unit09PhWeakBufferDiagram,
} from './diagrams/Unit09Diagrams';
import {
  Unit10BlocksStaircaseDiagram,
  Unit10Period3OxidesChloridesDiagram,
  Unit10PeriodicTrendsDiagram,
} from './diagrams/Unit10Diagrams';
import {
  Unit11PhotochemicalSmogPanDiagram,
  Unit11SulfurUsesDiagram,
} from './diagrams/Unit11Diagrams';
import {
  Unit12HalideTestsChlorinationDiagram,
  Unit12RedoxHxStabilityDiagram,
} from './diagrams/Unit12Diagrams';
import {
  Unit13AirQualityFactorsDiagram,
  Unit13SmogAcidRainDiagram,
} from './diagrams/Unit13Diagrams';
import { Unit14WaterConservationDiagram } from './diagrams/Unit14Diagrams';
import {
  Unit15FormulaHierarchyDiagram,
  Unit15FunctionalGroupsIupacDiagram,
  Unit15MechanismsIsomerismDiagram,
} from './diagrams/Unit15Diagrams';
import {
  Unit16AlkeneReactionsConjugationDiagram,
  Unit16ClassificationShapesDiagram,
  Unit16MarkovnikovBromoniumDiagram,
} from './diagrams/Unit16Diagrams';
import {
  Unit17SnVsEliminationDiagram,
  Unit17StructureReactivityPrepDiagram,
} from './diagrams/Unit17Diagrams';
import {
  Unit18ClassificationAcidityPrepDiagram,
  Unit18DiagnosticTestsDiagram,
  Unit18ReactionsDehydrationDiagram,
} from './diagrams/Unit18Diagrams';
import {
  Unit19CarbonylAdditionsTestsDiagram,
  Unit19CarboxylicAcidsEstersDiagram,
} from './diagrams/Unit19Diagrams';
import {
  Unit20AminePrepAzoDyesDiagram,
  Unit20AmineStructureBasicityDiagram,
} from './diagrams/Unit20Diagrams';
import {
  Unit21FunctionalGroupWebDiagram,
  Unit21MultistepAnalysisDiagram,
} from './diagrams/Unit21Diagrams';
import { Unit22FossilFuelsFormationUsesDiagram } from './diagrams/Unit22Diagrams';

const DIAGRAM_REGISTRY: Record<string, React.FC> = {
  'u2-electric-field': Unit02ElectricFieldDiagram,
  'u2-atomic-ionic-radius': Unit02RadiusDiagram,
  'u2-aufbau-diagram': Unit02AufbauDiagram,
  'u2-orbital-shapes': Unit02OrbitalShapesDiagram,
  'u2-ionization-energy': Unit02IonizationDiagram,
  'u2-mass-spec': Unit02MassSpecDiagram,
  'u2-semiconductor-doping': Unit02SemiconductorDiagram,
  'u3-en-bond-scale': Unit03EnBondScaleDiagram,
  'u3-vsepr-geometries': Unit03VseprDiagram,
  'u3-vbt-sigma-pi': Unit03VbtSigmaPiDiagram,
  'u3-hybridization': Unit03HybridizationDiagram,
  'u3-hydrogen-bonding': Unit03HydrogenBondingDiagram,
  'u3-mot-diagrams': Unit03MotDiagram,
  'u4-mole-hub': Unit04MoleHubDiagram,
  'u4-stoich-bridge': Unit04StoichBridgeDiagram,
  'u4-limiting-yield': Unit04LimitingYieldDiagram,
  'u5-vapor-pressure-boil': Unit05VaporPressureBoilDiagram,
  'u5-phase-energetics': Unit05PhaseEnergeticsDiagram,
  'u5-crystalline-vs-amorphous': Unit05CrystallineAmorphousDiagram,
  'u6-reaction-pathway': Unit06ReactionPathwayDiagram,
  'u6-hess-cycle': Unit06HessCycleDiagram,
  'u6-born-haber': Unit06BornHaberDiagram,
  'u6-solution-entropy': Unit06SolutionEntropyDiagram,
  'u7-rate-orders': Unit07RateOrdersDiagram,
  'u7-boltzmann-catalyst': Unit07BoltzmannCatalystDiagram,
  'u7-mechanism-rds': Unit07MechanismRdsDiagram,
  'u8-dynamic-equilibrium': Unit08DynamicEquilibriumDiagram,
  'u8-le-chatelier': Unit08LeChatelierDiagram,
  'u8-haber-contact-hydrolysis': Unit08HaberContactHydrolysisDiagram,
  'u9-conjugate-lewis': Unit09ConjugateLewisDiagram,
  'u9-ph-weak-buffer': Unit09PhWeakBufferDiagram,
  'u9-ksp-common-ion': Unit09KspCommonIonDiagram,
  'u10-blocks-staircase': Unit10BlocksStaircaseDiagram,
  'u10-periodic-trends': Unit10PeriodicTrendsDiagram,
  'u10-period3-oxides-chlorides': Unit10Period3OxidesChloridesDiagram,
  'u11-photochemical-smog-pan': Unit11PhotochemicalSmogPanDiagram,
  'u11-sulfur-uses': Unit11SulfurUsesDiagram,
  'u12-redox-hx-stability': Unit12RedoxHxStabilityDiagram,
  'u12-halide-tests-chlorination': Unit12HalideTestsChlorinationDiagram,
  'u13-air-quality-factors': Unit13AirQualityFactorsDiagram,
  'u13-smog-acid-rain': Unit13SmogAcidRainDiagram,
  'u14-water-conservation': Unit14WaterConservationDiagram,
  'u15-formula-hierarchy': Unit15FormulaHierarchyDiagram,
  'u15-functional-groups-iupac': Unit15FunctionalGroupsIupacDiagram,
  'u15-mechanisms-isomerism': Unit15MechanismsIsomerismDiagram,
  'u16-classification-shapes': Unit16ClassificationShapesDiagram,
  'u16-alkene-reactions-conjugation': Unit16AlkeneReactionsConjugationDiagram,
  'u16-markovnikov-bromonium': Unit16MarkovnikovBromoniumDiagram,
  'u17-structure-reactivity-prep': Unit17StructureReactivityPrepDiagram,
  'u17-sn-vs-elimination': Unit17SnVsEliminationDiagram,
  'u18-classification-acidity-prep': Unit18ClassificationAcidityPrepDiagram,
  'u18-reactions-dehydration': Unit18ReactionsDehydrationDiagram,
  'u18-diagnostic-tests': Unit18DiagnosticTestsDiagram,
  'u19-carbonyl-additions-tests': Unit19CarbonylAdditionsTestsDiagram,
  'u19-carboxylic-acids-esters': Unit19CarboxylicAcidsEstersDiagram,
  'u20-amine-structure-basicity': Unit20AmineStructureBasicityDiagram,
  'u20-amine-prep-azo-dyes': Unit20AminePrepAzoDyesDiagram,
  'u21-functional-group-web': Unit21FunctionalGroupWebDiagram,
  'u21-multistep-analysis': Unit21MultistepAnalysisDiagram,
  'u22-fossil-fuels-formation-uses': Unit22FossilFuelsFormationUsesDiagram,
};

export const REGISTERED_DIAGRAM_IDS = Object.keys(DIAGRAM_REGISTRY);

interface DiagramRendererProps {
  diagramId: string;
  title: string;
}

export const DiagramRenderer: React.FC<DiagramRendererProps> = ({ diagramId, title }) => {
  const Component = DIAGRAM_REGISTRY[diagramId];
  if (!Component) {
    return (
      <div className="rounded-lg border border-stone-300 bg-stone-50 p-6 text-center text-sm text-stone-600">
        Vector Schematic: {title}
      </div>
    );
  }
  return <Component />;
};
