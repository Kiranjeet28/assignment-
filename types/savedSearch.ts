export interface SavedSearch {
    id: string;
    name: string;
    query: any;
    createdAt: string;
    filters: Record<string, any>;
}
