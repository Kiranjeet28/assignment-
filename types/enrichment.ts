export interface EnrichmentResult {
    companyId: string;
    summary: string;
    whatTheyDo: string[];
    keywords: string[];
    derivedSignals: { type: string; value: string | boolean }[];
    scrapedSources: { url: string; timestamp: string }[];
    rawTextHash: string;
    lastEnrichedAt: string;
}
