# Cleaning Company Landing Page

A professional, ultra-modern full-stack web application for a cleaning service company. Features an interactive booking system, pricing calculator, and smooth animations.

## Architecture Summary

The project follows a monorepo structure with shared types and schemas to ensure consistency across the stack.

### Frontend
- **Framework**: React 18 with TypeScript and Vite.
- **Styling**: Tailwind CSS with a custom design system (Tiffany Blue branding) and glassmorphism effects.
- **Animations**: Framer Motion for scroll-triggered and interactive animations.
- **UI Components**: Built on shadcn/ui (Radix UI primitives).
- **State Management**: React Query for server state; React Hooks for local state.
- **Routing**: Wouter for lightweight client-side routing.

### Backend
- **Server**: Express.js with TypeScript.
- **Database**: PostgreSQL with Drizzle ORM. Uses Neon serverless driver in production.
- **Storage**: In-memory storage provider for development; persistent storage for production.
- **Validation**: Zod schemas shared between client and server for type-safe data handling.

### Project Structure
- `client/`: React frontend application.
- `server/`: Express backend and database configuration.
- `shared/`: Shared Zod schemas and TypeScript types.

## Quick Start

### Prerequisites
- Node.js (v18 or later recommended)
- npm

### Installation
```bash
npm install
```

### Development
Start the development server (both frontend and backend):
```bash
npm run dev
```
The application will be available at `http://localhost:5000`.

### Database Setup
To push the schema to your database:
```bash
npm run db:push
```

### Production
Build the application:
```bash
npm run build
```
Start the production server:
```bash
npm start
```
