import React, { useEffect, useRef, useState } from "react";

// An illustrative automated flow, written in the style of a Maestro test, run
// against a simulated medication reminder screen. Nothing here is real app code.

const STEPS = [
  { command: "launchApp", text: null, expect: "home" },
  { command: "assertVisible", text: "Today's doses", expect: "home" },
  { command: "tapOn", text: "Take", expect: "taken" },
  { command: "assertVisible", text: "Taken", expect: "taken" },
  { command: "tapOn", text: "Snooze", expect: "snoozed" },
  { command: "assertVisible", text: "Snoozed for 10 minutes", expect: "snoozed" },
];

const FAILING_STEP_TEXT = "Dose missed";

const SCREENS = {
  idle: { title: "App closed", status: "" },
  home: { title: "Today's doses", status: "Vitamin D, 08:00" },
  taken: { title: "Today's doses", status: "Taken" },
  snoozed: { title: "Today's doses", status: "Snoozed for 10 minutes" },
};

const formatStep = (step) =>
  step.text ? `- ${step.command}: "${step.text}"` : `- ${step.command}`;

export default function TestingDemo() {
  const [injectFailure, setInjectFailure] = useState(false);
  const [cursor, setCursor] = useState(-1);
  const [results, setResults] = useState([]);
  const [running, setRunning] = useState(false);
  const [screen, setScreen] = useState("idle");
  const timer = useRef(null);

  const steps = injectFailure
    ? [...STEPS, { command: "assertVisible", text: FAILING_STEP_TEXT, expect: "snoozed" }]
    : STEPS;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const run = () => {
    window.clearTimeout(timer.current);
    setResults([]);
    setScreen("idle");
    setRunning(true);
    setCursor(0);

    const advance = (index, collected) => {
      if (index >= steps.length) {
        setRunning(false);
        setCursor(-1);
        return;
      }
      const step = steps[index];
      const failed = step.text === FAILING_STEP_TEXT;
      const next = [...collected, failed ? "failed" : "passed"];
      setCursor(index);
      timer.current = window.setTimeout(() => {
        if (!failed) setScreen(step.expect);
        setResults(next);
        if (failed) {
          setRunning(false);
          setCursor(-1);
          return;
        }
        advance(index + 1, next);
      }, 600);
    };

    advance(0, []);
  };

  const passed = results.filter((value) => value === "passed").length;
  const finished = !running && results.length > 0;
  const failed = results.includes("failed");

  return (
    <div className="testing-demo">
      <div className="testing-demo__grid">
        <div>
          <h4>Flow</h4>
          <ol className="flow-list" aria-label="Automated test steps">
            {steps.map((step, index) => {
              const result = results[index];
              const state = result || (index === cursor && running ? "running" : "pending");
              return (
                <li key={`${step.command}-${step.text}-${index}`} className={`flow-list__item flow-list__item--${state}`}>
                  <code>{formatStep(step)}</code>
                  <span className="flow-list__state">{state}</span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="phone" aria-label="Simulated reminder screen">
          <div className="phone__screen">
            <p className="phone__title">{SCREENS[screen].title}</p>
            {screen === "idle" ? (
              <p className="muted">Run the flow to launch the app.</p>
            ) : (
              <div className="phone__card">
                <p>{SCREENS[screen].status}</p>
                <div className="phone__buttons">
                  <span className="phone__btn">Take</span>
                  <span className="phone__btn phone__btn--alt">Snooze</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="demo-controls">
        <div className="demo-controls__group">
          <button type="button" className="btn btn--primary" onClick={run} disabled={running}>
            <span>{running ? "Running..." : "Run flow"}</span>
          </button>
          <label className="check">
            <input
              type="checkbox"
              checked={injectFailure}
              onChange={(event) => {
                setInjectFailure(event.target.checked);
                setResults([]);
                setCursor(-1);
                setScreen("idle");
              }}
              disabled={running}
            />
            <span>Add a failing assertion</span>
          </label>
        </div>
        <p className="demo-status" role="status" aria-live="polite">
          {finished
            ? failed
              ? `Flow failed: ${passed} of ${steps.length} steps passed. The last assertion could not find its text.`
              : `Flow passed: ${passed} of ${steps.length} steps.`
            : "Ready"}
        </p>
      </div>
    </div>
  );
}
