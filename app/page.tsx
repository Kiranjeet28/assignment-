"use client";
// Home page placeholder
import { useEffect, useState } from "react";

const animatedWords = [
    "Discover.",
    "Enrich.",
    "Invest.",
    "Win.",
];

export default function HomePage() {
    const [wordIndex, setWordIndex] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setWordIndex((i) => (i + 1) % animatedWords.length);
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8">
            <h1 className="text-5xl md:text-7xl font-extrabold text-blue-700 drop-shadow-lg animate-fade-in">
                VC Intelligence Platform
            </h1>
            <div className="relative h-16">
                <span className="absolute left-0 top-0 w-full text-3xl md:text-5xl font-bold text-blue-400 animate-slide-in">
                    {animatedWords[wordIndex]}
                </span>
            </div>
            <p className="max-w-xl text-center text-lg md:text-2xl text-blue-900/80 mt-4 animate-fade-in delay-300">
                Discover, enrich, and take action on the world’s most promising companies. <br />
                <span className="font-semibold text-blue-600">Premium VC workflows, powered by AI.</span>
            </p>
            <div className="flex gap-4 mt-8 animate-fade-in delay-500">
                <a href="/companies" className="px-8 py-3 rounded-lg bg-blue-600 text-white font-bold shadow-lg hover:bg-blue-700 transition-all duration-300 scale-105 hover:scale-110">Get Started</a>
                <a href="/lists" className="px-8 py-3 rounded-lg bg-white border-2 border-blue-600 text-blue-700 font-bold shadow-lg hover:bg-blue-50 transition-all duration-300 scale-105 hover:scale-110">My Lists</a>
            </div>
            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in {
                    animation: fade-in 1s ease;
                }
                @keyframes slide-in {
                    0% { opacity: 0; transform: translateY(30px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-in {
                    animation: slide-in 0.7s cubic-bezier(.4,2,.6,1) forwards;
                }
            `}</style>
        </div>
    );
}
