"use client";


import { useEffect, useState } from 'react';
import type { SavedSearch } from '../../types/savedSearch';
import { useRouter } from 'next/navigation';

const LS_KEY = 'savedSearches';

function loadSavedSearches(): SavedSearch[] {
    if (typeof window === 'undefined') return [];
    try {
        return JSON.parse(localStorage.getItem(LS_KEY) || '[]');
    } catch {
        return [];
    }
}

function saveSavedSearches(searches: SavedSearch[]) {
    localStorage.setItem(LS_KEY, JSON.stringify(searches));
}


export default function SavedSearchesPage() {
    const [searches, setSearches] = useState<SavedSearch[]>([]);
    const [name, setName] = useState('');
    const [query, setQuery] = useState('');
    const router = useRouter();

    useEffect(() => {
        setSearches(loadSavedSearches());
    }, []);

    const addSearch = () => {
        if (!name.trim() || !query.trim()) return;
        const newSearch: SavedSearch = {
            id: Date.now().toString(),
            name: name.trim(),
            query: query.trim(),
            filters: {},
            createdAt: new Date().toISOString(),
        };
        const updated = [...searches, newSearch];
        setSearches(updated);
        saveSavedSearches(updated);
        setName('');
        setQuery('');
    };

    const removeSearch = (id: string) => {
        const updated = searches.filter(s => s.id !== id);
        setSearches(updated);
        saveSavedSearches(updated);
    };

    return (
        <div className="max-w-4xl mx-auto mt-8 px-2 sm:px-4">
            <h2 className="text-3xl font-bold text-blue-700 mb-6">Saved Searches</h2>
            <div className="mb-4 flex flex-col sm:flex-row gap-2">
                <input
                    className="border px-3 py-2 rounded w-full sm:w-64"
                    placeholder="Search name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
                <input
                    className="border px-3 py-2 rounded w-full sm:w-64"
                    placeholder="Query (e.g. AI, Robotics)"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                />
                <button className="bg-blue-600 text-white px-4 py-2 rounded font-bold" onClick={addSearch}>Save Search</button>
            </div>
            <ul>
                {searches.map(search => (
                    <li key={search.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b py-2 gap-2">
                        <span className="font-semibold">{search.name}</span>
                        <span className="text-gray-500 ml-2">{search.query}</span>
                        <div className="flex gap-2">
                            <button className="text-blue-600 hover:underline ml-4" onClick={() => router.push(`/companies?search=${encodeURIComponent(search.query)}`)}>Run</button>
                            <button className="text-red-500 hover:underline ml-4" onClick={() => removeSearch(search.id)}>Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
            {searches.length === 0 && <div className="text-gray-500 mt-4">No saved searches yet.</div>}
        </div>
    );
}
