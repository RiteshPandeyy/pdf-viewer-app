import { useState } from "react";
import FileCard from "./FileCard";
import FileActions from "./FileActions";
import PdfPreviewModal from "./PdfPreviewModal";

export default function FileList({
  folder,
  selectedPdfs,
  setSelectedPdfs,
  onBack,
}) {
  const [showModal, setShowModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const togglePdf = (path) => {
    setSelectedPdfs((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
    );
  };

  
  const downloadSelected = () => {
    selectedPdfs.forEach((path) => {
      const link = document.createElement("a");
      link.href = path;
      link.download = path.split("/").pop();
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold mb-4">{folder.folder}</h2>
        <button
          onClick={onBack}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded"
        >
          ← Back
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {folder.files.map((pdf) => (
          <FileCard
            key={pdf.id}
            pdf={pdf}
            isSelected={selectedPdfs.includes(pdf.path)}
            togglePdf={togglePdf}
          />
        ))}
      </div>

      <FileActions
        folder={folder}
        selectedPdfs={selectedPdfs}
        setSelectedPdfs={setSelectedPdfs}
        onPreview={() => {
          setCurrentIndex(0);
          setShowModal(true);
        }}
        onDownload={downloadSelected}
      />

      <PdfPreviewModal
        show={showModal}
        onClose={() => setShowModal(false)}
        folder={folder}
        selectedPdfs={selectedPdfs}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />
    </>
  );
}
