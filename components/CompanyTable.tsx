"use client"
import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Company } from '../types/company';

interface CompanyTableProps {
    companies: Company[];
    loading?: boolean;
    error?: string | null;
    onRowClick?: (company: Company) => void;
}

const columns = [
    { key: 'name', label: 'Name' },
    { key: 'sector', label: 'Sector' },
    { key: 'tags', label: 'Tags' },
];


export default function CompanyTable({ companies, loading, error, onRowClick }: CompanyTableProps) {
    const searchParams = useSearchParams();
    const initialFilter = searchParams?.get('search') || '';
    const [sortKey, setSortKey] = useState('name');
    const [sortAsc, setSortAsc] = useState(true);
    const [filter, setFilter] = useState(initialFilter);
    const [selected, setSelected] = useState<string[]>([]);
    const [focusedRow, setFocusedRow] = useState<number | null>(null);
    const searchRef = useRef<HTMLInputElement>(null);

    const handleSort = (key: string) => {
        if (sortKey === key) setSortAsc(!sortAsc);
        else {
            setSortKey(key);
            setSortAsc(true);
        }
    };

    // Use companies prop directly
    const safeCompanies = Array.isArray(companies) ? companies : [];

    const filtered = safeCompanies.filter(c =>
        c.name.toLowerCase().includes(filter.toLowerCase()) ||
        c.sector.toLowerCase().includes(filter.toLowerCase()) ||
        (c.tags || []).some(t => t.toLowerCase().includes(filter.toLowerCase()))
    );

    const sorted = [...filtered].sort((a, b) => {
        const aVal = (a as any)[sortKey];
        const bVal = (b as any)[sortKey];
        if (aVal < bVal) return sortAsc ? -1 : 1;
        if (aVal > bVal) return sortAsc ? 1 : -1;
        return 0;
    });

    // Update filter if URL param changes
    useEffect(() => {
        if (searchParams?.get('search') !== undefined) {
            setFilter(searchParams.get('search') || '');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams?.get('search')]);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) return;
            if (e.key === '/') {
                e.preventDefault();
                searchRef.current?.focus();
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setFocusedRow(r => {
                    if (sorted.length === 0) return null;
                    if (r === null) return 0;
                    return Math.min(sorted.length - 1, r + 1);
                });
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setFocusedRow(r => {
                    if (sorted.length === 0) return null;
                    if (r === null) return sorted.length - 1;
                    return Math.max(0, r - 1);
                });
            } else if (e.key === 'Enter' && focusedRow !== null && sorted[focusedRow]) {
                e.preventDefault();
                onRowClick && onRowClick(sorted[focusedRow]);
            } else if (e.key === 'Escape') {
                setFilter('');
                setFocusedRow(null);
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [sorted, focusedRow, onRowClick]);

    // Bulk actions
    const allIds = sorted.map(c => c.id);
    const allSelected = selected.length === allIds.length && allIds.length > 0;
    const toggleAll = () => setSelected(allSelected ? [] : allIds);
    const toggleOne = (id: string) => setSelected(sel => sel.includes(id) ? sel.filter(i => i !== id) : [...sel, id]);
    const exportSelectedCSV = () => {
        const selectedCompanies = safeCompanies.filter((c: any) => selected.includes(c.id));
        const csv = [
            ['Name', 'Sector', 'Stage', 'Location', 'Tags'].join(','),
            ...selectedCompanies.map((c: any) => [c.name, c.sector, c.stage, c.location, (c.tags || []).join('|')].join(','))
        ].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `selected_companies.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="w-full">
            <div className="flex flex-col sm:flex-row sm:items-center mb-2 gap-2">
                <input
                    ref={searchRef}
                    className="border rounded px-2 py-1 mr-2 w-full sm:w-64"
                    placeholder="Search companies... (press / to focus)"
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                />
                {selected.length > 0 && (
                    <button className="bg-blue-600 text-white px-3 py-1 rounded font-bold" onClick={exportSelectedCSV}>
                        Export Selected ({selected.length})
                    </button>
                )}
                {loading && <span className="ml-2 animate-pulse text-gray-500">Loading...</span>}
                {error && <span className="ml-2 text-red-500">{error}</span>}
            </div>
            <div className="overflow-x-auto rounded shadow bg-white">
                <table className="min-w-full text-sm">
                    <thead>
                        <tr>
                            <th className="px-4 py-2">
                                <input type="checkbox" checked={allSelected} onChange={toggleAll} />
                            </th>
                            {columns.map(col => (
                                <th
                                    key={col.key}
                                    className="px-4 py-2 cursor-pointer select-none hover:bg-gray-100"
                                    onClick={() => handleSort(col.key)}
                                >
                                    {col.label}
                                    {sortKey === col.key && (
                                        <span className="ml-1">{sortAsc ? '▲' : '▼'}</span>
                                    )}
                                </th>
                            ))}
                            <th className="px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            Array.from({ length: 5 }).map((_, i) => (
                                <tr key={i} className="animate-pulse">
                                    <td className="px-4 py-2 bg-gray-100">&nbsp;</td>
                                    {columns.map(col => (
                                        <td key={col.key} className="px-4 py-2 bg-gray-100">&nbsp;</td>
                                    ))}
                                    <td className="px-4 py-2 bg-gray-100">&nbsp;</td>
                                </tr>
                            ))
                        ) : sorted.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + 2} className="px-4 py-6 text-center text-gray-400">
                                    No companies found.
                                </td>
                            </tr>
                        ) : (
                            sorted.map((company, idx) => (
                                <tr
                                    key={company.id}
                                    className={`hover:bg-blue-50 transition cursor-pointer ${selected.includes(company.id) ? 'bg-blue-100' : ''} ${focusedRow === idx ? 'ring-2 ring-blue-400' : ''}`}
                                    onClick={() => onRowClick && onRowClick(company)}
                                    tabIndex={0}
                                    onFocus={() => setFocusedRow(idx)}
                                >
                                    <td className="px-4 py-2">
                                        <input
                                            type="checkbox"
                                            checked={selected.includes(company.id)}
                                            onChange={e => { e.stopPropagation(); toggleOne(company.id); }}
                                            onClick={e => e.stopPropagation()}
                                        />
                                    </td>
                                    <td className="px-4 py-2 font-medium">{company.name}</td>
                                    <td className="px-4 py-2">{company.sector}</td>
                                    <td className="px-4 py-2">
                                        {(company.tags || []).map(tag => (
                                            <span key={tag} className="inline-block bg-gray-200 rounded px-2 py-0.5 mr-1 text-xs">
                                                {tag}
                                            </span>
                                        ))}
                                    </td>
                                    <td className="px-4 py-2">
                                        <button className="text-blue-600 hover:underline">View</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
