A small demo app showcasing a modern React form flow:

- **UI**: MUI v6
- **Routing**: React Router
- **Forms**: React Hook Form + Zod (schema‑driven validation)
- **State**: Redux Toolkit (stores last submission for confirmation page)
- **Testing**: Vitest + Testing Library (+ jest-dom/vitest)
- **Language/Build**: TypeScript + Vite, package manager: pnpm

## Quick Start

### Prerequisites

- Node ≥ 18
- pnpm ≥ 8

### Install & Run

```bash
pnpm install
pnpm dev
```

Open http://localhost:5173

### Scripts

```bash
pnpm dev            # start dev server
pnpm build          # production build
pnpm preview        # preview built app
pnpm test           # run unit tests (once)
pnpm test:watch     # run tests in watch mode
```

## Project Structure

```
src/
  components/
    FormCard.tsx           # reusable card (border/shadow/focus ring)
  features/
    form/
      schema.ts            # Zod schema & types
      formSlice.ts         # RTK slice (saveForm / clearForm)
      __tests__/           # unit tests (schema / slice)
  pages/
    FormPage.tsx           # form page (MUI + RHF + Zod)
    ConfirmationPage.tsx   # shows last submission (Redux)
  store.ts                 # configureStore + types
  main.tsx                 # Router + Provider + ThemeProvider + CssBaseline
  setupTests.ts            # vitest + RTL setup (jest-dom/vitest + cleanup)
```
