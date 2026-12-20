import test from "node:test";
import assert from "node:assert/strict";
import {
  seed,
  students,
  professors,
  visible,
  drive,
  valid,
  update,
} from "../src/model.ts";
test("reject impossible deadlines and duplicate students in progress counts", () => {
  const [task] = seed().tasks;
  assert.equal(valid({ ...task, due: "2028-02-29" }), true);
  assert.equal(valid({ ...task, due: "2026-02-29" }), false);
  for (const field of ["assigned", "submitted"]) {
    const names = task[field];
    assert.equal(valid({ ...task, [field]: [...names, names[0]] }), false);
  }
});
test("scope follows ownership and student selection", () => {
  const { tasks } = seed();
  assert.equal(visible(tasks, students[0]).length, 6);
  assert.equal(visible(tasks, students[1]).length, 7);
  assert.equal(visible(tasks, professors[0]).length, 4);
  assert.equal(visible(tasks, professors[1]).length, 3);
});
test("submission is idempotent and limited to assigned students", () => {
  const s = seed(),
    t = s.tasks[0];
  const next = update(s, t, "submit");
  assert.equal(next.tasks[0].submitted.length, 4);
  assert.equal(update(next, t, "submit"), next);
  assert.equal(update(s, s.tasks[6], "submit"), s);
  assert.equal(update(s, t, "delete"), s);
});
test("only the owner can edit and delete, removed students lose their status", () => {
  const s = { ...seed(), user: professors[0] };
  const [own, other] = s.tasks;
  assert.equal(update(s, other, "delete"), s);
  assert.equal(update(s, { ...other, owner: s.user }, "save"), s);
  const next = update(s, { ...own, assigned: students.slice(0, 2) }, "save");
  assert.deepEqual(next.tasks[0].submitted, [students[1]]);
  assert.equal(update(s, own, "delete").tasks.length, 6);
});
test("only HTTPS Drive and Docs hosts are accepted", () => {
  assert.ok(drive("https://drive.google.com/folder"));
  assert.ok(!drive("https://drive.google.com.example.com/"));
  assert.ok(!drive("javascript:void(0)"));
});
