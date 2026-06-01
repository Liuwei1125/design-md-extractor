import type { ColorTokens } from './types';
export interface ColorSanityIssue {
    severity: 'info' | 'warning' | 'critical';
    role: string;
    message: string;
}
export declare function collectColorWarnings(colors: ColorTokens): ColorSanityIssue[];
