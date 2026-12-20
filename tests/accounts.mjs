import test from "node:test";
import assert from "node:assert/strict";
import { authenticate, demos } from "../src/accounts.ts";
import { roster, seed, update, visible } from "../src/model.ts";

test("each demo has its own login and rejects other passwords", async () => {
  assert.equal(new Set(demos.map((d) => d.password)).size, 7);
  for (const d of demos) {
    assert.equal((await authenticate([], d.email, d.password)).user, d.name);
    await assert.rejects(authenticate([], d.email, "wrong"), /Incorrect/);
  }
});
test("signup persists a verifier, rejects duplicates and supports new rosters", async () => {
  const email = "new@example.test",
    pw = "localtest123";
  const profile = { name: "New Student", role: "Student" };
  const { accounts } = await authenticate([], email, pw, profile);
  assert.ok(!JSON.stringify(accounts).includes(pw));
  await assert.rejects(authenticate(accounts, email, pw, profile), /email/);
  await assert.rejects(
    authenticate(accounts, "new2@example.test", pw, profile),
    /name/,
  );
  assert.equal((await authenticate(accounts, email, pw)).user, profile.name);
  const professor = await authenticate(accounts, "prof@example.test", pw, {
    name: "New Professor",
    role: "Professor",
  });
  const state = { ...seed(), ...professor };
  assert.ok(roster(state.accounts, "Student").includes(profile.name));
  const task = {
    ...state.tasks[0],
    owner: state.user,
    id: "new",
    assigned: [profile.name],
    submitted: [],
  };
  const next = update(state, task, "save");
  assert.deepEqual(visible(next.tasks, state.user, next.accounts), [task]);
  assert.deepEqual(visible(next.tasks, profile.name, next.accounts), [task]);
});
