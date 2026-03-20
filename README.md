# Innovative Cleaning Company Landing Page

An ultra-modern, high-performance landing page for a cutting-edge cleaning service. This project features a sleek design with smooth animations and a robust backend for handling bookings and newsletter subscriptions.

## 🏗️ Architecture

The project follows a modern full-stack architecture with a clear separation of concerns:

- **Frontend**: A React application built with TypeScript and Vite.
  - **Routing**: [wouter](https://github.com/molecula-js/wouter) for lightweight, hook-based routing.
  - **State Management**: [TanStack Query](https://tanstack.com/query/latest) for efficient data fetching and caching.
  - **Styling**: Tailwind CSS with [shadcn/ui](https://ui.shadcn.com/) (Radix UI) for a polished, consistent component library.
  - **Animations**: [Framer Motion](https://www.framer.com/motion/) and Tailwind Animate for high-quality transitions.
- **Backend**: An Express.js server providing a robust REST API.
  - **Endpoints**: Structured routes for processing service bookings and newsletter signups.
  - **Validation**: [Zod](https://zod.dev/) for strict, type-safe data validation across the stack.
- **Storage Layer**: An abstract storage interface currently implemented with `MemStorage` (in-memory).
  - **Database Ready**: Includes [Drizzle ORM](https://orm.drizzle.team/) configuration for seamless transition to PostgreSQL/Neon.
- **Shared**: Common TypeScript types and Zod schemas shared between the client and server.

## 🚀 Quick Start

Follow these steps to get the project running locally:

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:5000` (or the port specified in your environment).

### 3. Build for Production
```bash
npm run build
```

### 4. Run Production Server
```bash
npm start
```

## 🛠️ Key Scripts

- `npm run dev`: Starts the development server with hot-module replacement.
- `npm run build`: Bundles the frontend with Vite and the backend with esbuild for production.
- `npm run check`: Runs TypeScript compiler check.
- `npm run db:push`: Synchronizes the database schema with Drizzle (requires DB configuration).
