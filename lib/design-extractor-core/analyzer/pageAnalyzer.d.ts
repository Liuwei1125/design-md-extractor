import type { CssVariableRecord, DesignSnapshot, PageMeta, RawPageAnalysis, VisibleElementSummary } from './types';
import type { ColorElementSample, LayoutElementSample } from '../core/types';
export declare function collectPageMeta(): PageMeta;
export declare function collectVisibleElements({ limit, }?: {
    limit?: number;
}): VisibleElementSummary[];
export declare function extractCssVariables(): CssVariableRecord[];
export declare function analyzeCurrentPage(): DesignSnapshot;
export declare function buildDesignSnapshot(rawAnalysis: RawPageAnalysis): DesignSnapshot;
export declare function collectRawPageAnalysis(): RawPageAnalysis;
export declare function collectColorSamples({ limit }?: {
    limit?: number;
}): ColorElementSample[];
export declare function collectLayoutSamples({ limit }?: {
    limit?: number;
}): LayoutElementSample[];
