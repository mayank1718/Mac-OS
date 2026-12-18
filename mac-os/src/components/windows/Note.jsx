import { useState } from "react";
import Markdown from "react-markdown";
import Window from "./Window";
import { atelierDuneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import noteContent from "/txt/note.txt?raw";
import "./note.scss";
import SyntaxHighlighter from "react-syntax-highlighter";

const Note = ({windowName, setWindowState}) => {
  const [markdown, setMarkdown] = useState(noteContent);

  return (
    <Window windowName={windowName} setWindowState={setWindowState}>
      <div className="note-window">
        {markdown ? (
          <SyntaxHighlighter language="typescript" style={atelierDuneDark}>
            {markdown}
          </SyntaxHighlighter>
        ) : (
          <p>Loading</p>
        )}
      </div>
    </Window>
  );
};

export default Note;
