// React
import { useState } from "react"


// components
import PageHeader from "../components/common/PageHeader"
import InfoSidebar from "../components/common/infoSidebar/InfoSidebar"
import FilesToolbar from "../features/files/toolbar/FilesToolbar"

// mui components
import Box from "@mui/material/Box"

// mui icons
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined"
import FilesMain from "../features/files/main/FilesMain"

// hooks
import useIsPhone from "../hooks/useIsPhone"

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

    // One section changed: keep every other section's ticks, swap in this section's new list
    function handleFiltersChange(sectionId, values) {
        setSelectedFilters({ ...selectedFilters, [sectionId]: values })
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
                    />
                </Box>

                <InfoSidebar type="file" />
            </Box>
        </Box>
    )
}

export default FilesPage
