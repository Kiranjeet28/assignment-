"use client"
import type { Company } from '../types/company';
import { useState, useEffect } from 'react';
import { scoreCompanyAgainstThesis } from '../lib/thesisEngine';

export default function CompanyProfilePage({ company }: { company: Company }){
    const [enriched, setEnriched] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [lists, setLists] = useState<any[]>([]);
    const [selectedList, setSelectedList] = useState('');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState<any[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [bulkAdd, setBulkAdd] = useState(false);

    // Load lists and notes from localStorage
    useEffect(() => {
        if (typeof window === 'undefined') return;
        setLists(JSON.parse(localStorage.getItem('lists') || '[]'));
        setNotes(JSON.parse(localStorage.getItem('notes') || '[]'));
    }, []);

    // Keyboard shortcut: E to enrich
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === 'e' && !e.metaKey && !e.ctrlKey && !e.altKey) {
                handleEnrich();
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    // Save note to localStorage
    const saveNote = () => {
        if (!note.trim()) return;
        const newNote = {
            id: Date.now().toString(),
            companyId: company.id,
            content: note,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        const updated = [...notes, newNote];
        setNotes(updated);
        localStorage.setItem('notes', JSON.stringify(updated));
        setNote('');
    };

    // Save company to list
    const saveToList = () => {
        if (!selectedList) return;
        const updatedLists = lists.map((l: any) =>
            l.id === selectedList && !l.companyIds.includes(company.id)
                ? { ...l, companyIds: [...l.companyIds, company.id], updatedAt: new Date().toISOString() }
                : l
        );
        setLists(updatedLists);
        localStorage.setItem('lists', JSON.stringify(updatedLists));
    };

    const handleEnrich = async () => {
        setError(null);
        setLoading(true);
        setEnriched(null);
        // Simulate enrichment API call with skeleton loader
        setTimeout(() => {
            if (Math.random() < 0.1) { // 10% chance of error for demo
                setError('Failed to enrich company. Please try again.');
                setLoading(false);
                return;
            }
            setEnriched({
                summary: `Enriched summary for ${company.name}.`,
                whatTheyDo: ["AI-driven innovation", "Market leader", "Scalable platform"],
                keywords: company.tags,
                derivedSignals: [
                    { type: "hiring", value: company.signals.includes("hiring") },
                    { type: "open-source", value: company.signals.includes("open-source") }
                ],
                scrapedSources: [
                    { url: company.website, timestamp: new Date().toISOString() }
                ],
                rawTextHash: "mockhash",
                lastEnrichedAt: new Date().toISOString(),
                cacheHit: false,
            });
            setLoading(false);
        }, 1200);
    };

    return (
        <div className="max-w-3xl mx-auto bg-white rounded shadow p-8 mt-8 space-y-6">
            <h2 className="text-3xl font-bold text-blue-700 mb-2 animate-fade-in">{company.name}</h2>
            <div className="text-gray-500 mb-2">{company.sector} • {company.stage} • {company.location}</div>
            <div className="mb-4 text-lg">{company.description}</div>
            <div className="mb-4">
                <span className="font-semibold">Tags:</span> {company.tags.map(tag => (
                    <span key={tag} className="inline-block bg-blue-100 text-blue-700 rounded px-2 py-0.5 mr-1 text-xs animate-fade-in">{tag}</span>
                ))}
            </div>
            <div className="mb-4">
                <span className="font-semibold">Signals:</span> {company.signals.map(sig => (
                    <span key={sig} className="inline-block bg-green-100 text-green-700 rounded px-2 py-0.5 mr-1 text-xs animate-fade-in">{sig}</span>
                ))}
            </div>
            <div className="mb-4">
                <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline animate-fade-in">{company.website}</a>
            </div>
            <div className="flex flex-wrap gap-4 mb-4">
                <button
                    className="px-6 py-2 rounded bg-blue-600 text-white font-bold hover:bg-blue-700 transition"
                    onClick={handleEnrich}
                    disabled={loading}
                    title="Enrich (E)"
                >
                    {loading ? <span className="animate-pulse">Enriching...</span> : "Enrich"}
                </button>
                {/* ...rest of the JSX... */}
            </div>
        </div>
    );
}
