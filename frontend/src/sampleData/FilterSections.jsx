// Sample filter sections, shaped like the list Django will send.
// Used by tests, and by the page until the real data is ready.
export const SAMPLE_FILTER_SECTIONS = [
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
        id: "status",
        label: "Status",
        type: "checkbox",
        options: [
            { value: "complete", label: "Complete" },
            { value: "needsWork", label: "Needs work" },
        ],
    },
]
