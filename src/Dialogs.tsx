import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { X, Check } from "lucide-react";
import { students, professors, drive, day, type Task } from "./model";

export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog ref={ref} aria-labelledby="heading" onCancel={close}>
      <div className="flex justify-between items-center mb-5">
        <h2 id="heading">{title}</h2>
        <button aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
export function Accounts({
  user,
  choose,
}: {
  user: string;
  choose: (s: string) => void;
}) {
  return [students, professors].map((group, i) => (
    <section key={i}>
      <h3 className="muted mt-4 mb-1">
        {i ? "Professors (Admin)" : "Students"}
      </h3>
      {group.map((s) => (
        <button key={s} className="account" onClick={() => choose(s)}>
          <Avatar name={s} />
          {s}
          {s === user && <Check className="ml-auto" />}
        </button>
      ))}
    </section>
  ));
}
export function Avatar({ name }: { name: string }) {
  return <span className="avatar">{name.split(" ").map((s) => s[0])}</span>;
}
export function Editor({
  owner,
  task,
  save,
  close,
}: {
  owner: string;
  task?: Task;
  save: (t: Task) => void;
  close: () => void;
}) {
  const [assigned, set] = useState(task?.assigned ?? students);
  const [error, warn] = useState("");
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const field = (key: string) => String(data.get(key)).trim();
        if (!field("title") || !field("description"))
          return warn("Enter a title and description.");
        if (!drive(field("url")))
          return warn(
            "Use an HTTPS link from drive.google.com or docs.google.com.",
          );
        if (!assigned.length) return warn("Choose at least one student.");
        save({
          id: task?.id ?? crypto.randomUUID(),
          title: field("title"),
          description: field("description"),
          due: field("due"),
          url: field("url"),
          owner,
          assigned,
          submitted: [],
        });
      }}
    >
      <label>
        Title
        <input
          required
          maxLength={120}
          name="title"
          defaultValue={task?.title}
        />
      </label>
      <label>
        Description
        <textarea
          required
          rows={3}
          maxLength={1000}
          name="description"
          defaultValue={task?.description}
        />
      </label>
      <label>
        Due date
        <input
          required
          type="date"
          max="9999-12-31"
          name="due"
          defaultValue={task?.due ?? day(7)}
        />
      </label>
      <label>
        Google Drive link
        <input
          required
          type="url"
          name="url"
          placeholder="https://drive.google.com/…"
          defaultValue={task?.url}
        />
      </label>
      <fieldset>
        <legend>Assign to</legend>
        <label>
          <input
            type="checkbox"
            checked={assigned.length === students.length}
            onChange={(e) => set(e.target.checked ? students : [])}
          />
          All students
        </label>
        <div className="grid grid-cols-2 gap-x-2">
          {students.map((s) => (
            <label key={s}>
              <input
                type="checkbox"
                checked={assigned.includes(s)}
                onChange={(e) =>
                  set(
                    e.target.checked
                      ? [...assigned, s]
                      : assigned.filter((x) => x !== s),
                  )
                }
              />
              {s}
            </label>
          ))}
        </div>
      </fieldset>
      {task?.submitted.some((s) => !assigned.includes(s)) && (
        <p role="alert">Removing a student clears their confirmation.</p>
      )}
      {error && <p role="alert">{error}</p>}
      <footer>
        <button type="button" onClick={close}>
          Cancel
        </button>
        <button className="primary">
          {task ? "Save changes" : "Create assignment"}
        </button>
      </footer>
    </form>
  );
}
export function Roster({ task }: { task: Task }) {
  return (
    <>
      <h3>{task.title}</h3>
      <p className="muted mb-3">
        {task.submitted.length} of {task.assigned.length} submitted
      </p>
      {task.assigned.map((s) => (
        <div key={s} className="flex items-center justify-between py-3 gap-2">
          {s}
          <span className={task.submitted.includes(s) ? "done" : "muted"}>
            {task.submitted.includes(s) ? "Submitted" : "Not submitted"}
          </span>
        </div>
      ))}
    </>
  );
}
