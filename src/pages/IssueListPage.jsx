import { useEffect, useState } from "react";
import { getIssues } from "../api/github";
import IssueList from "../components/IssueList";
import FilterBar from "../components/FilterBar";

export default function IssueListPage() {
    const [issues, setIssues] = useState([]);
    const [filter, setFilter] = useState("open");
    const [sortOrder, setSortOrder] = useState("desc");
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        getIssues(filter).then((data) => setIssues(data));
    }, [filter]);

    const sortedIssues = [...issues].sort((a, b) => {
        if (sortOrder === "desc") {
            return new Date(b.created_at) - new Date(a.created_at);
        } else {
            return new Date(a.created_at) - new Date(b.created_at);
        }
    });

    return (
        <div className="px-2">
            <FilterBar setFilter={setFilter} setSortOrder={setSortOrder} />
            <IssueList issues={sortedIssues} />
        </div>
    );
}
