# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server (usually http://localhost:5173 or 5174)
npm run build     # production build — use this to verify no compile errors
npm run lint      # ESLint check
npm run preview   # serve the production build locally
```

There are no tests. Build is the primary way to catch errors.

## Stack

- **React 19** + **Vite 8** (ESM, no TypeScript)
- **Tailwind CSS v4** via `@tailwindcss/vite` plugin — configured in `vite.config.js`, not `tailwind.config.js`. CSS entry is `src/index.css` with `@import "tailwindcss"`.
- **Recharts 3** for the category spending pie chart
- **localStorage** for all persistence — no backend, no API calls

## Architecture

All state lives in two custom hooks in `src/hooks/`:

- `useTransactions.js` — manages the transactions array, syncs to `localStorage` key `budget_tracker_transactions`
- `useBudget.js` — manages per-month budget limits as `{ "YYYY-MM": number }`, syncs to `localStorage` key `budget_tracker_budgets`

`App.jsx` composes both hooks and derives `currentMonth` (ISO `YYYY-MM` string) once at module level. All data flows down as props — no context, no global store.

Pure calculation functions live in `src/utils/calculations.js` and are imported directly by components that need them (`Dashboard`, `CategoryChart`).

## Transaction data shape

```js
{
  id: string,           // crypto.randomUUID()
  type: "income" | "expense",
  amount: number,       // always positive
  category: string,
  description: string,
  date: string,         // "YYYY-MM-DD"
}
```

Expense categories: `Food`, `Rent`, `Transport`, `Entertainment`, `Health`, `Shopping`, `Utilities`, `Other`  
Income categories: `Salary`, `Freelance`, `Other`

## Theme

The app uses a warm beige palette. Avoid introducing cool grays or indigo — use `stone-*` and `amber-*` Tailwind classes, and `#8B6F47` (warm brown) for the primary accent color where a custom hex is needed.
