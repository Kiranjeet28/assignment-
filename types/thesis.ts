export interface ThesisConfig {
    targetSectors: string[];
    keywordWeights: Record<string, number>;
    stagePreference: Record<string, number>;
    geoPreference: Record<string, number>;
    signalPreferences: Record<string, number>;
    negativeFilters: string[];
}

export interface ScoringOutput {
    score: number;
    matchedCriteria: string[];
    missingCriteria: string[];
    negativeHits: string[];
    signalBreakdown: { signal: string; weight: number; impact: number }[];
}
