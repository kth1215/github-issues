import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getIssue } from "../api/github";
import IssueHeader from "../components/IssueHeader";
import IssueBody from "../components/IssueBody";

export default function IssueDetailPage() {
    const { number } = useParams();

    const [issue, setIssue] = useState();

    useEffect(() => {
        getIssue(number).then((data) => setIssue(data));
    }, [number]);

    if (!issue) return <div>로딩 중...</div>;

    return (
        <div>
            <IssueHeader
                title={issue.title}
                number={issue.number}
                state={issue.state}
                created_at={issue.created_at}
                user={issue.user.login}
                labels={issue.labels}
            />
            <IssueBody body={issue.body} />
        </div>
    );
}
