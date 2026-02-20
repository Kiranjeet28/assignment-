export interface CompanyNote {
    id: string;
    companyId: string;
    content: string;
    createdAt: string;
    updatedAt: string;
}

export interface RecentlyViewed {
    companyIds: string[];
    lastViewedAt: Record<string, string>;
}
