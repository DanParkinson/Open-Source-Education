// React
import { useState } from "react"


// components
import PageHeader from "../components/common/PageHeader"
import InfoSidebar from "../components/common/infoSidebar/InfoSidebar"
import FilesToolbar from "../features/files/toolbar/FilesToolbar"
import FilesInfoTab from "../features/files/sidebar/FilesInfoTab"

// mui components
import Box from "@mui/material/Box"

// mui icons
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined"
import FilesMain from "../features/files/main/FilesMain"

// hooks
import useIsPhone from "../hooks/useIsPhone"

// sample data (until Django sends the real files)
import { SAMPLE_FILE_ROWS } from "../sampleData/FileRows"

/**
 * The Files page: toolbar, quick filters, search, filter panel and files table, with the info sidebar on the right.
 *
 * Content:
 *     - Not actual files: it lists collection objects (e.g. Maths - Standard form),
 *       curriculums, schemes of work and other objects that hold the files.
 *     - The table shows sample rows until Django sends real ones; the search and filter panel narrow it.
 *
 * State (kept here because several parts share it):
 *     - view: the chosen view ("all", "projects", "trash"; see FilesViews.jsx).
 *     - quickFiltersOpen: whether the quick filters show; starts hidden on phones.
 *     - quickFilter: the chosen quick filter's id, or null for none.
 *     - selectedFilters: ticked filters, one list per section, e.g. { examBoard: ["aqa"] }.
 *     - selectedFileId: the active file's id, or null for none. The table and the info sidebar use it.
 *     - searchText: what's typed in the search box.
 *     - Layout-only state (the filter panel's open/closed) stays in FilesMain.
 *     - infoTab: the info sidebar's open tab, or null when it's closed.
 *       Clicking a file opens "info", except on phones.
 *
 * Layout:
 *     - Fits the screen (height: "100%"); the filter panel scrolls, not the page.
 *     - The content column uses minHeight: 0 and overflow: "clip" (MainLayout's page layout rules).
 *
 * Returns:
 *     The page, with exactly one h1 (in PageHeader).
 */
function FilesPage() {
    const isPhone = useIsPhone()
    // Which view is selected (shared by the toolbar and, later, the file table)
    const [view, setView] = useState("all")
    // Are the quick filters showing? Start hidden on phones to save space
    const [quickFiltersOpen, setQuickFiltersOpen] = useState(!isPhone)
    // Which quick filter is chosen (null = none). Used by the cards, the toolbar and later the table
    const [quickFilter, setQuickFilter] = useState(null)
    // Ticked filters, one list per section: { examBoard: ["aqa"], phase: ["secondary"] }
    const [selectedFilters, setSelectedFilters] = useState({})
    // What's typed in the search box
    const [searchText, setSearchText] = useState("")
    // The active file's id (null = none). Used by the table and the info sidebar
    const [selectedFileId, setSelectedFileId] = useState(null)
    // The info sidebar's open tab (null = closed)
    const [infoTab, setInfoTab] = useState(null)
    // The active file itself, found by its id (undefined = none)
    const selectedFile = SAMPLE_FILE_ROWS.find((file) => file.id === selectedFileId)


    // One section changed: keep every other section's ticks, swap in this section's new list
    function handleFiltersChange(sectionId, values) {
        setSelectedFilters({ ...selectedFilters, [sectionId]: values })
    }

    // Clicking a file makes it the active one, and shows its details
    function handleFileSelect(id) {
        setSelectedFileId(id)
        // Not on phones: the sidebar would cover the table
        if (!isPhone) {
            setInfoTab("info")
        }
    }

    return (
        <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <PageHeader icon={<FolderOutlinedIcon />} title="Files" />

            {/* Content + right sidebar */}
            <Box sx={{ display: "flex", flexGrow: 1, minHeight: 0 }}>
                {/* Main content */}
                <Box sx={{
                    flexGrow: 1,
                    minWidth: 0,
                    // Allowed to shrink to the screen's height
                    minHeight: 0,
                    // Clip what doesn't fit, but never let the browser scroll this box (it would hide the search bar)
                    overflow: "clip",
                    // Stack the toolbar and main box, main box takes the leftover height
                    display: "flex",
                    flexDirection: "column",
                }}>
                    <FilesToolbar
                        view={view}
                        onViewChange={setView}
                        quickFiltersOpen={quickFiltersOpen}
                        onShowQuickFilters={() => setQuickFiltersOpen(true)}
                        quickFilterActive={quickFilter !== null}
                    />
                    <FilesMain
                        quickFiltersOpen={quickFiltersOpen}
                        onHideQuickFilters={() => setQuickFiltersOpen(false)}
                        quickFilter={quickFilter}
                        onQuickFilterChange={setQuickFilter}
                        selectedFilters={selectedFilters}
                        onFiltersChange={handleFiltersChange}
                        onClearFilters={() => setSelectedFilters({})}
                        selectedFileId={selectedFileId}
                        searchText={searchText}
                        onSearchChange={setSearchText}
                        onFileSelect={handleFileSelect}
                    />
                </Box>

                <InfoSidebar
                    type="file"
                    activeTab={infoTab}
                    onTabChange={setInfoTab}
                    fileName={selectedFile?.name}
                >
                    <FilesInfoTab file={selectedFile} />
                </InfoSidebar>
            </Box>
        </Box>
    )
}

export default FilesPage
