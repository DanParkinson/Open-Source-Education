/**
 * Date and time formats for the Files page. Times are in the reader's time zone.
 *
 * Used by:
 *     - FilesTable: DATE_FORMAT.
 *     - FilesInfoTab: DATE_TIME_FORMAT.
 */
// Dates like "20 Dec 2026"
export const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" })

// Dates with a time, like "20 Dec 2026, 2:30 pm"
export const DATE_TIME_FORMAT = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
})
