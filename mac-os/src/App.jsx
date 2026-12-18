import { useState } from "react";
import "./app.scss";
import Doc from "./components/Doc";
import Nav from "./components/Nav";
import Cli from "./components/windows/Cli";
import GitHub from "./components/windows/GitHub";
import Note from "./components/windows/Note";
import Pdf from "./components/windows/Pdf";
import Spotify from "./components/windows/Spotify";

const App = () => {
  const [windowState, setWindowState] = useState({
    github: false,
    note: false,
    pdf: false,
    spotify: false,
    cli: false,
  });

  return (
    <main>
      <Nav />
      <Doc windowState={windowState} setWindowState={setWindowState} />
      {windowState.github && (
        <GitHub windowName="github" setWindowState={setWindowState} />
      )}
      {windowState.note && (
        <Note windowName="note" setWindowState={setWindowState} />
      )}
      {windowState.pdf && (
        <Pdf windowName="pdf" setWindowState={setWindowState} />
      )}
      {windowState.spotify && (
        <Spotify windowName="spotify" setWindowState={setWindowState} />
      )}
      {windowState.cli && (
        <Cli windowName="cli" setWindowState={setWindowState} />
      )}
    </main>
  );
};

export default App;
