import type { Account } from "./accounts";
export const students = [
  "Maya Patel",
  "Ethan Park",
  "Zoe Chen",
  "Arjun Shah",
  "Olivia Reed",
];
export const professors = ["Daniel Kim", "Sara Wilson"];
export const users = [...students, ...professors];
export type Task = {
  id: string;
  owner: string;
  title: string;
  description: string;
  due: string;
  url: string;
  assigned: string[];
  submitted: string[];
};
export function roster(accounts: Account[], role: "Student" | "Professor") {
  return [
    ...(role === "Student" ? students : professors),
    ...accounts.filter((a) => a.role === role).map((a) => a.name),
  ];
}
export type State = {
  accounts: Account[];
  user: string;
  tasks: Task[];
  dark: boolean;
};
export function day(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function seed(): State {
  const rows: [string, string, number, number, number[]][] = [
    [
      "Data Structures & Algorithms",
      "Implement a binary search tree and document its time complexity.",
      -2,
      0,
      [1, 2, 3],
    ],
    [
      "UI/UX Design Principles",
      "Design a mobile onboarding flow with three high-fidelity screens.",
      1,
      1,
      [2, 4],
    ],
    [
      "Database Management",
      "Create an ER diagram and schema for a library management system.",
      4,
      0,
      [3],
    ],
    [
      "Computer Networks",
      "Compare TCP and UDP using examples from real applications.",
      -1,
      0,
      [0, 2, 3, 4],
    ],
    [
      "Operating Systems",
      "Simulate round-robin scheduling and calculate average waiting time.",
      -4,
      0,
      [0, 1, 2, 3, 4],
    ],
    [
      "Web Development",
      "Build a responsive portfolio using semantic HTML and CSS.",
      -6,
      1,
      [0, 1, 3],
    ],
    [
      "Design Research",
      "Prepare five interview questions for a usability study.",
      6,
      1,
      [],
    ],
  ];
  return {
    accounts: [],
    user: students[0],
    dark: false,
    tasks: rows.map(([title, description, offset, owner, ids], i) => ({
      id: String(i),
      title,
      description,
      due: day(offset),
      owner: professors[owner],
      submitted: ids.map((j) => students[j]),
      assigned: i === 6 ? students.slice(1) : students,
      url: "https://drive.google.com/drive/my-drive",
    })),
  };
}
export function visible(tasks: Task[], user: string, accounts: Account[] = []) {
  return tasks.filter((t) =>
    roster(accounts, "Professor").includes(user)
      ? t.owner === user
      : t.assigned.includes(user),
  );
}
export function drive(url: string) {
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" &&
      ["drive.google.com", "docs.google.com"].includes(u.hostname)
    );
  } catch {
    return false;
  }
}
export function valid(t: Task, accounts: Account[] = []) {
  return (
    typeof t.id === "string" &&
    roster(accounts, "Professor").includes(t.owner) &&
    [t.title, t.description].every((s) => typeof s === "string" && s.trim()) &&
    typeof t.due === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(t.due) &&
    Number.isFinite(Date.parse(t.due)) &&
    new Date(t.due).toISOString().slice(0, 10) === t.due &&
    drive(t.url) &&
    Array.isArray(t.assigned) &&
    t.assigned.length > 0 &&
    new Set(t.assigned).size === t.assigned.length &&
    t.assigned.every((x) => roster(accounts, "Student").includes(x)) &&
    Array.isArray(t.submitted) &&
    new Set(t.submitted).size === t.submitted.length &&
    t.submitted.every((x) => t.assigned.includes(x))
  );
}
export function update(
  state: State,
  task: Task,
  action: "submit" | "save" | "delete",
): State {
  const { tasks, user } = state;
  const old = tasks.find((t) => t.id === task.id);
  if (action === "submit") {
    if (!old?.assigned.includes(user) || old.submitted.includes(user))
      return state;
    task = { ...old, submitted: [...old.submitted, user] };
  } else {
    if (
      !roster(state.accounts, "Professor").includes(user) ||
      task.owner !== user ||
      (old && old.owner !== user)
    )
      return state;
    task = {
      ...task,
      submitted: old?.submitted.filter((s) => task.assigned.includes(s)) ?? [],
    };
  }
  if (!valid(task, state.accounts)) throw Error("Check assignment fields");
  return {
    ...state,
    tasks:
      action === "delete"
        ? tasks.filter((t) => t.id !== task.id)
        : old
          ? tasks.map((t) => (t === old ? task : t))
          : [task, ...tasks],
  };
}
