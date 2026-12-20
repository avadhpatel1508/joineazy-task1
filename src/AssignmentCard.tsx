import {
  CalendarDays,
  Check,
  CodeXml,
  PenTool,
  Database,
  Network,
  Monitor,
  Globe,
  FileText,
  Pencil,
  Trash2,
  Users,
  ArrowUpRight,
  CircleCheck,
} from "lucide-react";
import type { Task } from "./model";
export type Panel =
  | "Switch account"
  | "New assignment"
  | "Edit assignment"
  | "Delete assignment?"
  | "Confirm submission"
  | "Student progress";
export const date = (s: string) =>
  new Date(s + "T12:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
export function Meter({ count, total }: { count: number; total: number }) {
  const percent = total ? Math.round((count / total) * 100) : 0;
  return (
    <div className="meter">
      <div className="flex justify-between gap-4 mb-2">
        <span>
          {count} of {total} submitted
        </span>
        <strong>{percent}%</strong>
      </div>
      <progress aria-label="Completion" value={percent} max={100} />
    </div>
  );
}
export function AssignmentCard({
  task: t,
  compact: view,
  admin,
  complete,
  status,
  launch,
}: {
  task: Task;
  compact: number;
  admin: boolean;
  complete: boolean;
  status: string;
  launch: (p: Panel, t: Task) => void;
}) {
  const Icon =
    [CodeXml, PenTool, Database, Network, Monitor, Globe][Number(t.id)] ??
    FileText;
  return (
    <article>
      {!view && (
        <span className={"subject color" + t.id}>
          <Icon size={26} />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center flex-wrap gap-2.5">
          <h3>{t.title}</h3>
          <span className={"status " + status}>
            {complete ? <CircleCheck size={14} /> : <i />}
            {status}
          </span>
        </div>
        {!view && <p className="muted whitespace-pre-wrap">{t.description}</p>}
        <div className="meta">
          <span className={status === "Overdue" ? "late" : ""}>
            <CalendarDays />
            Due {date(t.due)}
          </span>
          <a href={t.url} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 22" aria-hidden="true">
              <path fill="#16a765" d="M8 1h8L5 21 1 14Z" />
              <path fill="#ffbb00" d="M8 1h8l7 13h-8Z" />
              <path fill="#4285f4" d="M9 14h14l-4 7H5Z" />
            </svg>
            Open Drive
            <ArrowUpRight />
          </a>
        </div>
      </div>
      {admin ? (
        <div className="manage">
          <Meter count={t.submitted.length} total={t.assigned.length} />
          <div className="flex gap-4">
            <button onClick={() => launch("Student progress", t)}>
              <Users />
              View students
            </button>
            <button
              aria-label={"Edit " + t.title}
              onClick={() => launch("Edit assignment", t)}
            >
              <Pencil />
            </button>
            <button
              aria-label={"Delete " + t.title}
              onClick={() => launch("Delete assignment?", t)}
            >
              <Trash2 />
            </button>
          </div>
        </div>
      ) : (
        !complete && (
          <button
            className="primary submit"
            onClick={() => launch("Confirm submission", t)}
          >
            <Check />
            Yes, I have submitted
          </button>
        )
      )}
    </article>
  );
}
