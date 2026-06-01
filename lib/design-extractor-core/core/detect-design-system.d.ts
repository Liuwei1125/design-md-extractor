import type { CssVariableRecord } from '../analyzer/types';
import type { LayoutElementSample } from './types';
export type DesignSystemId = 'generic' | 'shadcn' | 'bootstrap' | 'material' | 'antd' | 'primer';
export interface DesignSystemDetection {
    id: DesignSystemId;
    label: string;
    confidence: number;
    evidence: string[];
}
export interface DesignSystemDetectionInput {
    cssVariables: CssVariableRecord[];
    layoutSamples: LayoutElementSample[];
}
export declare function detectDesignSystem(input: DesignSystemDetectionInput): DesignSystemDetection;
