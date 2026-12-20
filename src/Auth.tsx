import { useState } from "react";
import {
  GraduationCap,
  ArrowRight,
  Eye,
  EyeOff,
  BookOpen,
  Presentation,
  Mail,
  LockKeyhole,
  UserRound,
} from "lucide-react";
import { authenticate, demos, type Role } from "./accounts";
import type { State } from "./model";
import { Campus } from "./Campus";

export function Auth({
  state,
  persist,
  error,
}: {
  state: State;
  persist: (next: State) => boolean;
  error: string;
}) {
  const [signup, change] = useState(false);
  const [role, choose] = useState<Role>("Student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, toggle] = useState(false);
  const [warning, warn] = useState("");
  const [busy, wait] = useState(false);
  return (
    <main className="auth">
      <section className="poster">
        <div className="brand">
          <GraduationCap size={38} />
          Joineazy
        </div>
        <div className="pitch">
          <h2>
            Every assignment
            <br />
            in one place.
          </h2>
          <p>Track deadlines, confirm submissions and follow class progress.</p>
        </div>
        <Campus />
      </section>
      <section className="entry">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (busy) return;
            const data = new FormData(e.currentTarget);
            warn("");
            wait(true);
            try {
              const result = await authenticate(
                state.accounts,
                email.trim().toLowerCase(),
                password,
                signup
                  ? {
                      role,
                      name: String(data.get("name"))
                        .trim()
                        .replace(/\s+/g, " "),
                    }
                  : undefined,
              );
              persist({ ...state, ...result });
            } catch (err) {
              warn(err instanceof Error ? err.message : "Please try again.");
            } finally {
              wait(false);
            }
          }}
        >
          <h1>{signup ? "Create account" : "Welcome back"}</h1>
          <p className="muted">
            {signup
              ? "Choose your role to get started."
              : "Log in to your Joineazy account."}
          </p>
          {signup && (
            <>
              <div className="roles">
                {(["Student", "Professor"] as const).map((r, i) => (
                  <button
                    type="button"
                    key={r}
                    aria-pressed={role === r}
                    onClick={() => choose(r)}
                  >
                    {i ? <Presentation /> : <BookOpen />}
                    {r}
                  </button>
                ))}
              </div>
              <label>
                Full name
                <span>
                  <UserRound />
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    placeholder="Your full name"
                    maxLength={40}
                  />
                </span>
              </label>
            </>
          )}
          <label>
            Email address
            <span>
              <Mail />
              <input
                required
                autoComplete="username"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </span>
          </label>
          <label>
            Password
            <span>
              <LockKeyhole />
              <input
                required
                autoComplete={signup ? "new-password" : "current-password"}
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={
                  signup ? "At least 8 characters" : "Enter your password"
                }
              />
              <button
                type="button"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => toggle(!show)}
              >
                {show ? <EyeOff /> : <Eye />}
              </button>
            </span>
          </label>
          {signup && (
            <small>Local demo only. Use a unique test password.</small>
          )}
          {(warning || error) && <p role="alert">{warning || error}</p>}
          <button disabled={busy} className="primary ts-button">
            {busy ? "Please wait…" : signup ? "Create account" : "Log in"}
            <ArrowRight />
          </button>
          <div className="flip">
            {signup ? "Already have an account?" : "New to Joineazy?"}{" "}
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                change(!signup);
                warn("");
                toggle(false);
                setPassword("");
                setEmail("");
              }}
            >
              {signup ? "Log in" : "Sign up"}
            </button>
          </div>
          {!signup && (
            <div className="samples">
              <p>Try a demo account</p>
              <div className="roles">
                {[demos[0], demos[5]].map((d, i) => (
                  <button
                    type="button"
                    key={d.email}
                    onClick={() => {
                      setEmail(d.email);
                      setPassword(d.password);
                      warn("");
                      toggle(false);
                    }}
                  >
                    {i ? <Presentation /> : <BookOpen />}
                    {d.role}
                  </button>
                ))}
              </div>
              <small>Select a role to fill in the demo credentials.</small>
            </div>
          )}
        </form>
      </section>
    </main>
  );
}
