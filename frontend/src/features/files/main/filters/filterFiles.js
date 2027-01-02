/**
 * Finds the files that match the ticked filters.
 *
 * Behaviour:
 *     - Ticks in one section: a file needs at least one of them.
 *     - Ticks in different sections: a file has to match every section.
 *     - A section with nothing ticked is ignored.
 *
 * Args:
 *     files: The files to filter (shape: sampleData/FileRows).
 *     selectedFilters: Ticked values per section id, e.g. { phase: ["primary"] }.
 *         Each section id is also the name of a field on the file.
 *
 * Returns:
 *     The matching files, in the same order.
 */
function filterFiles(files, selectedFilters) {
    // Only the sections with something ticked, as [id, values] pairs
    const activeSections = Object.entries(selectedFilters).filter(([, values]) => values.length > 0)

    return files.filter((file) =>
        activeSections.every(([sectionId, values]) => {
            // One value (phase) or a list (tags): make both a list
            const fileValues = [file[sectionId]].flat()
            return values.some((value) => fileValues.includes(value))
        })
    )
}

export default filterFiles
