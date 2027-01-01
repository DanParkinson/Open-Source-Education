// mui components
import Table from "@mui/material/Table"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import TableCell from "@mui/material/TableCell"
import TableBody from "@mui/material/TableBody"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"

// mui icons
import FolderIcon from "@mui/icons-material/Folder"

// hooks
import useIsPhone from "../../../../hooks/useIsPhone"


// The table's columns, in order
const COLUMNS = ["File Name", "Tags", "Updated"]

// Dates like "20 Dec 2026"
const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" })

// The headings' height in px: rows also use it to stay clear of them
const HEADER_HEIGHT = 30

const HEADER_CELL_SX = {
    height: HEADER_HEIGHT,
    py: 0,
    bgcolor: "tableHeader",
    typography: "medium",
    // MUI makes header cells bolder by default
    fontWeight: "fontWeightRegular",
    // File Name is 3 shares of the width, the other two are 1 each: 3 / 5
    "&:first-of-type": { width: "60%" },
}



/**
 * The Files table: one row per item (topic, curriculum, scheme of work).
 *
 * Columns:
 *     - File Name: folder icon, name, and the path (folders and name) underneath.
 *     - Tags: one chip each; they wrap when they don't fit.
 *     - Updated: the date only, in the reader's time zone.
 *     - Phones: only File Name shows.
 *
 * Behaviour:
 *     - Clicking anywhere on a row makes it the active one (the id is kept in FilesPage).
 *     - Row lines and the active row's fill come from the theme (MuiTableCell, MuiTableRow).
 *     - The headings stay at the top while the rows scroll (FilesMain's ScrollArea).
 * Accessibility:
 *     - A table named "Files"; the header cells are column headers.
 *     - The File Name cell heads its row.
 *     - aria-current marks the active row.
 *     - Tab reaches each row; Enter or Space makes it the active one.
 *
 * Args:
 *     rows: The files to show, one per row (shape: sampleData/FileRows).
 *     selectedId: The active file's id, or null.
 *     onSelect: Called with a file's id when its row is clicked, or chosen with Enter or Space.
 *
 * Returns:
 *     The table.
 */
function FilesTable({ rows, selectedId, onSelect }) {
    // Phones: only the first column (File Name) fits
    const isPhone = useIsPhone()
    const columns = isPhone ? COLUMNS.slice(0, 1) : COLUMNS

    // Enter or Space selects the row, like clicking it
    function handleKeyDown(event, id) {
        if (event.key === "Enter" || event.key === " ") {
            // Space would also scroll the page
            event.preventDefault()
            onSelect(id)
        }
    }

    return (
        <Table aria-label="Files" size="small" stickyHeader sx={{ tableLayout: "fixed" }}>
            <TableHead>
                <TableRow>
                    {columns.map((column) => (
                        <TableCell key={column} sx={HEADER_CELL_SX}>{column}</TableCell>
                    ))}
                </TableRow>
            </TableHead>
            <TableBody>
                {rows.map((row) => (
                    <TableRow
                        key={row.id}
                        hover
                        selected={row.id === selectedId}
                        // Tells screen readers which row is active
                        aria-current={row.id === selectedId ? "true" : undefined}
                        onClick={() => onSelect(row.id)}
                        // Lets Tab reach the row
                        tabIndex={0}
                        onKeyDown={(event) => handleKeyDown(event, row.id)}
                        sx={{
                            cursor: "pointer",
                            // Tabbing to a row scrolls it into view below the headings, not behind them
                            scrollMarginTop: HEADER_HEIGHT,
                        }}
                    >
                        {/* The name heads its row, so screen readers read it with each cell */}
                        <TableCell component="th" scope="row">
                            {/* Folder on the left, name and path stacked on its right */}
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <FolderIcon sx={{ color: "folder", fontSize: (theme) => theme.iconSize.large }} />
                                <Box>
                                    <Typography variant="medium" component="div">{row.name}</Typography>
                                    {/* Where the file sits, written like a file path */}
                                    <Typography variant="small" component="div" sx={{ color: "text.secondary" }}>
                                        {[...row.path, row.name].join("/")}
                                    </Typography>
                                </Box>
                            </Box>
                        </TableCell>
                        {!isPhone && (
                            <>
                                <TableCell>
                                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                        {row.tags.map((tag) => (
                                            <Chip key={tag} label={tag} size="small" />
                                        ))}
                                    </Box>
                                </TableCell>
                                <TableCell>{DATE_FORMAT.format(new Date(row.updated))}</TableCell>
                            </>
                        )}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

export default FilesTable
