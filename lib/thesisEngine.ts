// Thesis scoring engine placeholder
export { };
import type { Company } from '../types/company';
// import the correct type or interface from thesis, or define a placeholder if missing
// import type { Thesis } from '../types/thesis';

// Temporary fix: define Thesis type here if missing from the module
type Thesis = {
    sectors: string[];
    keywords: string[];
    signals: string[];
    // add other properties as needed
};

/**
 * Deterministically scores a company against a thesis object.
 * Returns explainability object for UI.
 */
export function scoreCompanyAgainstThesis(company: Company, thesis: Thesis): any{
    const matchedCriteria: string[] = [];
    const missingCriteria: string[] = [];
    let score = 0;

    // Sectors
    const sectorMatch = thesis.sectors.includes(company.sector);
    if (sectorMatch) {
        matchedCriteria.push(`sector:${company.sector}`);
        score++;
    } else {
        missingCriteria.push('sector');
    }

    // Keywords
    const companyText = [company.name, company.description, ...(company.tags || [])].join(' ').toLowerCase();
    const keywordMatches = thesis.keywords.filter(kw => companyText.includes(kw.toLowerCase()));
    matchedCriteria.push(...keywordMatches.map(kw => `keyword:${kw}`));
    score += keywordMatches.length;
    thesis.keywords.forEach(kw => {
        if (!companyText.includes(kw.toLowerCase())) missingCriteria.push(`keyword:${kw}`);
    });

    // Signals (assume signals are in company.tags for MVP)
    const signalBreakdown = thesis.signals.map(signal => ({
        signal,
        matched: (company.tags || []).map(t => t.toLowerCase()).includes(signal.toLowerCase()),
    }));
    signalBreakdown.forEach(s => {
        if (s.matched) {
            matchedCriteria.push(`signal:${s.signal}`);
            score++;
        } else {
            missingCriteria.push(`signal:${s.signal}`);
        }
    });

    return {
        score,
        matchedCriteria,
        missingCriteria,
        signalBreakdown,
    };
}
