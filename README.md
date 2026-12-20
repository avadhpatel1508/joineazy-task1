# Joineazy • Assignment and review dashboard

A browser-only React and TypeScript app for five students and two professors. Use the avatar in the header to switch accounts. The first visit starts with Maya Patel and six assignments.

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

## Walk through both roles

1. As Maya, filter by **Overdue**. Open **Data Structures & Algorithms** using **Open Drive**. The seeded URLs point to My Drive as examples. A professor can replace them with shared HTTPS Google Drive or Docs links.
2. Choose **Yes, I have submitted**. Escape cancels. Confirming records a declaration, and the app never reads or uploads Drive files. Progress becomes four of six. Refresh to verify persistence.
3. Switch to Daniel Kim. Search for “binary” and select **View students**. Four of five students have submitted, including Maya.
4. Create a new assignment, clear **All students** and select Maya and Zoe. Check its visibility as Maya, Ethan and the other professor, Sara Wilson. Return to Daniel to edit or delete it.

## Structure and responsibilities

| Path | Responsibility |
| --- | --- |
| `src/main.tsx` | Root component, storage validation, cross-tab updates and recovery |
| `src/model.ts` | Sample data, date helpers, role visibility, validation and immutable writes |
| `src/Dashboard.tsx` | Navigation, per-view filters, sorting, selected task and dialog actions |
| `src/AssignmentCard.tsx` | Assignment details, progress meter and role-specific controls |
| `src/Dialogs.tsx` | Native modal, account picker, assignment editor and student roster |
| `src/Landscape.tsx` | Original inline SVG illustration |
| `src/style.css` | Tailwind entry point, responsive rules and theme variables |
| `tests/model.mjs` | Ownership, enrollment, duplicate confirmation and URL tests |

## Design decisions

- The browser holds one versioned snapshot under `joineazy-v1`. Each task stores its owner, assigned students and confirmed students. Both views derive counts from these records. Removing a student also removes their confirmation.
- The account switcher is a simulation. Anyone with access to this browser can switch users or inspect localStorage. The active account and theme are shared across tabs on the same origin. There is no cross-device sync.
- Sample deadlines are relative to the first visit. A task becomes overdue after its local due date. Late confirmations are allowed. The default order puts unfinished work first, then sorts by due date. Schedule uses chronological order.
- Progress covers the entire account. Filter counts reflect search results. Each view keeps its own filters until the user switches accounts or refreshes.
- Native dialogs support Escape and keyboard navigation. Motion respects reduced-motion preferences. The editor keeps values on a failed write. An unreadable snapshot offers an explicit reset.
- To restore sample data, remove only `joineazy-v1` from the app origin's localStorage and reload. This discards changes for every mock user.

Public Sans is bundled in `src/font.css` under the [SIL Open Font License](public/OFL.txt). Interface icons come from Lucide.
