import { Link } from "react-router-dom";

export default function IssueCard({ issue }) {
    return (
        <div className="rounded-2xl border p-3">
            <Link to={`/issues/${issue.number}`}>
                <h1 className="text-xl font-bold">{issue.title}</h1>
            </Link>
            <p className="">{issue.number}</p>
            <p className="text-green-500">{issue.state}</p>
            <p>{issue.created_at}</p>
            <p>{issue.labels.map((label) => label.name).join(", ")}</p>
            <p>{issue.user.login}</p>
        </div>
    );
}
