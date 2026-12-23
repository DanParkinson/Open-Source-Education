# Files

Files page: toolbar (view switcher, file path, New button) above the main content, info sidebar on the right. Page in `frontend/src/pages/FilesPage.jsx`, feature code in `frontend/src/features/files/`.

```jsx
// views: features/files/FilesViews.jsx
export const FILE_VIEWS = [
    { value: "all", label: "All files", icon: <InsertDriveFileOutlinedIcon /> },
]

// selected view: state in FilesPage, passed down
const [view, setView] = useState("all")
<FilesToolbar view={view} onViewChange={setView} />
```

## Toolbar (`features/files/toolbar/`)
| Component | What it's for |
|-----------|---------------|
| `FilesToolbar` | Layout: row 1 switcher; row 2 path (left) + New button (right, no action yet) |
| `FilesViewSwitcher` | Tabs, or a dropdown on phones. Props `view`, `onChange`. Labelled "File views" |
| `FilesPath` | Breadcrumbs, starting with the selected view. Prop `view`. "Folder" crumb is a placeholder |

## Folders
- Feature code: `src/features/<feature>/`. Shared components: `src/components/common/`. Pages: `src/pages/`.
