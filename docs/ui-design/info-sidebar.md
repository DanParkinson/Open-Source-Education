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
- Phones: opens up to the left sidebar's icon strip.
- The content area next to it has no padding of its own (`flexGrow: 1, minWidth: 0, overflow: "hidden"`); put padding on an inner box.

## Components
| Component | What it's for |
|-----------|---------------|
| `InfoSidebar` | The sidebar: tab icon bar + panel, open/close state |
| `InfoSidebarTabs` | Tab presets for each type (`id`, `label`, `icon`) |
| `InfoSidebarTabButton` | One tab button: tooltip, highlighted when active |
| `InfoSidebarPanelHeader` | Top of the panel: tab name, file name, close button |
| `InfoSidebarConstants` | Sizes: border, tab bar, panel, open/closed widths |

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
    tabName={activeTab}
    fileName="example-file.pdf"
    onClose={() => setActiveTab(null)}
/>

// InfoSidebarConstants
import { INFO_PANEL_WIDTH } from "./InfoSidebarConstants"
```
