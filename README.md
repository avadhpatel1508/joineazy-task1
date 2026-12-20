# Joineazy • Assignment and review dashboard

A browser-only React and TypeScript app for five students and two professors. Use the Student or Professor shortcut to fill demo credentials, then choose Log in. Open the profile menu to log out.

## Run locally

Use Node.js 22.14 or later and npm. From the project root run

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. No API keys or backend are needed.

- `npm test` runs the model tests with Node's test runner and TypeScript stripping.
- `npm run build` runs type checking and writes a production site to `dist/`.
- `npx vite preview` serves that build. Each origin has its own browser storage.

## Deploy to Netlify

Import this repository in Netlify. Use `npm run build` as the build command and `dist` as the publish directory. For a manual deployment, build locally and drop the generated `dist` folder into [Netlify Drop](https://app.netlify.com/drop). Open the published URL in a private window to test the seeded accounts with fresh data.

## Local accounts

| Name | Role | Email | Password |
| --- | --- | --- | --- |
| Maya Patel | Student | maya@joineazy.test | Maple!41 |
| Ethan Park | Student | ethan@joineazy.test | Comet!52 |
| Zoe Chen | Student | zoe@joineazy.test | Ocean!63 |
| Arjun Shah | Student | arjun@joineazy.test | Cedar!74 |
| Olivia Reed | Student | olivia@joineazy.test | Coral!85 |
| Daniel Kim | Professor | daniel@joineazy.test | Atlas!96 |
| Sara Wilson | Professor | sara@joineazy.test | River!17 |

Sign up on localhost or HTTPS using a unique name, email and test password of at least eight characters. The original assignments identify people by name. New students appear in the editor and start with no assignments. All students selects the current roster when saving. Existing assignments retain their saved recipients.

## Walk through both roles

1. As Maya, filter by **Overdue**. Open **Data Structures & Algorithms** using **Open Drive**. The seeded URLs point to My Drive as examples. A professor can replace them with shared HTTPS Google Drive or Docs links.
2. Choose **Yes, I have submitted**. Escape cancels. Confirming records a declaration, and the app never reads or uploads Drive files. Progress becomes four of six. Refresh to verify persistence.
3. Log out and log in as Daniel Kim. Search for “binary” and select **View students**. Four of five students have submitted, including Maya.
4. Create a new assignment, clear **All students** and select Maya and Zoe. Check its visibility as Maya, Ethan and the other professor, Sara Wilson. Return to Daniel to edit or delete it.

## Structure and responsibilities

| Path | Responsibility |
| --- | --- |
| `src/Auth.tsx` and `src/accounts.ts` | Login and signup forms, demo credentials and local password checks |
| `src/main.tsx` | Root component, storage validation, cross-tab updates and recovery |
| `src/model.ts` | Sample data, date helpers, role visibility, validation and immutable writes |
| `src/Dashboard.tsx` | Navigation, per-view filters, sorting, selected task and dialog actions |
| `src/AssignmentCard.tsx` | Assignment details, progress meter and role-specific controls |
| `src/Dialogs.tsx` | Native modal, avatar, assignment editor and student roster |
| `src/Campus.tsx` | Original inline SVG illustration |
| `src/style.css` | Tailwind entry point, responsive rules and theme variables |
| `src/layout.css` | Sign-in layout, sidebar and mobile navigation |
| `tests/accounts.mjs` | Demo credentials, registration and roster tests |
| `tests/model.mjs` | Ownership, enrollment, duplicate confirmation and URL tests |

## Design decisions

- The browser holds one versioned snapshot under `joineazy-v1`. Each task stores its owner, assigned students and confirmed students. Both views derive counts from these records. Removing a student also removes their confirmation.
- Login is simulated. Anyone with access to this browser can inspect or modify the data. New accounts store a salted PBKDF2 verifier. Demo passwords are public. Use test data only. The active user lives in sessionStorage per tab. Accounts, theme and tasks are shared on the same origin. There is no cross-device sync.
- Sample deadlines are relative to the first visit. A task becomes overdue after its local due date. Late confirmations are allowed. The default order puts unfinished work first, then sorts by due date. Schedule uses chronological order.
- Progress covers the entire account. Filter counts reflect search results. Each view keeps its own filters until the user switches accounts or refreshes.
- Native dialogs support Escape and keyboard navigation. Motion respects reduced-motion preferences. The editor keeps values on a failed write. An unreadable snapshot offers an explicit reset.
- To restore sample data, remove only `joineazy-v1` from the app origin's localStorage and reload. This removes registered accounts and discards changes for every mock user.

Instrument Sans is bundled in `src/font.css` under the [SIL Open Font License](public/OFL.txt). Interface icons come from Lucide.
