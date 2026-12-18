import Window from "./Window";
import TerminalModule from "react-console-emulator";
import "./cli.scss";
const Terminal = TerminalModule.default || TerminalModule;

const commands = {
  echo: {
    description: "Echo a passed string.",
    usage: "echo <string>",
    fn: (...args) => args.join(" "),
  },
  about: {
    description: "Short bio",
    usage: "about",
    fn: () => [
      "👋 Hello — I'm a frontend developer building interactive UIs.",
      "⚡ I use React, Vite, and modern web tooling.",
    ],
  },
  projects: {
    description: "List featured projects",
    usage: "projects",
    fn: () => [
      "📁 Featured projects:",
      "• portfolio — https://example.com/portfolio",
      "• notes app — https://example.com/notes",
    ],
  },
  skills: {
    description: "Show skillset",
    usage: "skills",
    fn: () => "React · JavaScript · CSS · Node.js",
  },
  contact: {
    description: "Contact information",
    usage: "contact",
    fn: () => [
      "✉️  Email: hello@example.com",
      "👨‍💻 GitHub: https://github.com/yourname",
    ],
  },
};

const Cli = ({windowName, setWindowState}) => {
  const banner = [
    "  __  __                _       _       ",
    " |  \/  | ___  _ __ ___| | __ _| |_ ___ ",
    " | |\/| |/ _ \| '__/ _ \ |/ _` | __/ _ \ ",
    " | |  | | (_) | | |  __/ | (_| | ||  __/ ",
    " |_|  |_|\___/|_|  \___|_|\__,_|\__\___| ",
  ];

  const welcome = [
    ...banner,
    "",
    "Welcome to Marco's Portfolio CLI — explore my work interactively!",
    "",
    "Available commands:",
    ...Object.keys(commands).map((c) => `  • ${c}`),
    "",
    "Type `help` to see descriptions and usage for each command.",
  ];

  return (
    <Window windowName={windowName} setWindowState={setWindowState}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={welcome}
          promptLabel={"marco@React:~$"}
          promptLabelStyle={{ color: "#00ff00" }}
        />
      </div>
    </Window>
  );
};

export default Cli;
