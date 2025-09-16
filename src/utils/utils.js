/**
 * Import files matching a glob pattern and filter by specific file paths
 * @param {string[]} filepaths - Array of file paths to include
 * @param {Object.<string, Function>} imports - Object where keys are file
 * paths and values are import functions
 */
export async function importFiles(filepaths, imports) {
  // Filter entries based on provided filepaths and await imports
  if (imports == undefined) {
    imports = import.meta.glob("@gallery/*.jpg");
  }
  const importedFiles = await Promise.all(
    Object.entries(imports)
      //just process the ones included in the filepaths
      .filter(([filepath, importFn]) => filepaths.includes(filepath))
      .map(async ([filepath, importFn]) => {
        const module = await importFn();
        return [filepath, module];
      })
  );

  return importedFiles;
}
