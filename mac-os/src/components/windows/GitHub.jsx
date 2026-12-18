import React from "react";
import githubData from "../../assets/github.json";
import Window from "./Window";
import "./github.scss";

const GitCard = ({
  data = {
    id: 1,
    image: "",
    title: "",
    description: "",
    tags: [],
    repolink: "",
    demolink: "",
  },
}) => {
  return (
    <div className="card">
      <img src={data.image} alt="" />
      <h1>{data.title}</h1>
      <p className="description">{data.description}</p>

      <div className="tags">
        {data.tags.map((tag, i) => (
          <p key={i} className="tag">
            {tag}
          </p>
        ))}
      </div>

      <div className="url">
        <a href={data.repolink}>Repository</a>
        {data.demolink && <a href={data.demolink}>Demo Link</a>}
      </div>
    </div>
  );
};

const GitHub = ({ setWindowState, windowName }) => {
  return (
    <Window windowName={windowName} setWindowState={setWindowState}>
      <div className="cards">
        {githubData.map((project) => (
          <GitCard key={project.id} data={project} />
        ))}
      </div>
    </Window>
  );
};

export default GitHub;
