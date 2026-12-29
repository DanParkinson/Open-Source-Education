# Files

Files page: toolbar (view switcher, file path, Quick filters + New buttons), then the main area (quick filters, search, content box with the filter panel on its left), info sidebar on the right. Page in `frontend/src/pages/FilesPage.jsx`, feature code in `frontend/src/features/files/`.

```jsx
// views: features/files/FilesViews.jsx
export const FILE_VIEWS = [
    { value: "all", label: "All files", icon: <InsertDriveFileOutlinedIcon /> },
]

// state in FilesPage, passed down
const [view, setView] = useState("all")
const [quickFiltersOpen, setQuickFiltersOpen] = useState(!isPhone)  // starts hidden on phones
const [quickFilter, setQuickFilter] = useState(null)                // null = none chosen
const [selectedFilters, setSelectedFilters] = useState({})          // ticked filters: { examBoard: ["aqa"] }

// state in FilesMain (layout)
const [filtersOpen, setFiltersOpen] = useState(!isPhone)            // filter panel starts collapsed on phones

// phone check: hooks/useIsPhone.jsx (under the theme's sm breakpoint, 600px)
const isPhone = useIsPhone()
```

## Toolbar (`features/files/toolbar/`)
| Component | What it's for |
|-----------|---------------|
| `FilesToolbar` | Layout: row 1 switcher; row 2 path (left) + Quick filters and New buttons (right; New is disabled until it has an action) |
| `FilesViewSwitcher` | Tabs, or a dropdown on phones. Props `view`, `onChange`. Labelled "File views" |
| `FilesPath` | Breadcrumbs, starting with the selected view (skipped on phones). Prop `view`. "Folder" crumb is a placeholder |

- Quick filters button: only while the quick filters are hidden; shows them again. Pale green while a filter is chosen. `aria-controls` the section, `aria-expanded="false"`.
- Focus: Hide moves focus to Quick filters, Quick filters moves it to Hide (each component focuses its own button on the open/closed change, not on page load).
- Phones: New and Quick filters are icon-only `IconButton`s with an `aria-label`.

## Main area (`features/files/main/`)
| Component | What it's for |
|-----------|---------------|
| `FilesMain` | Layout: filter area (quick filters + search, border only while quick filters show) joined to the white content box: filter column on the left (240px, 100% on phones; 48px / 40px collapsed) |
| `quickfilters/FilesQuickFilters` | Section in a `Collapse`. Section `id` and heading id in `FilesQuickFiltersConstants`; named by its `h2` "Quick filters". Header: the `h2` + Hide (`aria-controls`, `aria-expanded`). Cards in a `RadioGroup` named "Quick filters"; clicking the chosen card again clears it. Props `open`, `onHide`, `selected`, `onSelect` |
| `quickfilters/FilesQuickFilterCard` | One filter: whole card is a `<label>` around its radio, named by the title, described by the description (`aria-describedby`). Props `id`, `icon`, `title`, `description` |
| `FilesSearchbar` | Pill-shaped search: "Search" label part (icon only on phones) + search box named "Search files", in a search landmark (`role="search"`). No search yet |

## Filter panel (`features/files/main/filters/`)
| Component | What it's for |
|-----------|---------------|
| `FilesFilterPanel` | `section` named "Filters", full height of the column. Header stays put; below it (only while open) a `ScrollArea` "Filter options" with a section per item in `sections`, then Add filters (no action yet). Count = ticks across all sections. Props `open`, `onToggle`, `onClear`, `sections`, `selectedFilters`, `onFiltersChange(sectionId, values)` |
| `FilesFilterHeader` | `h2` Filters, count pill (read out as "N filters applied"), Clear (disabled at 0), collapse/expand toggle. Props `open`, `appliedCount`, `onClear`, `onToggle` |
| `FilesFilterSection` | `h3` name, checkboxes in a group named by it. Long sections: first `VISIBLE_OPTIONS` + Show more/less, search button opens a search box (closing clears it). Clear when something's ticked. Props `section`, `selected`, `onChange(values)` |

```js
// a section, shaped like the data Django will send
{ id: "examBoard", label: "Exam board", type: "checkbox", options: [{ value: "aqa", label: "AQA" }] }
```

- Sample sections: `src/sampleData/FilterSections.jsx` (`SAMPLE_FILTER_SECTIONS`), passed in from `FilesMain` until real data.
- `VISIBLE_OPTIONS` (4): `filters/FilesFilterConstants.jsx`.

## Folders
- Feature code: `src/features/<feature>/`. Shared components: `src/components/common/`. Pages: `src/pages/`. Sample data: `src/sampleData/`.
