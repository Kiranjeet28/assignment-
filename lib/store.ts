import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CompanyList } from '../types/list';
import type { SavedSearch } from '../types/savedSearch';

interface StoreState {
    lists: CompanyList[];
    savedSearches: SavedSearch[];
    notes: Record<string, string>; // companyId -> note
    addList: (list: CompanyList) => void;
    updateList: (list: CompanyList) => void;
    deleteList: (id: string) => void;
    addSavedSearch: (search: SavedSearch) => void;
    updateSavedSearch: (search: SavedSearch) => void;
    deleteSavedSearch: (id: string) => void;
    setNote: (companyId: string, note: string) => void;
}

export const useStore = create<StoreState>()(
    persist(
        (set, get) => ({
            lists: [],
            savedSearches: [],
            notes: {},
            addList: (list) => set({ lists: [...get().lists, list] }),
            updateList: (list) => set({ lists: get().lists.map(l => l.id === list.id ? list : l) }),
            deleteList: (id) => set({ lists: get().lists.filter(l => l.id !== id) }),
            addSavedSearch: (search) => set({ savedSearches: [...get().savedSearches, search] }),
            updateSavedSearch: (search) => set({ savedSearches: get().savedSearches.map(s => s.id === search.id ? search : s) }),
            deleteSavedSearch: (id) => set({ savedSearches: get().savedSearches.filter(s => s.id !== id) }),
            setNote: (companyId, note) => set({ notes: { ...get().notes, [companyId]: note } }),
        }),
        {
            name: 'precision-ai-scout-store',
        }
    )
);