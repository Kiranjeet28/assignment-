// Sidebar component placeholder
export default function Sidebar() {
    const nav = [
        { href: "/companies", label: "Companies" },
        { href: "/lists", label: "Lists" },
        { href: "/saved", label: "Saved Searches" },
    ];
    const path = typeof window !== 'undefined' ? window.location.pathname : '';
    return (
        <aside className="w-64 bg-card dark:bg-card-dark border-r border-border dark:border-border-dark shadow-sm flex flex-col py-8 px-4 min-h-screen transition-colors duration-300">
            <div className="mb-10">
                <span className="text-xl font-bold tracking-tight text-primary dark:text-primary-dark">Scout</span>
            </div>
            <nav className="flex flex-col gap-2 text-gray-700 dark:text-gray-200">
                {nav.map(item => (
                    <a
                        key={item.href}
                        href={item.href}
                        className={`rounded px-3 py-2 font-medium transition-colors duration-200
                            hover:bg-primary/10 dark:hover:bg-primary-dark/20
                            ${path === item.href ? 'bg-primary/20 dark:bg-primary-dark/30 text-primary dark:text-primary-dark font-bold' : ''}`}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>
            <div className="mt-auto pt-10 text-xs text-gray-400 dark:text-gray-500">VC Discovery & Intelligence</div>
        </aside>
    );
}
