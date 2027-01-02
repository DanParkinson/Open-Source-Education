/**
 * Finds the files whose name or folders contain the search text.
 *
 * Behaviour:
 *     - Ignores capitals, and spaces at the start and end.
 *     - Searches the path as the table shows it, so "Mathematics/Secondary" works too.
 *
 * Args:
 *     files: The files to search (shape: sampleData/FileRows).
 *     searchText: What the user typed.
 *
 * Returns:
 *     The matching files, in the same order. Every file if there's no text.
 */
function searchFiles(files, searchText) {
    const text = searchText.trim().toLowerCase()

    return files.filter((file) => {
        const fullPath = [...file.path, file.name].join("/")
        return fullPath.toLowerCase().includes(text)
    })
}

export default searchFiles
