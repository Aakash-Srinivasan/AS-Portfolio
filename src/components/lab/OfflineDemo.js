import React, { useEffect, useReducer, useRef, useState } from "react";

// Generic, in-memory illustration of an offline-first write path:
// write locally first, queue while offline, flush the queue when back online.

const initialState = {
  online: true,
  nextId: 1,
  items: [],
  log: ["Online. Writes sync immediately."],
};

const stamp = () => new Date().toLocaleTimeString([], { hour12: false });

function reducer(state, action) {
  switch (action.type) {
    case "toggle": {
      const online = !state.online;
      return {
        ...state,
        online,
        // An in-flight sync cannot complete without a connection, so it goes
        // back to the queue.
        items: online
          ? state.items
          : state.items.map((item) =>
              item.status === "syncing" ? { ...item, status: "queued" } : item
            ),
        log: [
          `${stamp()}  ${online ? "Connection restored. Flushing the queue." : "Connection lost. Writes are saved locally and queued."}`,
          ...state.log,
        ].slice(0, 8),
      };
    }
    case "add": {
      const item = {
        id: state.nextId,
        title: action.title,
        amount: action.amount,
        status: state.online ? "syncing" : "queued",
      };
      return {
        ...state,
        nextId: state.nextId + 1,
        items: [item, ...state.items],
        log: [
          `${stamp()}  Saved "${item.title}" locally${state.online ? ", syncing" : ", queued for sync"}.`,
          ...state.log,
        ].slice(0, 8),
      };
    }
    case "synced":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, status: "synced" } : item
        ),
        log: [`${stamp()}  Synced item ${action.id}.`, ...state.log].slice(0, 8),
      };
    case "flush":
      return {
        ...state,
        items: state.items.map((item) =>
          item.status === "queued" ? { ...item, status: "syncing" } : item
        ),
      };
    case "reset":
      return initialState;
    default:
      return state;
  }
}

export default function OfflineDemo() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [title, setTitle] = useState("Coffee");
  const [amount, setAmount] = useState("4.50");
  const [error, setError] = useState(null);
  const titleRef = useRef(null);
  const amountRef = useRef(null);
  const errorId = "offline-demo-error";
  const timers = useRef([]);

  // Items marked "syncing" finish after a short delay, one after another.
  useEffect(() => {
    if (!state.online) return undefined;
    const syncing = state.items.filter((item) => item.status === "syncing");
    syncing.forEach((item, index) => {
      const timer = window.setTimeout(
        () => dispatch({ type: "synced", id: item.id }),
        500 + index * 350
      );
      timers.current.push(timer);
    });
    return () => {
      timers.current.forEach(window.clearTimeout);
      timers.current = [];
    };
  }, [state.online, state.items]);

  const onToggle = () => {
    const goingOnline = !state.online;
    dispatch({ type: "toggle" });
    if (goingOnline) dispatch({ type: "flush" });
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const trimmed = title.trim();
    const value = Number(amount);
    if (!trimmed) {
      setError({ field: "title", message: "Enter a name for the expense." });
      titleRef.current?.focus();
      return;
    }
    if (!amount || Number.isNaN(value) || value <= 0) {
      setError({ field: "amount", message: "Enter an amount greater than zero." });
      amountRef.current?.focus();
      return;
    }
    setError(null);
    dispatch({ type: "add", title: trimmed, amount: value });
    setTitle("");
  };

  const queued = state.items.filter((item) => item.status === "queued");

  return (
    <div className="offline-demo">
      <div className="offline-demo__bar">
        <button
          type="button"
          className="switch"
          role="switch"
          aria-checked={state.online}
          onClick={onToggle}
        >
          <span className="switch__track" aria-hidden="true">
            <span className="switch__thumb" />
          </span>
          <span>{state.online ? "Online" : "Offline"}</span>
        </button>
        <span className={`badge badge--${state.online ? "ok" : "warn"}`}>
          {queued.length} queued
        </span>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => dispatch({ type: "reset" })}
        >
          <span>Reset</span>
        </button>
      </div>

      <form className="offline-demo__form" onSubmit={onSubmit} noValidate>
        <label>
          <span>Expense</span>
          <input
            ref={titleRef}
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (error?.field === "title") setError(null);
            }}
            aria-invalid={error?.field === "title" ? "true" : undefined}
            aria-describedby={error ? errorId : undefined}
          />
        </label>
        <label>
          <span>Amount</span>
          <input
            type="number"
            ref={amountRef}
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => {
              setAmount(event.target.value);
              if (error?.field === "amount") setError(null);
            }}
            aria-invalid={error?.field === "amount" ? "true" : undefined}
            aria-describedby={error ? errorId : undefined}
          />
        </label>
        <button type="submit" className="btn btn--primary">
          <span>Add expense</span>
        </button>
      </form>
      <p id={errorId} className="demo-error" role="alert">
        {error ? error.message : ""}
      </p>

      <div className="offline-demo__grid">
        <div>
          <h4>Local database</h4>
          {state.items.length === 0 ? (
            <p className="muted">No items yet.</p>
          ) : (
            <ul className="offline-list">
              {state.items.map((item) => (
                <li key={item.id}>
                  <span>
                    {item.title} <span className="muted">${item.amount.toFixed(2)}</span>
                  </span>
                  <span className={`badge badge--${item.status}`}>{item.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h4>Event log</h4>
          <ul className="offline-log" aria-live="polite">
            {state.log.map((line, index) => (
              <li key={`${index}-${line}`}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
