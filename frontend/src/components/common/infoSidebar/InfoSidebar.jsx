// mui components
import Box from "@mui/material/Box"
import Divider from "@mui/material/Divider"

// components
import { INFO_SIDEBAR_TABS } from "./InfoSidebarTabs"
import InfoSidebarTabButton from "./InfoSidebarTabButton"
import InfoSidebarPanelHeader from "./InfoSidebarPanelHeader"
import ScrollArea from "../ScrollArea"

// constants
import { SIDEBAR_WIDTH_CLOSED } from "../../../layouts/sidebar/SidebarConstants"
import {
    INFO_TAB_BAR_WIDTH,
    INFO_PANEL_WIDTH,
    INFO_SIDEBAR_WIDTH_OPEN,
    INFO_SIDEBAR_WIDTH_CLOSED,
} from "./InfoSidebarConstants"


/**
 * The right-hand sidebar: a bar of tab icons, and a panel showing the open tab.
 *
 * Using it:
 *     1. Give the type its tabs in INFO_SIDEBAR_TABS (InfoSidebarTabs.jsx).
 *     2. Put <InfoSidebar type="..." /> on the page, after the content area.
 *     3. The content area beside it: flexGrow: 1, minWidth: 0, overflow: "clip",
 *        and no padding of its own (put padding on an inner box).
 *
 * Behaviour:
 *     - Closed: only the icon bar shows. The page keeps which tab is open.
 *     - Clicking a tab opens it; clicking it again, or Close panel, closes it.
 *     - The panel's header stays put while the tab's content scrolls.
 *     - Phones: opens across the page, up to the left sidebar's icon strip.
 *
 * Accessibility:
 *     - An aside named "Details".
 *     - The open tab's label is the panel's h2.
 *     - The panel is inert while closed, so Tab can't reach into it.
 *
 * Args:
 *     type: Which set of tabs to show, a key of INFO_SIDEBAR_TABS (e.g. "file").
 *     activeTab: The open tab's id, or null when closed.
 *     onTabChange: Called with the tab to open, or null to close.
 *     fileName: Optional. The chosen file's name, shown at the top of the panel.
 *     children: The open tab's content.
 *
 * Returns:
 *     The info sidebar.
 */


function InfoSidebar({ type, activeTab, onTabChange, fileName, children }) {
    // Tab icon type, selection
    const tabs = INFO_SIDEBAR_TABS[type]
    // The open tab's label (e.g. "Info"), for the panel heading
    const activeTabLabel = tabs.find((tab) => tab.id === activeTab)?.label

    // Click a tab to open it; click the active tab again to close the sidebar
    function handleTabClick(tab) {
        onTabChange(activeTab === tab ? null : tab)
    }

    return (
        < Box
            component="aside"
            aria-label="Details"
            sx={{
                display: "flex",
                width: activeTab
                    ? { xs: `calc(100vw - ${SIDEBAR_WIDTH_CLOSED}px)`, sm: INFO_SIDEBAR_WIDTH_OPEN }
                    : INFO_SIDEBAR_WIDTH_CLOSED,
                transition: (theme) =>
                    theme.transitions.create("width", {
                        duration: theme.transitions.duration.shortest,
                    }),
                overflow: "hidden",
                flexShrink: 0,
                bgcolor: "background.paper",
                borderLeft: (theme) => theme.shape.borderWidth,
                borderColor: "divider",
            }
            }
        >
            {/* Icon bar (tabs) */}
            < Box
                sx={{
                    width: INFO_TAB_BAR_WIDTH,
                    flexShrink: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 1,
                    py: 1,
                    borderRight: (theme) => theme.shape.borderWidth,
                    borderColor: "divider",
                }}
            >
                {tabs.map((tab) => (
                    <InfoSidebarTabButton
                        key={tab.id}
                        label={tab.label}
                        icon={tab.icon}
                        active={activeTab === tab.id}
                        onClick={() => handleTabClick(tab.id)}
                    />
                ))}
                <Divider sx={{ width: "100%", borderBottomWidth: (theme) => theme.shape.borderWidth }} />
            </Box >

            {/* Tab panel */}
            <Box inert={!activeTab} sx={{
                width: {
                    xs: `calc(100vw - ${SIDEBAR_WIDTH_CLOSED + INFO_SIDEBAR_WIDTH_CLOSED}px)`,
                    sm: INFO_PANEL_WIDTH,
                },
                flexShrink: 0,
                // Header on top, the scroll area fills the rest
                display: "flex",
                flexDirection: "column",
            }}>
                <InfoSidebarPanelHeader
                    tabLabel={activeTabLabel}
                    fileName={fileName}
                    onClose={() => onTabChange(null)}

                />
                <ScrollArea label="Sidebar content">{children}</ScrollArea>

            </Box >
        </Box >
    )
}

export default InfoSidebar
