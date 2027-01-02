// mui components
import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import Divider from "@mui/material/Divider"
import Typography from "@mui/material/Typography"

// constants
import { FILE_PHASES, FILE_SUBJECTS, FILE_TABS_CONSTANTS } from "./FilesTabsConstants"
import { DATE_TIME_FORMAT } from "../FilesConstants"

// One line of the details: a label, and its value beside it
function Detail({ label, children }) {
    return (
        <>
            <Typography variant="small" component="dt" sx={{ color: "text.secondary" }}>{label}</Typography>
            <Typography variant="small" component="dd" sx={{ m: 0 }}>{children}</Typography>
        </>
    )
}

/**
 * The Files info sidebar's Info tab: the chosen file's description and details.
 *
 * Order of the details:
 *     - What it is, where it sits, what's in it, then how it's used and its history.
 *
 * States:
 *     - No file chosen: asks you to select one.
 *     - No description: "No description yet". No subtopics or tags: "None".
 *
 * Accessibility:
 *     - Section headings are h3, under the panel's h2 (InfoSidebarPanelHeader).
 *     - Details are a description list, so each value is read with its label.
 *
 * Args:
 *     file: Optional. The chosen file (shape: sampleData/FileRows).
 *
 * Returns:
 *     The Info tab's content.
 */
function FilesInfoTab({ file }) {
    if (!file) {
        return (
            <Typography variant="small" sx={{ color: "text.secondary", p: 2 }}>
                Select a file to see its details
            </Typography>
        )
    }

    return (
        <>
            <Box sx={{ p: 2 }}>
                <Typography variant="medium" component="h3" sx={{ mb: 1 }}>Description</Typography>
                {/* Greyer when there's nothing to read */}
                <Typography variant="small" sx={{ color: file.description ? "text.primary" : "text.secondary" }}>
                    {file.description || "No description yet"}
                </Typography>
            </Box>
            {/* Outside the padded boxes, so it reaches both edges of the sidebar */}
            <Divider sx={{ borderBottomWidth: (theme) => theme.shape.borderWidth }} />
            <Box sx={{ p: 2 }}>
                <Typography variant="medium" component="h3" sx={{ mb: 1.5 }}>Details</Typography>
                {/* Two columns: labels as wide as they need, values take the rest */}
                <Box component="dl" sx={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 3, rowGap: 1.5, m: 0 }}>
                    <Detail label="Type">{FILE_TABS_CONSTANTS[file.type]}</Detail>
                    <Detail label="Subject">{FILE_SUBJECTS[file.subject]}</Detail>
                    <Detail label="Phase">{FILE_PHASES[file.phase]}</Detail>
                    <Detail label="Path">{[...file.path, file.name].join("/")}</Detail>
                    <Detail label="Subtopics">
                        {/* One per line, with a small gap between them */}
                        {file.subtopics.length === 0 ? "None" : file.subtopics.map((subtopic) => (
                            <Box key={subtopic} sx={{ "&:not(:last-child)": { mb: 0.5 } }}>{subtopic}</Box>
                        ))}
                    </Detail>
                    <Detail label="Tags">
                        {file.tags.length === 0 ? "None" : (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                {file.tags.map((tag) => (
                                    <Chip key={tag} label={tag} size="small" />
                                ))}
                            </Box>
                        )}
                    </Detail>
                    <Detail label="Views">{file.views.toLocaleString("en-GB")}</Detail>
                    <Detail label="Created">
                        {DATE_TIME_FORMAT.format(new Date(file.created))} by {file.createdBy}
                    </Detail>
                    <Detail label="Last updated">
                        {DATE_TIME_FORMAT.format(new Date(file.updated))} by {file.updatedBy}
                    </Detail>
                </Box>
            </Box>
        </>
    )
}

export default FilesInfoTab
