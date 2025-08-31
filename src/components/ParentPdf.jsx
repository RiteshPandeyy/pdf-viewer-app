import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import FolderList from "../components/FolderList";
import FileList from "../components/FileList";

export default function ParentPdf() {
  const [folders, setFolders] = useState([]);
  const [selectedPdfs, setSelectedPdfs] = useState([]);

  const { folderName } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/pdfs.json")
      .then((res) => res.json())
      .then((data) => setFolders(data))
      .catch((err) => console.error("Error loading PDFs:", err));
  }, []);

  const currentFolder = folderName
    ? folders.find((f) => f.folder === folderName)
    : null;

  return (
    <div className="space-y-6">
      {!currentFolder ? (
        <FolderList
          folders={folders}
          onSelectFolder={(folder) => {
            setSelectedPdfs([]);
            navigate(`/parent/${folder.folder}`);
          }}
        />
      ) : (
        <FileList
          folder={currentFolder}
          selectedPdfs={selectedPdfs}
          setSelectedPdfs={setSelectedPdfs}
          onBack={() => navigate("/parent")}
        />
      )}
    </div>
  );
}
