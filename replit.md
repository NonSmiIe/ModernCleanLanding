# Overview

This is a professional cleaning company landing page built as a full-stack web application. The project features an ultra-modern, visually stunning design with interactive elements, animations, and a booking system. The application is designed for a cleaning service company operating in Tbilisi, Georgia, with support for Russian language content.

The landing page showcases various cleaning services (regular cleaning, deep cleaning, post-renovation cleaning, mold removal, furniture cleaning, laundry, and window washing) with an interactive pricing calculator, testimonials, and a multi-step booking form. The design emphasizes Tiffany Blue branding with gradient effects, glassmorphism, and smooth animations throughout.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight React router alternative.

**State Management**: React Query (@tanstack/react-query) for server state management and data fetching. Local component state managed with React hooks.

**UI Components**: Built on shadcn/ui component library (Radix UI primitives) with heavy customization. The design system uses the "New York" style variant with extensive Tailwind CSS customization.

**Styling**: Tailwind CSS with a custom design system featuring:
- Tiffany Blue as the primary brand color (#0ABAB5 with various shades)
- Extensive use of CSS variables for theming
- Custom color palette including tiffany, coral, gold, and navy
- Glassmorphism effects and gradient backgrounds
- Responsive breakpoints and mobile-first approach

**Animations**: Framer Motion for complex animations, transitions, and interactive effects including scroll-triggered animations, hover states, and modal transitions.

**Form Handling**: React Hook Form with Zod schema validation for type-safe form management in the booking system.

## Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js.

**API Design**: RESTful API endpoints for booking submissions and newsletter subscriptions.

**Development/Production Split**: Separate entry points for development (with Vite middleware) and production (serving static files):
- `server/index-dev.ts`: Development server with hot module replacement via Vite
- `server/index-prod.ts`: Production server serving pre-built static assets

**Data Storage**: 
- **Development/In-Memory**: MemStorage class provides in-memory data persistence for development
- **Production-Ready**: Schema defined for PostgreSQL using Drizzle ORM with migration support
- Database connection via Neon serverless PostgreSQL driver (@neondatabase/serverless)

## Data Models

**Database Schema** (PostgreSQL with Drizzle ORM):

1. **Users Table**: Basic user authentication structure (id, username, password)
2. **Bookings Table**: Customer booking records including:
   - Service details (type, room configuration, extras)
   - Scheduling information (date, time)
   - Customer contact (name, phone, email, address)
   - Pricing (total calculated price)
   - Timestamp tracking

3. **Newsletters Table**: Email subscription list with unique email constraint

**Validation**: Zod schemas generated from Drizzle table definitions ensure runtime type safety and data validation on both client and server.

## Architectural Decisions

**Monorepo Structure**: Single repository containing both client and server code with shared types/schemas in a `shared` directory. This approach was chosen to:
- Enable type sharing between frontend and backend
- Simplify deployment (single build process)
- Maintain consistency in data validation logic

**Static Generation + API**: The application serves a static React SPA while providing API endpoints for dynamic functionality (bookings, newsletters). This hybrid approach provides:
- Fast initial page loads
- SEO-friendly static content
- Dynamic user interactions without page reloads
- Simple deployment model

**Path Aliases**: Comprehensive TypeScript path mapping (`@/`, `@shared/`, `@assets/`) improves code organization and import statements across the codebase.

**Component Organization**: Components follow a flat structure under `client/src/components/` with UI primitives in a dedicated `ui/` subdirectory. Page components are separated into `client/src/pages/`.

# External Dependencies

## Core Framework Dependencies

- **React 18**: UI library with latest concurrent features
- **Express.js**: Web server framework
- **Vite**: Build tool and development server with HMR support
- **TypeScript**: Type safety across the entire stack

## Database & ORM

- **Drizzle ORM**: Type-safe SQL ORM for database operations
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon database
- **drizzle-kit**: Database migration and schema management tools

## UI Component Libraries

- **Radix UI**: Unstyled, accessible UI primitives (20+ component packages including Dialog, Select, Tabs, etc.)
- **Tailwind CSS**: Utility-first CSS framework with extensive customization
- **class-variance-authority**: Component variant management
- **Framer Motion**: Animation library for React

## Form & Validation

- **React Hook Form**: Performance-focused form state management
- **Zod**: TypeScript-first schema validation
- **@hookform/resolvers**: Integration between React Hook Form and Zod

## Routing & State

- **Wouter**: Lightweight client-side routing (~1.5KB)
- **@tanstack/react-query**: Server state management, caching, and data synchronization

## Utilities

- **date-fns**: Modern date utility library
- **clsx / tailwind-merge**: Conditional className utilities
- **lucide-react**: Icon library with tree-shaking support

## Development Tools

- **@replit/vite-plugin-runtime-error-modal**: Error overlay for Replit environment
- **@replit/vite-plugin-cartographer**: Code navigation enhancement (development only)
- **@replit/vite-plugin-dev-banner**: Development environment indicator (development only)

## Additional UI Enhancements

- **embla-carousel-react**: Touch-friendly carousel component
- **cmdk**: Command menu component for keyboard-driven UI
- **vaul**: Drawer/bottom sheet component
- **react-day-picker**: Date picker component
- **input-otp**: One-time password input component
- **recharts**: Charting library (if analytics added later)

## Session Management

- **connect-pg-simple**: PostgreSQL session store (configured but not actively used in current implementation)