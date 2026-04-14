import React, { useState, useEffect } from "react";

function TextEditor() {

  // 1. App State
  const [noteContent, setNoteContent] = useState("");

  // 4. Effect (Load from localStorage on first render)
  useEffect(() => {
    const savedContent = localStorage.getItem("editorContent");
    if (savedContent) {
      setNoteContent(savedContent);
    }
  }, []);

  // 3. Effect (Save to localStorage whenever noteContent changes)
  useEffect(() => {
    localStorage.setItem("editorContent", noteContent);
  }, [noteContent]);

  // 5. Clear function
  const handleClear = () => {
    setNoteContent("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Simple Text Editor</h2>

      {/* 2. Controlled textarea */}
      <textarea
        value={noteContent}
        onChange={(e) => setNoteContent(e.target.value)}
        rows="10"
        cols="50"
        placeholder="Start typing..."
      />

      <br /><br />

      <button onClick={handleClear}>Clear Note</button>
    </div>
  );
}

export default TextEditor;