# Anti-Gravity Web Application Challenge (Next.js + Zustand + MUI)

This project is a modern, responsive, and efficient web application built as part of a frontend assessment.

## 🚀 Tech Stack

- **Next.js** (App Router)
- **Material-UI (MUI)** for all UI components
- **Zustand** for state management and client-side caching
- **NextAuth.js** for authentication
- **DummyJSON API** for backend data

## 📦 Setup Instructions

1. **Clone the repository** (if from Git) or navigate to the folder.
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   ```
4. **Environment Variables:**
   For local development with NextAuth, create a `.env.local` file and add:
   ```env
   NEXTAUTH_SECRET=your_super_secret_string_here
   NEXTAUTH_URL=http://localhost:3000
   ```
   *(For Next.js 14+, NEXTAUTH_SECRET is required to sign tokens)*

5. **Login Credentials:**
   Use any dummyjson user credentials. E.g.,
   - Username: `emilys`
   - Password: `emilyspass`

## 🧠 Why Zustand?

Zustand was chosen over Redux or Context API because:
- **Simplicity and Boilerplate-free:** It provides a lightweight, clean syntax without action types, reducers, and dispatchers.
- **Built-in Async Handling:** We can write async API fetch functions directly inside the store without middleware like Redux Thunk.
- **Performance:** It helps prevent unnecessary re-renders when components are only subscribed to specific state slices.
- **Perfect for Small-to-Medium Apps:** It scales perfectly for our auth, user, and product features without over-engineering.

## 💾 Client-Side Caching Strategy

Caching is implemented directly within the Zustand stores (`userStore.ts` and `productStore.ts`). 
- **What is cached:** API responses (lists and individual details) are stored in an in-memory dictionary where the API URL (or ID) is the key.
- **Why it's useful:** It minimizes redundant network requests, provides instant UI updates when navigating back to previously visited pages, and reduces load on the backend API.
- **When it updates:** Currently, it holds the cache for the lifetime of the session. If the user searches or applies a filter that creates a new URL, it fetches fresh data and caches that new query.

## ⚡ Performance Optimizations

- **`React.memo`, `useCallback`, `useMemo`:** Used throughout the application to ensure callbacks are stable (like the `loadProducts` function in `useEffect`) and to prevent child components from re-rendering needlessly.
- **API Pagination:** The list pages use DummyJSON's `limit` and `skip` parameters to efficiently fetch small chunks of data instead of downloading the entire database.

## 📁 Folder Structure

- `src/app/` - Next.js App Router pages and layouts.
- `src/components/` - Reusable UI components (like Navbar).
- `src/store/` - Zustand global state managers.
- `src/theme/` - Material-UI theme configurations.
