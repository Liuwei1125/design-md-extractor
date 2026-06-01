import type { DesignSnapshot } from '../analyzer/types';
export declare function generateDesignMd(snapshot: DesignSnapshot): string;
export declare function generateCssVariables(snapshot: DesignSnapshot): string;
export declare function generateTailwindConfig(snapshot: DesignSnapshot): string;
export declare function generateTokensJson(snapshot: DesignSnapshot): string;
