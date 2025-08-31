export default function FileActions({
  folder,
  selectedPdfs,
  setSelectedPdfs,
  onPreview,
  onDownload,
}) {
  const selectAll = () => {
    if (selectedPdfs.length === folder.files.length) {
      setSelectedPdfs([]);
    } else {
      setSelectedPdfs(folder.files.map((pdf) => pdf.path));
    }
  };

  return (
    <div className="flex space-x-3 mt-4">
      <button
        onClick={selectAll}
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg shadow transition"
      >
        {selectedPdfs.length === folder.files.length
          ? "Deselect All"
          : "Select All"}
      </button>

      <button
        disabled={selectedPdfs.length === 0}
        onClick={onPreview}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow disabled:bg-gray-400 disabled:cursor-not-allowed transition"
      >
        Preview
      </button>

      <button
        disabled={selectedPdfs.length === 0}
        onClick={onDownload}
        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow disabled:bg-gray-400 disabled:cursor-not-allowed transition"
      >
        Download
      </button>
    </div>
  );
}
