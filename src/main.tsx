import { Auth } from "./Auth";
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
      localStorage.setItem(key, JSON.stringify({ ...next, user: "" }));
      sessionStorage.setItem(key, next.user);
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
          persist({ ...seed(), user: "" });
          return;
        }
        const saved: State = JSON.parse(data);
        saved.accounts ??= [];
        saved.user = sessionStorage.getItem(key) || "";
        if (
          !users.includes(saved.user) &&
          !saved.accounts.some((a) => a.name === saved.user)
        )
          saved.user = "";
        if (
          !Array.isArray(saved.accounts) ||
          !Array.isArray(saved.tasks) ||
          !saved.tasks.every((t) => valid(t, saved.accounts))
        )
          throw Error();
        set(saved);
        warn("");
      } catch {
        set(undefined);
        warn(
          "Saved assignments could not be read. Resetting removes local accounts and replaces your assignments with samples.",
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
            <button
              className="primary mt-4"
              onClick={() => persist({ ...seed(), user: "" })}
            >
              Reset sample data
            </button>
          </>
        ) : (
          "Loading assignments…"
        )}
      </main>
    );
  if (!state.user)
    return (
      <div data-theme="light">
        <Auth state={state} persist={persist} error={error} />
      </div>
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

import "./layout.css";
