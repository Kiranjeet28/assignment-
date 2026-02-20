export interface EnrichmentCacheEntry {
    enrichment: import('./enrichment').EnrichmentResult;
    cachedAt: string;
    expiresAt: string;
}
