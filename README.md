# Magic Cleaning (Волшебная уборка)

A modern landing page for a professional cleaning company in Tbilisi. This application provides information about cleaning services, pricing, and allows users to book a service or subscribe to a newsletter.

## Architecture Summary

The project follows a full-stack TypeScript architecture:

### Frontend
- **Framework:** React with Vite
- **Styling:** Tailwind CSS with CSS variables for a modern "glassmorphism" aesthetic.
- **UI Components:** Built using [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives).
- **Animations:** Framer Motion for smooth, interactive experiences.
- **Icons:** Lucide React.
- **Routing:** `wouter` for lightweight client-side routing.
- **Data Fetching:** TanStack Query (React Query) for efficient API communication.

### Backend
- **Framework:** Express.js (Node.js)
- **Language:** TypeScript
- **Database/ORM:** Drizzle ORM with a flexible storage interface.
- **Storage:** Currently implements `MemStorage` for in-memory data handling, easily extensible to persistent databases (e.g., PostgreSQL).
- **API:** RESTful endpoints for bookings and newsletter subscriptions.

### Shared
- **Schema:** Zod schemas and TypeScript types shared between the client and server for end-to-end type safety.

## Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v20 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

### Development
Start the development server (runs both the backend and Vite frontend):
```bash
npm run dev
```
The application will be available at `http://localhost:5000`.

### Type Checking
Run TypeScript compiler checks:
```bash
npm run check
```

### Production Build
Build the frontend and backend for production:
```bash
npm run build
```
The build artifacts will be located in the `dist/` and `client/dist/` directories.

### Start Production Server
After building, start the production server:
```bash
npm start
```
