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
 *     - description: a sentence or two about it, shown in the info sidebar; can be empty.
 *     - tags: a list of words; can be empty.
 *     - subject, phase: one value each.
 *     - examBoard: a list, as a file can suit several; empty when it doesn't apply.
 *     - subtopics: the names of its parts, in teaching order; empty when it has none.
 *     - views: how many times it's been opened.
 *     - created, updated: when it was made and last changed, as date-time strings.
 *     - createdBy, updatedBy: the names of the people who did it (made up).
 *
 * Filters:
 *     - subject, phase, examBoard and tags match the section ids and option values in FilterSections.
 */
export const SAMPLE_FILE_ROWS = [
    {
        id: "maths-standard-form",
        type: "topic",
        name: "Standard form",
        path: ["Mathematics", "Secondary"],
        description: "Writing very large and very small numbers as powers of ten, and calculating with them.",
        tags: ["Number", "Higher"],
        subject: "mathematics",
        phase: "secondary",
        examBoard: ["aqa", "edexcel", "ocr"],
        subtopics: ["Writing in standard form", "Multiplying and dividing", "Adding and subtracting"],
        views: 1284,
        created: "2026-09-14T10:00:00Z",
        createdBy: "Priya Shah",
        updated: "2026-12-20T14:30:00Z",
        updatedBy: "Tom Ellis",
    },
    {
        id: "maths-fractions",
        type: "topic",
        name: "Fractions",
        path: ["Mathematics", "Primary"],
        description: "Recognising, comparing and adding simple fractions, using shapes and number lines.",
        tags: ["Number"],
        subject: "mathematics",
        phase: "primary",
        examBoard: [],
        subtopics: ["Equivalent fractions", "Comparing fractions", "Adding fractions"],
        views: 967,
        created: "2026-09-08T13:45:00Z",
        createdBy: "Priya Shah",
        updated: "2026-12-18T09:15:00Z",
        updatedBy: "Priya Shah",
    },
    {
        id: "science-cells",
        type: "topic",
        name: "Cells",
        path: ["Science", "Secondary"],
        description: "Animal and plant cells, what each part does, and how to look at them with a microscope.",
        tags: ["Biology", "Practical"],
        subject: "science",
        phase: "secondary",
        examBoard: ["aqa", "ocr"],
        subtopics: ["Animal and plant cells", "Specialised cells", "Using a microscope"],
        views: 542,
        created: "2026-10-01T09:30:00Z",
        createdBy: "Grace Obi",
        updated: "2026-12-12T16:00:00Z",
        updatedBy: "Tom Ellis",
    },
    {
        id: "english-ks3-curriculum",
        type: "curriculum",
        name: "KS3 English",
        path: ["English", "Secondary"],
        // No description: checks the empty case
        description: "",
        // No tags: checks the empty case
        tags: [],
        subject: "english",
        phase: "secondary",
        examBoard: [],
        subtopics: [],
        views: 86,
        created: "2026-08-20T15:10:00Z",
        createdBy: "Tom Ellis",
        updated: "2026-11-30T11:45:00Z",
        updatedBy: "Grace Obi",
    },
    {
        id: "history-romans-sow",
        type: "schemeOfWork",
        name: "The Romans",
        path: ["History", "Primary"],
        description: "Who the Romans were, why they came to Britain, and what they left behind.",
        tags: ["Ancient history"],
        subject: "history",
        phase: "primary",
        examBoard: [],
        subtopics: [],
        views: 0,
        created: "2026-07-06T12:00:00Z",
        createdBy: "Grace Obi",
        updated: "2026-11-02T13:20:00Z",
        updatedBy: "Grace Obi",
    },
]
