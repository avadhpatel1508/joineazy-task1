import { students, professors } from "./model.ts";
export type Role = "Student" | "Professor";
export type Account = {
  name: string;
  email: string;
  role: Role;
  salt: string;
  hash: string;
};
export const demos = [...students, ...professors].map((name, i) => ({
  name,
  role: students.includes(name) ? "Student" : "Professor",
  email: name.toLowerCase().split(" ")[0] + "@joineazy.test",
  password: [
    "Maple!41",
    "Comet!52",
    "Ocean!63",
    "Cedar!74",
    "Coral!85",
    "Atlas!96",
    "River!17",
  ][i],
}));
export async function fingerprint(password: string, salt: string) {
  const encode = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encode.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: encode.encode(salt),
      iterations: 600000,
      hash: "SHA-256",
    },
    key,
    256,
  );
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
export async function authenticate(
  accounts: Account[],
  email: string,
  password: string,
  signup?: { name: string; role: Role },
) {
  const demo = demos.find((d) => d.email === email);
  const existing = accounts.find((a) => a.email === email);
  if (signup) {
    if (demo || existing)
      throw Error("This email already has an account. Log in instead.");
    if (!signup.name) throw Error("Enter your name.");
    if (
      [...demos, ...accounts].some(
        (a) => a.name.toLowerCase() === signup.name.toLowerCase(),
      )
    )
      throw Error("That name is taken. Add a middle initial or a number.");
    if (password.length < 8) throw Error("Use at least 8 characters.");
    const salt = crypto.randomUUID();
    const account = {
      ...signup,
      email,
      salt,
      hash: await fingerprint(password, salt),
    };
    return { user: account.name, accounts: [...accounts, account] };
  }
  if (demo && demo.password === password) return { user: demo.name, accounts };
  if (
    existing &&
    existing.hash === (await fingerprint(password, existing.salt))
  )
    return { user: existing.name, accounts };
  throw Error("Incorrect email or password. Try again.");
}
