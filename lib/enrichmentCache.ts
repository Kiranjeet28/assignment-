
import type { EnrichmentResult } from '../types/enrichment';

// In-memory cache for server (not shared across serverless invocations)
const enrichmentMemoryCache: Map<string, { enrichment: EnrichmentResult; cachedAt: number }> = new Map();
const ENRICHMENT_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function getCacheKey(companyId: string, url: string): string {
    return `${companyId}::${url}`;
}

export function getEnrichmentFromCache(companyId: string, url: string): EnrichmentResult | null {
    const key = getCacheKey(companyId, url);
    const entry = enrichmentMemoryCache.get(key);
    if (!entry) return null;
    if (Date.now() - entry.cachedAt > ENRICHMENT_TTL_MS) {
        enrichmentMemoryCache.delete(key);
        return null;
    }
    return entry.enrichment;
}

export function cacheEnrichment(companyId: string, url: string, enrichment: EnrichmentResult): void {
    const key = getCacheKey(companyId, url);
    enrichmentMemoryCache.set(key, { enrichment, cachedAt: Date.now() });
}
