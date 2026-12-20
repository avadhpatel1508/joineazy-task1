import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { seed, users, valid, type State } from "./model";
import { Dashboard } from "./Dashboard";
import "./font.css";
import "./style.css";
const key = "joineazy-v1";
function App() {
  const [state, set] = useState<State>();
  const [error, warn] = useState("");
  function persist(next: State) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      set(next);
      warn("");
      return true;
    } catch {
      warn("Could not save. Check browser storage and try again.");
      return false;
    }
  }
  useEffect(() => {
    function load() {
      try {
        const data = localStorage.getItem(key);
        if (!data) {
          persist(seed());
          return;
        }
        const saved: State = JSON.parse(data);
        if (
          !users.includes(saved.user) ||
          !Array.isArray(saved.tasks) ||
          !saved.tasks.every(valid)
        )
          throw Error();
        set(saved);
        warn("");
      } catch {
        set(undefined);
        warn(
          "Saved assignments could not be read. Resetting replaces local data with sample assignments.",
        );
      }
    }
    load();
    const sync = (e: StorageEvent) => {
      if (e.key === key || e.key === null) load();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  if (!state)
    return (
      <main className="py-12">
        {error ? (
          <>
            <p role="alert">{error}</p>
            <button className="primary mt-4" onClick={() => persist(seed())}>
              Reset sample data
            </button>
          </>
        ) : (
          "Loading assignments…"
        )}
      </main>
    );
  return (
    <div data-theme={state.dark ? "dark" : "light"}>
      <Dashboard
        key={state.user}
        state={state}
        persist={persist}
        error={error}
      />
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
