import Modal from "./Modal";

export default function PdfPreviewModal({
  show,
  onClose,
  folder,
  selectedPdfs,
  currentIndex,
  setCurrentIndex,
}) {
  const goPrev = () =>
    setCurrentIndex((i) => (i > 0 ? i - 1 : selectedPdfs.length - 1));

  const goNext = () =>
    setCurrentIndex((i) => (i < selectedPdfs.length - 1 ? i + 1 : 0));

  return (
    <Modal show={show} onClose={onClose}>
      <div className="flex flex-col h-full">
        <div className="bg-gray-100 px-4 py-2 flex justify-between items-center shadow-sm">
          <span className="font-medium text-gray-700">
            {
              folder?.files.find(
                (pdf) => pdf.path === selectedPdfs[currentIndex]
              )?.name
            }
          </span>
          <span className="text-sm text-gray-600">
            {currentIndex + 1} / {selectedPdfs.length}
          </span>
        </div>

        <div className="flex-1 relative">
          <iframe
            src={selectedPdfs[currentIndex]}
            title="PDF Preview"
            className="w-full h-full border-0"
          />

          {selectedPdfs.length > 1 && (
            <>
              <button
                onClick={goPrev}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 
                 bg-gray-100 hover:bg-gray-300 text-gray-700 
                 rounded-lg px-4 py-2 shadow-md transition"
              >
                Prev
              </button>
              <button
                onClick={goNext}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 
                 bg-gray-100 hover:bg-gray-300 text-gray-700 
                 rounded-lg px-4 py-2 shadow-md transition"
              >
                Next
              </button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
