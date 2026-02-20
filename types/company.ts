export interface Company {
    id: string;
    name: string;
    website: string;
    description: string;
    sector: string;
    tags: string[];
    stage: 'Seed' | 'Series A' | 'Series B' | 'Growth' | 'Public' | 'Other';
    location: string;
    foundedYear: number;
    employees: number;
    signals: string[];
    lastEnrichedAt?: string;
}
