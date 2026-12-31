/**
 * Sample rows for the Files table, shaped like the list Django will send.
 *
 * Used by:
 *     - The Files table, until the real data is ready.
 *     - Tests: they read names and values from here, not typed-out words.
 *
 * Each row:
 *     - id: unique; the row's page address will use it.
 *     - type: what kind of object it is (not shown in the table yet).
 *     - name, path: shown together in the File Name column.
 *         - path: the folders the file sits in, outermost first. Leaves out the file's own name.
 *     - tags: a list of words; can be empty.
 *     - updated: when it last changed, as a date-time string (shown as a date).
 */
export const SAMPLE_FILE_ROWS = [
    {
        id: "maths-standard-form",
        type: "topic",
        name: "Standard form",
        path: ["Mathematics", "Secondary"],
        tags: ["Number", "Higher"],
        updated: "2026-12-20T14:30:00Z",
    },
    {
        id: "maths-fractions",
        type: "topic",
        name: "Fractions",
        path: ["Mathematics", "Primary"],
        tags: ["Number"],
        updated: "2026-12-18T09:15:00Z",
    },
    {
        id: "science-cells",
        type: "topic",
        name: "Cells",
        path: ["Science", "Secondary"],
        tags: ["Biology", "Practical"],
        updated: "2026-12-12T16:00:00Z",
    },
    {
        id: "english-ks3-curriculum",
        type: "curriculum",
        name: "KS3 English",
        path: ["English", "Secondary"],
        // No tags: checks the empty case
        tags: [],
        updated: "2026-11-30T11:45:00Z",
    },
    {
        id: "history-romans-sow",
        type: "schemeOfWork",
        name: "The Romans",
        path: ["History", "Primary"],
        tags: ["Ancient history"],
        updated: "2026-11-02T13:20:00Z",
    },
]
