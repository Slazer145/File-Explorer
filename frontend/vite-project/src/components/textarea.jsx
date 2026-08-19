import { readFile, updateFile } from "./Api";
import { useEffect, useState } from "react";

export default function Textarea({ fileselect, filePath, setText, text }) {
  useEffect(() => {
    displayText();
  }, [filePath]);

  async function displayText() {
    if (!filePath) return null;
    try {
      const res = await readFile(filePath);
      setText(res.data.content);
    } catch (error) {
      console.error(error);
    }
  }

  async function updateFileText(e) {
    if (text === "No File is selected") return null;
    if (e.key === "Enter") {
      try {
        const res = await updateFile({ path: filePath, data: text });
      } catch (error) {
        console.error(error);
      }
    }
  }

  return fileselect ? (
    <textarea
      value={text}
      onKeyDown={(e) => updateFileText(e)}
      onChange={(e) => setText(e.target.value)}
    ></textarea>
  ) : (
    <textarea value="No File is selected" readOnly={true}></textarea>
  );
}
