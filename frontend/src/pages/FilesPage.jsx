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

    return (
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <PageHeader icon={<FolderOutlinedIcon />} title="Files" />

            {/* Content + right sidebar */}
            <Box sx={{ display: "flex", flexGrow: 1 }}>
                {/* Main content */}
                <Box sx={{
                    flexGrow: 1,
                    minWidth: 0,
                    overflow: "hidden",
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
                    />
                </Box>

                <InfoSidebar type="file" />
            </Box>
        </Box>
    )
}

export default FilesPage
