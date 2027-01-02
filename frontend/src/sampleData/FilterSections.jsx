/**
 * Sample filter sections, shaped like the list Django will send.
 *
 * Used by:
 *     - FilesMain, until the real data is ready.
 *     - Tests: they read labels and options from here, not typed-out words.
 *
 * Each section:
 *     - id: the key in selectedFilters (FilesPage), and the field it checks on each file (FileRows).
 *     - label: the section's heading.
 *     - type: "checkbox" (the only type so far).
 *     - options: [{ value, label }]; value is what's stored when ticked.
 */
export const SAMPLE_FILTER_SECTIONS = [
    {
        id: "subject",
        label: "Subject",
        type: "checkbox",
        options: [
            { value: "mathematics", label: "Mathematics" },
            { value: "english", label: "English" },
            { value: "science", label: "Science" },
            { value: "history", label: "History" },
        ],
    },
    {
        id: "phase",
        label: "Phase",
        type: "checkbox",
        options: [
            { value: "primary", label: "Primary" },
            { value: "secondary", label: "Secondary" },
        ],
    },
    {
        id: "tags",
        label: "Tags",
        type: "checkbox",
        options: [
            { value: "Number", label: "Number" },
            { value: "Higher", label: "Higher" },
            { value: "Biology", label: "Biology" },
            { value: "Practical", label: "Practical" },
            { value: "Ancient history", label: "Ancient history" },
        ],
    },
    {
        id: "examBoard",
        label: "Exam board",
        type: "checkbox",
        options: [
            { value: "aqa", label: "AQA" },
            { value: "edexcel", label: "Edexcel" },
            { value: "ocr", label: "OCR" },
            { value: "wjec", label: "WJEC" },
            { value: "ccea", label: "CCEA" },
            { value: "cie", label: "Cambridge (CIE)" },
        ],
    },
]
