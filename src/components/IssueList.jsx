import IssueCard from "./IssueCard";

export default function IssueList({ issues }) {
    return issues.map((issue) => (
        <IssueCard key={issue.number} issue={issue} />
    ));
}
