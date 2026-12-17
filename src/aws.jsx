import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Theme } from "./Header";
import { Construction } from "./Construction";
import "./aws.css";

const steps = [
  [
    "Upload the site to S3",
    "S3 stores the HTML, CSS and JavaScript that a visitor’s browser downloads.",
  ],
  [
    "Create the database",
    "Amazon RDS runs MySQL inside the virtual private cloud (VPC). Only the app needs access to the data.",
  ],
  [
    "Deploy the app to EC2",
    "The application runs on EC2 servers. It handles API requests and reads and writes data in RDS.",
  ],
  [
    "Connect the load balancer",
    "The Application Load Balancer receives API requests and routes them to healthy EC2 targets.",
  ],
  [
    "Check the application",
    "After deployment, the load balancer sends GET /health to the app on EC2 and waits for a response.",
  ],
  [
    "Application healthy",
    "The app returned 200 OK, so the load balancer’s check passed. Other features need their own tests.",
  ],
  [
    "Application unavailable",
    "The app returned 503. Repeated failures can mark this target unhealthy. Restore the app and check again.",
  ],
];
const details = [
  [
    "Browser",
    "The browser loads files from S3 and sends API requests to the load balancer. It never connects directly to the database.",
  ],
  steps[0],
  steps[3],
  steps[2],
  steps[1],
];
const healthView =
  new URLSearchParams(location.search).get("view") === "health";
function Demo() {
  const [step, setStep] = useState(healthView ? 4 : 0);
  const [fail, setFail] = useState(false);
  const [selected, inspect] = useState(null);
  const [paused, setPaused] = useState(false);
  const done = step >= 5;
  const checking = step === 4;
  const [title, description] =
    selected === null ? steps[step] : details[selected];
  useEffect(() => {
    if (done || paused || selected !== null) return;
    const timer = setTimeout(
      () => setStep(checking ? (fail ? 6 : 5) : step + 1),
      checking ? 2100 : 3200,
    );
    return () => clearTimeout(timer);
  }, [step, paused, selected, fail, checking, done]);
  function run(start, simulate = false) {
    inspect(null);
    setPaused(false);
    setFail(simulate);
    setStep(start);
  }
  return (
    <>
      <header>
        <div className="wrap head">
          <a className="brand" href="./">
            ← Back to portfolio
          </a>
          <Theme />
        </div>
      </header>
      <main className="lab wrap">
        <div className="eyeline">AWS / Interactive simulation</div>
        <h1>{healthView ? "Application health" : "AWS infrastructure"}</h1>
        <p className="lab-lead">
          {healthView
            ? "A deployment can finish even when the app can’t serve requests. Here’s how a load balancer checks."
            : "Watch five builders assemble a web app. Each floor represents an AWS service."}
        </p>
        <div className="lab-grid">
          <figure>
            <Construction
              paused={paused || selected !== null}
              step={step}
              selected={selected}
              inspect={(i) => inspect(i === selected ? null : i)}
            />
            <figcaption>Tap a floor to see what it does.</figcaption>
          </figure>
          <section className="lab-info" aria-label="Simulation progress">
            <div className="lab-meter" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <i key={i} className={i <= step ? "lit" : ""} />
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <div className="lab-label">
                {selected !== null
                  ? "Service details"
                  : step < 4
                    ? "Build · " + (step + 1) + " / 4"
                    : "Health check"}
              </div>
              <h2>{title}</h2>
              <p>{description}</p>
              {step >= 4 && (
                <div className="lab-response" data-result={step}>
                  <code>GET /health</code>
                  <strong>
                    {checking
                      ? "Checking…"
                      : step === 5
                        ? "200 OK"
                        : "503 Service Unavailable"}
                  </strong>
                </div>
              )}
            </div>
            <div className="lab-actions">
              {selected !== null ? (
                <button className="btn primary" onClick={() => inspect(null)}>
                  {done ? "Back to result" : "Continue"}
                </button>
              ) : !done ? (
                <>
                  <button
                    className="btn primary"
                    onClick={() => setPaused(!paused)}
                  >
                    {paused ? "Resume" : "Pause"}
                  </button>
                  <button
                    className="btn"
                    onClick={() => {
                      setPaused(false);
                      setStep(checking ? (fail ? 6 : 5) : step + 1);
                    }}
                  >
                    {checking ? "Show result" : "Next step"}
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="btn primary"
                    onClick={() => run(4, step === 5)}
                  >
                    {step === 5 ? "Simulate failure" : "Restore & recheck"}
                  </button>
                  <button className="btn" onClick={() => run(0)}>
                    Replay build
                  </button>
                </>
              )}
            </div>
          </section>
        </div>
        <a className="lab-back" href="./#pipeline">
          See the CI/CD conveyor →
        </a>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<Demo />);
