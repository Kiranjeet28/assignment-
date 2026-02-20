// GlobalSearch component placeholder
export default function GlobalSearch() {
    return (
        <form className="relative w-80">
            <input
                type="text"
                placeholder="Search companies, lists..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1 0 6.5 6.5a7.5 7.5 0 0 0 10.6 10.6Z" /></svg>
            </span>
        </form>
    );
}
