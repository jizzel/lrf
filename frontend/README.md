# Leave Request Frontend

A Next.js (App Router) frontend for managing employee leave requests. Uses Material UI, TanStack Query, and React Hook Form.

## Prerequisites
- Node.js 18.18+ (Node 20+ recommended)
- npm (or pnpm/yarn/bun)
- A running API server exposed at NEXT_PUBLIC_API_BASE_URL

## Setup
1. Install dependencies:
   - npm install
2. Configure environment variables:
   - Copy example.env.local to .env.local
   - Set NEXT_PUBLIC_API_BASE_URL to your backend, e.g. http://localhost:8000/api/v1

## Development
- Start the dev server: npm run dev
- App URL: http://localhost:3000

## Production
- Build: npm run build
- Start: npm start

## Linting
- Run ESLint: npm run lint

## How to use the app
- In the top app bar, enter an Employee ID to load and create requests tied to that user.
- Use the New Request button to create a leave request.
- Toggle Admin in the app bar to enable approve/deny actions on pending requests (requires API support for admin headers).

## Environment
- NEXT_PUBLIC_API_BASE_URL is read by the client to call the backend (see lib/api.ts). Ensure CORS is configured on the API for http://localhost:3000 if needed.
