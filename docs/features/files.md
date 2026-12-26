# Files

Files page: toolbar (view switcher, file path, Quick filters + New buttons), then the main area (quick filters, search, content box), info sidebar on the right. Page in `frontend/src/pages/FilesPage.jsx`, feature code in `frontend/src/features/files/`.

```jsx
// views: features/files/FilesViews.jsx
export const FILE_VIEWS = [
    { value: "all", label: "All files", icon: <InsertDriveFileOutlinedIcon /> },
]

// state in FilesPage, passed down
const [view, setView] = useState("all")
const [quickFiltersOpen, setQuickFiltersOpen] = useState(!isPhone)  // starts hidden on phones
const [quickFilter, setQuickFilter] = useState(null)                // null = none chosen

// phone check: hooks/useIsPhone.jsx (under the theme's sm breakpoint, 600px)
const isPhone = useIsPhone()
```

## Toolbar (`features/files/toolbar/`)
| Component | What it's for |
|-----------|---------------|
| `FilesToolbar` | Layout: row 1 switcher; row 2 path (left) + Quick filters and New buttons (right; New has no action yet) |
| `FilesViewSwitcher` | Tabs, or a dropdown on phones. Props `view`, `onChange`. Labelled "File views" |
| `FilesPath` | Breadcrumbs, starting with the selected view (skipped on phones). Prop `view`. "Folder" crumb is a placeholder |

- Quick filters button: only while the quick filters are hidden; shows them again. Pale green while a filter is chosen.
- Phones: New and Quick filters are icon-only `IconButton`s with an `aria-label`.

## Main area (`features/files/main/`)
| Component | What it's for |
|-----------|---------------|
| `FilesMain` | Layout: filter area (quick filters + search, border only while quick filters show) joined to the white content box (empty for now) |
| `FilesQuickFilters` | Section in a `Collapse`. Header "Quick filters" + Hide. Cards in a `RadioGroup` named "Quick filters"; clicking the chosen card again clears it. Props `open`, `onHide`, `selected`, `onSelect` |
| `FilesQuickFilterCard` | One filter: whole card is a `<label>` around its radio. Props `id`, `icon`, `title`, `description` |
| `FilesSearchbar` | Pill-shaped search: "Search" label part (icon only on phones) + search box named "Search files". No search yet |

## Folders
- Feature code: `src/features/<feature>/`. Shared components: `src/components/common/`. Pages: `src/pages/`.
