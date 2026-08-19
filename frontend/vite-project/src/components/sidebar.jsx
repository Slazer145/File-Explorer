import { createFile, createFolder, deleteFile, deleteFolder } from "./Api";
import { useState } from "react";

function FileTreeItem({ element, parentPath, setFileSelect, setFilePath, setFlag }) {
  const [filename, setFilename] = useState("");
  const [showFileInput, setShowFileInput] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [showFolderInput, setShowFolderInput] = useState(false);

  const currentPath = parentPath
    ? `${parentPath}/${element.name}`
    : element.name;

  async function handleKeyDown(e) {
    if (showFileInput && e.key === "Enter" && filename.trim()) {
      await createFile({ path: currentPath, name: filename.trim() });
      setFilename("");
      setShowFileInput(false);
      setFlag((prev) => !prev);
    } else if(showFolderInput && e.key === "Enter" && folderName.trim()){
      await createFolder({ path: currentPath, name: folderName.trim() });
      setFolderName("");
      setShowFolderInput(false);
      setFlag((prev) => !prev);
    } else if (e.key === "Escape") {
      setShowFileInput(false);
      setFilename("");
      setFolderName("");
      setShowFolderInput(false);
    }
  }

  function handleClick() {
    setFileSelect(true);
    setFilePath(currentPath);
  }

  async function handleFileDelete(){
    const res = await deleteFile({path: currentPath});
    setFlag((prev) => !prev);
    console.log(res);
  }

  async function handleFolderDelete(){
    const res = await deleteFolder({path: currentPath});
    setFlag((prev) => !prev);
    console.log(res);
  }

  return (
    <li className="listItems">
      {element.isFolder ? (
        <>
          <div className="lines">
            <span onClick={() => setFileSelect(false)}> 📂 {element.name}</span>
            <div>
              <button
                className="buttons"
                onClick={() => {
                  setShowFolderInput((prev) => !prev);
                }}
              >
                📂+
              </button>
              <button
                className="buttons"
                onClick={() => {
                  setShowFileInput((prev) => !prev);
                }}
              >
                📄+
              </button>
              <button 
                className="buttons" 
                onClick={() => handleFolderDelete()}> X </button>
            </div>
          </div>

          {showFileInput && (
            <div className="insert">
              <span> 📄 </span>
              <input
                type="text"
                placeholder="filename.txt"
                autoFocus
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={() => {
                  setFilename("");
                  setShowFileInput(false)}}
              />
            </div>
          )}

          {showFolderInput && (
            <div className="insert">
              <span> 📂 </span>
              <input
                type="text"
                placeholder="foldername"
                autoFocus
                value={folderName}
                onChange={(e) => setFolderName(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={() => {
                  setFolderName("");
                  setShowFolderInput(false)}}
              />
            </div>
          )}

          {element.children?.length > 0 && (
            <FileTree
              explorerData={element.children}
              parentPath={currentPath}
              setFileSelect={setFileSelect}
              setFilePath={setFilePath}
              setFlag={setFlag}
            />
          )}
        </>
      ) : (
        <div className="lines files">
          <span onClick={handleClick}> 📄 {element.name}</span>
          <button 
            className="buttons"
            onClick={() => handleFileDelete()}> X </button>
        </div>
      )}
    </li>
  );
}

function FileTree({
  explorerData,
  parentPath = "",
  setFileSelect,
  setFilePath,
  setFlag
}) {
  if (!explorerData || explorerData.length === 0) return null;

  return (
    <ul>
      {explorerData.map((element) => (
        <FileTreeItem
          key={element.name}
          element={element}
          parentPath={parentPath}
          setFileSelect={setFileSelect}
          setFilePath={setFilePath}
          setFlag={setFlag}
        />
      ))}
    </ul>
  );
}

export default function Sidebar({ explorerData, setFileSelect, setFilePath, setFlag }) {
  return (
    <div>
      <h3>📁 Explorer</h3>
      <FileTree
        explorerData={explorerData}
        setFileSelect={setFileSelect}
        setFilePath={setFilePath}
        setFlag={setFlag}
      />
    </div>
  );
}
