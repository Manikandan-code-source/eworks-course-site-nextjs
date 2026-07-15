# E-WORKS Learning Platform - Course Catalog

This is a Next.js (App Router) application built for the E-WORKS frontend assignment. It features a responsive course catalog, dynamic course detail pages, server-side data fetching, and an integrated API route.

## Rendering Strategy & Technical Decisions

The core requirement of this assignment was demonstrating how to use Next.js and structure React code effectively. Here is the reasoning behind how each page and component is rendered:

### 1. `/courses` (Course Catalog)
**Strategy: Server-Side Rendering (SSR) / Server Components**
- **Why?** The catalog page reads the `searchParams` directly from the URL to handle search filtering (e.g., `?q=react`). Because `searchParams` can change on every request, this page cannot be fully statically generated at build time. By keeping it a Server Component, we fetch the filtered data directly on the server and stream the HTML to the client, ensuring lightning-fast initial loads and perfect SEO.
- **Data Fetching:** Data is fetched directly on the server by reading the JSON file via our shared `lib/courses.ts` utility, bypassing unnecessary network overhead.

### 2. `SearchBox` Component
**Strategy: Client Component (`"use client"`)**
- **Why?** The search box requires user interaction (typing into an input field) and manages browser-specific APIs (debouncing keystrokes and using Next.js `useRouter` to update the URL query parameters). 
- **Structure:** By extracting this into a dedicated Client Component, we keep the main `/courses` page as a Server Component. This is the recommended Next.js pattern: push Client Components down the tree to the leaves where interactivity is actually needed.

### 3. `/courses/[id]` (Course Detail Page)
**Strategy: Server-Side Rendering (SSR) / Dynamic Server Components**
- **Why?** This page receives dynamic route parameters (`id`). We fetch the specific course data on the server, allowing us to dynamically generate SEO metadata (`generateMetadata`) including OpenGraph, Twitter tags, and structured JSON-LD data for Google Rich Snippets before any HTML is sent to the client.
- **Component Structure:** The server component handles the data fetching and SEO, but delegates the actual UI rendering to a `CourseDetailView` component to keep the codebase modular and clean.

### 4. `/api/courses` (API Route)
- Serves the course data to external clients. It shares the same `lib/courses.ts` internal utility as the Server Components, adhering to the DRY principle and preventing the server components from having to make internal loopback `fetch` calls (which can cause Turbopack timeouts on local IP addresses).

### 5. Loading & Error States
- **`loading.tsx`**: Uses Next.js Suspense boundaries to stream instant skeleton loaders to the browser while the server fetches the course data.
- **`not-found.tsx`**: A global 404 boundary that elegantly handles requests for non-existent course IDs.
- **`error.tsx`**: A client-side error boundary to catch any unexpected runtime issues without crashing the whole application.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
