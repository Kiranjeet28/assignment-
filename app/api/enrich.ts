

import type { NextApiRequest, NextApiResponse } from 'next';
import type { EnrichmentResult } from '../../types/enrichment';
import { getEnrichmentFromCache, cacheEnrichment } from '../../lib/enrichmentCache';

// Use environment variable for API key (never expose in browser)
const ENRICHMENT_API_KEY = process.env.ENRICHMENT_API_KEY;
const MAX_RETRIES = 2;

// Input validation helper
function validateInput(body: any): { valid: boolean; error?: string } {
    if (!body || typeof body !== 'object') return { valid: false, error: 'Invalid request body' };
    if (!body.companyId || typeof body.companyId !== 'string') return { valid: false, error: 'Missing or invalid companyId' };
    if (!body.url || typeof body.url !== 'string') return { valid: false, error: 'Missing or invalid url' };
    return { valid: true };
}

// Simulated enrichment function (replace with real API call)
async function enrichCompany(companyId: string, url: string): Promise<EnrichmentResult> {
    const now = new Date().toISOString();
    // TODO: Replace with real fetch using ENRICHMENT_API_KEY
    return {
        companyId,
        summary: `Enriched summary for company ${companyId}`,
        whatTheyDo: ["AI-driven innovation", "Market leader", "Scalable platform"],
        keywords: ["AI", "Innovation", "Platform"],
        derivedSignals: [
            { type: "hiring", value: true },
            { type: "open-source", value: false }
        ],
        scrapedSources: [
            { url, timestamp: now }
        ],
        rawTextHash: "mockhash",
        lastEnrichedAt: now
    };
}

// Retry wrapper for enrichment
async function tryEnrich(companyId: string, url: string, retries = MAX_RETRIES): Promise<EnrichmentResult> {
    let lastError: any = null;
    for (let i = 0; i <= retries; i++) {
        try {
            return await enrichCompany(companyId, url);
        } catch (err) {
            lastError = err;
        }
    }
    throw lastError || new Error('Unknown enrichment error');
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }
    // Input validation
    const validation = validateInput(req.body);
    if (!validation.valid) {
        return res.status(400).json({ error: validation.error });
    }
    const { companyId, url } = req.body;

    // Check for API key (fail securely)
    if (!ENRICHMENT_API_KEY) {
        return res.status(500).json({ error: 'Enrichment API key not configured on server' });
    }

    // Check cache first
    const cached = getEnrichmentFromCache(companyId, url);
    if (cached) {
        return res.status(200).json({ ...cached, cacheHit: true });
    }

    try {
        const enrichment = await tryEnrich(companyId, url);
        cacheEnrichment(companyId, url, enrichment);
        return res.status(200).json({ ...enrichment, cacheHit: false });
    } catch (err: any) {
        return res.status(502).json({ error: err?.message || 'Enrichment failed' });
    }
}
