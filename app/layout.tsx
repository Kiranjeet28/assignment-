"use client"

import "../styles/tailwind.css";
import Sidebar from "../components/Sidebar";
import GlobalSearch from "../components/GlobalSearch";
import { useState, useEffect } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
    const [dark, setDark] = useState(false);
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('theme');
            if (saved === 'dark') setDark(true);
        }
    }, []);
    useEffect(() => {
        if (typeof window !== 'undefined') {
            if (dark) {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
            }
        }
    }, [dark]);
    return (
        <html lang="en" className={dark ? 'dark' : ''}>
            <body className="bg-surface text-gray-900 dark:bg-surface-dark dark:text-gray-100 font-sans transition-colors duration-300">
                <div className="flex min-h-screen">
                    <Sidebar />
                    <main className="flex-1 flex flex-col">
                        <header className="px-8 py-4 border-b border-border dark:border-border-dark bg-card dark:bg-card-dark shadow-sm flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <h1 className="text-2xl font-bold tracking-tight text-primary dark:text-primary-dark">VC Intelligence</h1>
                                <button
                                    className="ml-2 px-2 py-1 rounded bg-surface dark:bg-surface-dark border border-border dark:border-border-dark text-xs text-gray-700 dark:text-gray-200 hover:bg-primary hover:text-white dark:hover:bg-primary-dark dark:hover:text-white transition"
                                    onClick={() => setDark(d => !d)}
                                    aria-label="Toggle dark mode"
                                >
                                    {dark ? '🌙 Dark' : '☀️ Light'}
                                </button>
                            </div>
                            <GlobalSearch />
                        </header>
                        <section className="flex-1 px-8 py-6 transition-colors duration-300">{children}</section>
                    </main>
                </div>
            </body>
        </html>
    );
}
