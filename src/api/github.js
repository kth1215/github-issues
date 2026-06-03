export function getIssues(filter) {
    return fetch(
        `https://api.github.com/repos/microsoft/vscode/issues?state=${filter}`,
    )
        .then((res) => res.json())
        .then((data) => data.filter((item) => !item.pull_request));
}

export function getIssue(number) {
    return fetch(
        `https://api.github.com/repos/microsoft/vscode/issues/${number}`,
    ).then((res) => res.json());
}
