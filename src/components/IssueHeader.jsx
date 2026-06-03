export default function IssueHeader({
    title,
    number,
    state,
    created_at,
    user,
    labels,
}) {
    return (
        <div>
            <h1>{title}</h1>
            <p>{number}</p>
            <p>{state}</p>
            <p>{created_at}</p>
            <p>{user}</p>
            <p>{labels.map((label) => label.name).join(", ")}</p>
        </div>
    );
}
