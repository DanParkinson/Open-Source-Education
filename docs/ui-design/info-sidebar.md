# Info sidebar

Right-hand sidebar with a bar of tab icons and a panel showing information about the selected item. Code in `frontend/src/components/common/infoSidebar/`.

## Using it
```jsx
// 1. tabs for a type: InfoSidebarTabs.jsx
folder: [
    { id: "info", label: "Info", icon: <InfoOutlinedIcon /> },
],

// 2. on a page, after the content area
<InfoSidebar type="folder" />
```
- Starts closed. Click a tab to open it; click it again or the close button to close.
- The `aside` is named "Details"; the open tab's `label` is the panel's `h2`.
- Phones: opens up to the left sidebar's icon strip.
- The content area next to it has no padding of its own (`flexGrow: 1, minWidth: 0, overflow: "hidden"`); put padding on an inner box.

## Components
| Component | What it's for |
|-----------|---------------|
| `InfoSidebar` | The sidebar: tab icon bar + panel, open/close state |
| `InfoSidebarTabs` | Tab presets for each type (`id`, `label`, `icon`) |
| `InfoSidebarTabButton` | One tab button: tooltip, highlighted when active |
| `InfoSidebarPanelHeader` | Top of the panel: tab name (`h2`), file name, close button |
| `InfoSidebarConstants` | Sizes: tab bar, panel, open/closed widths |

```jsx
// InfoSidebar
<InfoSidebar type="file" />

// InfoSidebarTabs
export const INFO_SIDEBAR_TABS = {
    file: [
        { id: "info", label: "Info", icon: <InfoOutlinedIcon /> },
    ],
}

// InfoSidebarTabButton
<InfoSidebarTabButton
    label="Info"
    icon={<InfoOutlinedIcon />}
    active={activeTab === "info"}
    onClick={() => handleTabClick("info")}
/>

// InfoSidebarPanelHeader
<InfoSidebarPanelHeader
    tabLabel={activeTabLabel}
    fileName="example-file.pdf"
    onClose={() => setActiveTab(null)}
/>

// InfoSidebarConstants
import { INFO_PANEL_WIDTH } from "./InfoSidebarConstants"
```
