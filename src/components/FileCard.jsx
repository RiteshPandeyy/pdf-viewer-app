export default function FileCard({ pdf, isSelected, togglePdf }) {
  return (
    <div
      className={`p-4 rounded-lg border shadow-sm transition ${
        isSelected
          ? "border-blue-500 bg-blue-50"
          : "border-gray-200 bg-white hover:bg-gray-50"
      }`}
    >
      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => togglePdf(pdf.path)}
          className="accent-blue-600"
        />
        <span className="font-medium text-gray-700">{pdf.name}</span>
      </div>
    </div>
  );
}
