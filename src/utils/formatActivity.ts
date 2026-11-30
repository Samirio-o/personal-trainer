// Normalizes an activity name so only the first letter is uppercase,
// e.g. "RUNNING outside" or "running Outside" both become "Running outside".
export function formatActivity(activity: string): string {
    const trimmed = activity.trim()

    if (trimmed.length === 0) {
        return trimmed
    }

    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase()
}