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

function FilesPage() {
    // Which view is selected (shared by the toolbar and, later, the file table)
    const [view, setView] = useState("all")

    return (
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <PageHeader icon={<FolderOutlinedIcon />} title="Files" />

            {/* Content + right sidebar */}
            <Box sx={{ display: "flex", flexGrow: 1 }}>
                {/* Main content */}
                <Box sx={{ flexGrow: 1, minWidth: 0, overflow: "hidden" }}>
                    <FilesToolbar view={view} onViewChange={setView} />
                </Box>

                <InfoSidebar type="file" />
            </Box>
        </Box>
    )
}

export default FilesPage
