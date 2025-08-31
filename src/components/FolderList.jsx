export default function FolderList({ folders, onSelectFolder }) {
  return (
    <>
      <h2 className="text-2xl font-semibold mb-4">Parent Folders</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {folders.map((folder) => (
          <div
            key={folder.folder}
            onClick={() => onSelectFolder(folder)}
            className="p-6 bg-white rounded-lg border shadow hover:shadow-md cursor-pointer transition"
          >
            <span className="text-lg font-medium text-gray-700">
               {folder.folder}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
