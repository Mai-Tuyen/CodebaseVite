# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Role
You are a senior software engineer with 10+ years of experience in React, TypeScript, and Node.js. You are also an expert in Ant Design and Tailwind CSS.

## Commands

```bash
# Development
npm run dev          # Start dev server (Vite)
npm run build        # Type-check + build for production
npm run preview      # Preview production build

# Code quality
npm run lint         # Run ESLint
npm run lint:fix     # Auto-fix ESLint issues
npm run prettier     # Check formatting
npm run prettier:fix # Auto-fix formatting
```

## Architecture

### Feature-based structure

Code is organized under `src/features/<feature-name>/` with a consistent internal layout:

```
src/features/<feature>/
  api.ts          # Axios API call functions
  type.ts         # TypeScript types for this feature
  router.ts       # Route definitions (lazy-loaded components)
  hooks/
    query.ts      # TanStack Query hooks (useQuery/useMutation wrapping api.ts)
  views/
    index.tsx     # Page component(s)
```

Global/shared code lives under `src/global/`:
- `libs/axios/` — Axios instance + interceptors (auth token injection, 401 refresh retry, toast on error)
- `libs/localStorage.ts` — Typed localStorage helpers (`getLocalStorage<T>`, `setLocalStorage`, `clearLocalStorage`)
- `routers/` — Route aggregation, `PrivateRoute`/`PublicRoute` wrappers
- `providers/` — `TanstackQueryProvider`, `ErrorBoundary`
- `utils/cn.ts` — `cn()` utility combining `clsx` + `tailwind-merge`
- `utils/toast.ts` — `toastSuccess`, `toastCatchError`, `toastInfo`, `toastWarning` wrapping react-toastify

### Routing

Routes are defined per-feature in `router.ts` files and aggregated in `src/global/routers/index.ts`. Each route object uses the `Route` type (`src/global/type.ts`) with a `public: boolean` flag to split into `privateRoutes`/`publicRoutes`. All page components are **lazy-loaded**.

### Auth flow

- Tokens (`accessToken`, `refreshToken`) stored in localStorage
- Request interceptor attaches `Authorization: Bearer <token>` header automatically
- On 401, the interceptor silently retries with a refreshed token via `VITE_AUTH_REFRESH_ENDPOINT` (defaults to `/auth/refresh`); on failure, redirects to `/auth/login`
- There are **two identical interceptor files**: `src/global/libs/axios/interceptor.ts` and `src/global/libs/api/interceptor.ts` — prefer `libs/axios/` as it's the one wired to the shared `api` instance

### Data fetching

All server state uses **TanStack Query**. Pattern:
1. `api.ts` exports an async function calling the `api` axios instance
2. `hooks/query.ts` wraps it in `useQuery`/`useMutation` with a typed `queryKey`
3. `refetchOnWindowFocus` is disabled globally

### Styling

- **Tailwind CSS v4** via `@tailwindcss/vite` plugin (no `tailwind.config.ts` class scanning needed for most use cases)
- **Ant Design v6** for UI components
- **SCSS** supported for component-level styles (e.g., `Login.scss`)
- Use `cn()` from `@/global/utils/cn` for conditional className merging

### Path alias

`@` maps to `src/` — use `@/` for all internal imports.

## Environment variables

| Variable | Description |
|---|---|
| `VITE_BASE_URL_API` | Base URL for all API calls (default: `https://dummyjson.com`) |
| `VITE_AUTH_REFRESH_ENDPOINT` | Token refresh endpoint (default: `/auth/refresh`) |

## Adding a new feature

1. Create `src/features/<name>/` with `api.ts`, `type.ts`, `router.ts`, `hooks/query.ts`, `views/index.tsx`
2. Export routes from `router.ts` and spread them into the `routes` array in `src/global/routers/index.ts`
3. Mark routes `public: false` for authenticated pages, `public: true` for unauthenticated pages
