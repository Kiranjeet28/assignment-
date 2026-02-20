
"use client";


import { useEffect, useState, useRef } from 'react';
import type { CompanyList } from '../../types/list';
import mockCompanies from '../../lib/mockCompanies.json';


const LS_KEY = 'lists';


type EditableList = CompanyList & {
    description?: string;
    tags?: string[];
    companyNotes?: Record<string, string>; // companyId -> note
};

function loadLists(): EditableList[] {
    if (typeof window === 'undefined') return [];
    try {
        return JSON.parse(localStorage.getItem(LS_KEY) || '[]');
    } catch {
        return [];
    }
}


function saveLists(lists: EditableList[]) {
    localStorage.setItem(LS_KEY, JSON.stringify(lists));
}


export default function ListsPage() {
    const [lists, setLists] = useState<EditableList[]>([]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [tags, setTags] = useState('');
    const [editingListId, setEditingListId] = useState<string | null>(null);
    const [editName, setEditName] = useState('');
    const [editDescription, setEditDescription] = useState('');
    const [editTags, setEditTags] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);


    useEffect(() => {
        setLoading(true);
        setTimeout(() => {
            setLists(loadLists());
            setLoading(false);
        }, 300);
    }, []);


    const addList = () => {
        setError('');
        setSuccess('');
        const trimmed = name.trim();
        if (!trimmed) {
            setError('List name cannot be empty.');
            inputRef.current?.focus();
            return;
        }
        if (lists.some(l => l.name.toLowerCase() === trimmed.toLowerCase())) {
            setError('A list with this name already exists.');
            inputRef.current?.focus();
            return;
        }
        const newList: EditableList = {
            id: Date.now().toString(),
            name: trimmed,
            description: description.trim(),
            tags: tags.split(',').map(t => t.trim()).filter(Boolean),
            companyIds: [],
            companyNotes: {},
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        const updated = [...lists, newList];
        setLists(updated);
        saveLists(updated);
        setName('');
        setDescription('');
        setTags('');
        setSuccess('List added!');
        setTimeout(() => setSuccess(''), 1200);
        inputRef.current?.focus();
    };


    const removeList = (id: string) => {
        const updated = lists.filter(l => l.id !== id);
        setLists(updated);
        saveLists(updated);
    };

    const startEditList = (list: EditableList) => {
        setEditingListId(list.id);
        setEditName(list.name);
        setEditDescription(list.description || '');
        setEditTags((list.tags || []).join(', '));
    };

    const saveEditList = (id: string) => {
        const updated = lists.map(l =>
            l.id === id
                ? { ...l, name: editName.trim(), description: editDescription.trim(), tags: editTags.split(',').map(t => t.trim()).filter(Boolean), updatedAt: new Date().toISOString() }
                : l
        );
        setLists(updated);
        saveLists(updated);
        setEditingListId(null);
    };

    const removeCompanyFromList = (listId: string, companyId: string) => {
        const updated = lists.map(l =>
            l.id === listId
                ? { ...l, companyIds: l.companyIds.filter(id => id !== companyId) }
                : l
        );
        setLists(updated);
        saveLists(updated);
    };

    const updateCompanyNote = (listId: string, companyId: string, note: string) => {
        const updated = lists.map(l => {
            if (l.id !== listId) return l;
            return {
                ...l,
                companyNotes: { ...l.companyNotes, [companyId]: note }
            };
        });
        setLists(updated);
        saveLists(updated);
    };


    // Export helpers
    const exportCSV = (list: EditableList) => {
        const companies = mockCompanies.filter((c: any) => list.companyIds.includes(c.id));
        const csv = [
            ['Name', 'Sector', 'Stage', 'Location', 'Tags', 'Note'].join(','),
            ...companies.map((c: any) => [c.name, c.sector, c.stage, c.location, c.tags.join('|'), (list.companyNotes && list.companyNotes[c.id]) || ''].join(','))
        ].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${list.name}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const exportJSON = (list: EditableList) => {
        const companies = mockCompanies.filter((c: any) => list.companyIds.includes(c.id));
        const blob = new Blob([JSON.stringify(companies, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${list.name}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    // Keyboard shortcut: L to focus add input
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === 'l' && !e.metaKey && !e.ctrlKey && !e.altKey) {
                inputRef.current?.focus();
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    return (
        <div className="max-w-4xl mx-auto mt-8 px-2 sm:px-4">
            <h2 className="text-3xl font-bold text-blue-700 mb-6">My Lists</h2>
            <form className="mb-4 flex flex-col sm:flex-row gap-2" onSubmit={e => { e.preventDefault(); addList(); }}>
                <input
                    ref={inputRef}
                    className={`border px-3 py-2 rounded w-full sm:w-64 focus:ring-2 focus:ring-blue-400 ${error ? 'border-red-400' : ''}`}
                    placeholder="New list name (press Enter to add, L to focus)"
                    value={name}
                    onChange={e => { setName(e.target.value); setError(''); setSuccess(''); }}
                    maxLength={40}
                    autoComplete="off"
                />
                <input
                    className="border px-3 py-2 rounded w-full sm:w-64"
                    placeholder="Description (optional)"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    maxLength={100}
                />
                <input
                    className="border px-3 py-2 rounded w-full sm:w-64"
                    placeholder="Tags (comma separated)"
                    value={tags}
                    onChange={e => setTags(e.target.value)}
                    maxLength={60}
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded font-bold disabled:opacity-60"
                    disabled={!name.trim()}
                >
                    Add List
                </button>
            </form>
            {error && <div className="text-red-500 mb-2 animate-shake">{error}</div>}
            {success && <div className="text-green-600 mb-2 animate-fade">{success}</div>}
            {loading ? (
                <div className="text-gray-400 animate-pulse">Loading lists...</div>
            ) : lists.length === 0 ? (
                <div className="text-gray-500 mt-4">No lists yet.</div>
            ) : (
                <ul>
                    {lists.map(list => (
                        <li key={list.id} className="flex flex-col border-b py-2 gap-2 group">
                            {editingListId === list.id ? (
                                <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                                    <input className="border px-2 py-1 rounded" value={editName} onChange={e => setEditName(e.target.value)} maxLength={40} />
                                    <input className="border px-2 py-1 rounded" value={editDescription} onChange={e => setEditDescription(e.target.value)} maxLength={100} />
                                    <input className="border px-2 py-1 rounded" value={editTags} onChange={e => setEditTags(e.target.value)} maxLength={60} />
                                    <button className="text-green-600 hover:underline" onClick={() => saveEditList(list.id)}>Save</button>
                                    <button className="text-gray-500 hover:underline" onClick={() => setEditingListId(null)}>Cancel</button>
                                </div>
                            ) : (
                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                                    <span className="font-semibold group-hover:text-blue-700 transition-colors">{list.name}</span>
                                    {list.description && <span className="text-xs text-gray-500">{list.description}</span>}
                                    {list.tags && list.tags.length > 0 && <span className="text-xs text-blue-500">{list.tags.join(', ')}</span>}
                                    <button className="text-blue-600 hover:underline" onClick={() => startEditList(list)}>Edit</button>
                                    <button className="text-red-500 hover:underline" onClick={() => removeList(list.id)}>Delete</button>
                                    <button className="text-green-600 hover:underline" onClick={() => exportCSV(list)}>Export CSV</button>
                                    <button className="text-blue-600 hover:underline" onClick={() => exportJSON(list)}>Export JSON</button>
                                </div>
                            )}
                            {list.companyIds.length > 0 && (
                                <div className="mt-2 ml-2">
                                    <div className="font-semibold text-sm mb-1">Companies in this list:</div>
                                    <ul className="ml-2">
                                        {list.companyIds.map(cid => {
                                            const company = mockCompanies.find((c: any) => c.id === cid);
                                            return company ? (
                                                <li key={cid} className="flex items-center gap-2 py-1">
                                                    <span className="text-sm">{company.name}</span>
                                                    <input
                                                        className="border px-2 py-1 rounded text-xs"
                                                        placeholder="Note (optional)"
                                                        value={list.companyNotes?.[cid] || ''}
                                                        onChange={e => updateCompanyNote(list.id, cid, e.target.value)}
                                                        maxLength={100}
                                                    />
                                                    <button className="text-red-400 hover:underline text-xs" onClick={() => removeCompanyFromList(list.id, cid)}>Remove</button>
                                                </li>
                                            ) : null;
                                        })}
                                    </ul>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}