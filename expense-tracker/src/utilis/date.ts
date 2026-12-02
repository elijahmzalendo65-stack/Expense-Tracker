export function getLocalDate(): string {
    const date = new Date();
    const offset = date.getTimezoneOffset();
    date.getTimezoneOffset();

    return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
}

export function getCurrentMonth(): string {
    return new Date().toISOString().slice(0, 7);
}

export function formatDate(date: string): string {
    if (!date) return "";
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-KE", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}