import { useLayoutEffect } from "react";
import { mountPipeline } from "./pipelineEngine";
const stations = [
  ["Code", "GitHub", "code", "#bb92ff"],
  ["Build", "Jenkins", "build", "#93a4ff"],
  ["Test", "pytest", "test", "#63bcff"],
  ["Package", "Docker", "package", "#47ddff"],
  ["Deploy", "Kubernetes", "deploy", "#3de5c8"],
  ["Delivery", "AWS", "deliver", "#55f0ad"],
];
function Conveyor() {
  return (
    <div className="line" aria-hidden="true">
      <div className="cargo" id="cargo" data-load="code">
        <div className="editor">
          <span>def app():</span>
          <span> run()</span>
        </div>
        <div className="builder">
          <svg viewBox="0 0 32 32">
            <circle
              cx="16"
              cy="16"
              r="10"
              strokeWidth="6"
              strokeDasharray="3.85 4"
            />
            <circle cx="16" cy="16" r="7" strokeWidth="4" />
          </svg>
          <b>BUILD</b>
          <i></i>
        </div>
        <div className="checks">
          <span>Unit</span>
          <span>API</span>
          <span>Health</span>
        </div>
        <div className="image-stack">
          <i></i>
          <i></i>
          <i></i>
          <span>Docker</span>
        </div>
        <div className="shipping">
          <span>LIVE</span>
          <i></i>
          <i></i>
        </div>
      </div>
      <div className="treads"></div>
      <div className="wheels"></div>
      <div className="feet"></div>
    </div>
  );
}
export function Pipeline() {
  useLayoutEffect(mountPipeline, []);
  return (
    <div id="pipeline" aria-label="Interactive CI/CD pipeline">
      <div className="belt-head">
        <div>
          <div className="eyeline">
            <svg viewBox="0 0 24 24">
              <circle cx="6" cy="6" r="3" />
              <circle cx="18" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M6 9v6M18 9q0 6-10 6" />
            </svg>
            CI/CD demo <span>/ main</span>
          </div>
          <h2>From code to delivery</h2>
        </div>
        <button type="button" className="btn primary" id="run">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 4.9Q6 3 8 4L20 11Q22 12 20 13L8 20Q6 21 6 19Z"
              fill="currentColor"
            />
          </svg>
          <span>Run pipeline</span>
        </button>
      </div>
      <div className="factory">
        <div
          className="track"
          role="group"
          aria-label="Explore pipeline stages"
        >
          {stations.map(([name, engine, image, tone], index) => (
            <button
              type="button"
              key={name}
              className="stage"
              style={{ "--tone": tone }}
              aria-pressed={index === 0}
              aria-controls="inspector"
              data-state="ready"
            >
              <span className="picture">
                <img width="200" height="172" src={image + ".svg"} alt="" />
                <span className="signal" aria-hidden="true" />
              </span>
              <strong>{name}</strong>
              <span className="engine">{engine}</span>
            </button>
          ))}
          <Conveyor />
        </div>
      </div>
      <div className="console" id="inspector">
        <div className="bar">
          <h2>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m4 5 7 7-7 7M12 19h9" />
            </svg>
            Pipeline console
          </h2>
          <span id="state" role="status">
            Ready
          </span>
          <button id="explainRun" aria-controls="ask">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="5" width="14" height="14" rx="3" />
              <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3" />
              <path
                d="M12 7q0 5-5 5 5 0 5 5 0-5 5-5-5 0-5-5Z"
                fill="currentColor"
                stroke="none"
              />
            </svg>
            Explain run
          </button>
          <label>
            <input id="failure" type="checkbox" />
            Simulate test failure
          </label>
        </div>
        <div className="readout">
          <div id="output" aria-label="Simulated job log" tabIndex="0"></div>
          <div className="info">
            <h3 id="caption"></h3>
            <p id="note"></p>
            <a id="related" href="#projects">
              Explore projects
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
