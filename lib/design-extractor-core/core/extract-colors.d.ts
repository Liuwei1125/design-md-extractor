import type { ColorElementSample, ObservedColorToken } from './types';
export declare function extractColorTokens(samples: ColorElementSample[]): ObservedColorToken[];
export declare function hasActionIntent(value: string | null | undefined): boolean;
export declare function extractSalientGradientColor(value: string | null | undefined): string | undefined;
