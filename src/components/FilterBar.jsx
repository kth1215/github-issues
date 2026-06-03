export default function FilterBar({ setFilter, setSortOrder }) {
    return (
        <div>
            <button
                className="rounded-md border border-gray-500 bg-gray-300 px-1"
                onClick={() => setFilter("open")}
            >
                open
            </button>
            <button
                className="rounded-md border border-gray-500 bg-gray-300 px-1"
                onClick={() => setFilter("closed")}
            >
                closed
            </button>
            <button
                className="rounded-md border border-gray-500 bg-gray-300 px-1"
                onClick={() => setSortOrder("asc")}
            >
                asc
            </button>
            <button
                className="rounded-md border border-gray-500 bg-gray-300 px-1"
                onClick={() => setSortOrder("desc")}
            >
                desc
            </button>
        </div>
    );
}
