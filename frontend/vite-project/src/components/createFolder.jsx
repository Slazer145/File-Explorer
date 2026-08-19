import "../App.css";
import Sidebar from "./sidebar";
import Textarea from "./textarea";
import { getExplorerData } from "./Api";
import { useEffect, useState } from "react";

export default function CreateFolder() {
  
  const [explorerData, setExplorerData] = useState([]);
  const [text, setText] = useState("No File is selected");
  const [fileselect, setFileSelect] = useState(false);
  const [filePath, setFilePath] = useState("");
  const [flag, setFlag] = useState(false);

  async function getData() {
    const res = await getExplorerData();
    setExplorerData(res.data);
  }

  useEffect(() => {
    getData();
  }, [flag]);

  return (
    <div className="container">
      <div className="sidebar">
        <Sidebar explorerData={explorerData} setFileSelect={setFileSelect} setFilePath={setFilePath} setFlag={setFlag}/>
      </div>
      <div className="textarea">
        <Textarea fileselect={fileselect} filePath={filePath} text={text} setText={setText}/>
      </div>
    </div>
  );
}
