# Overview

This is a React-based web application featuring a pixel-perfect digital Casio F-91W watch simulator. The project demonstrates a full-stack architecture with a React frontend displaying an interactive digital watch component and an Express.js backend providing API infrastructure. The watch simulator includes authentic features like real-time clock display, functional stopwatch with centisecond precision, alarm management with on/off toggle, and LCD backlight effects, recreating the classic Casio F-91W experience in a modern web interface.

## Key Features
- **Real-time Clock**: Live time display with 12/24 hour format switching
- **Functional Stopwatch**: Precise timing with centisecond accuracy and start/stop/reset controls
- **Alarm Mode**: Alarm time display with on/off toggle functionality
- **LCD Backlight**: Authentic backlight effect that activates for 2 seconds
- **Interactive Buttons**: Working MODE, ST/SP, RESET, and LIGHT buttons with visual feedback
- **Authentic Design**: Pixel-perfect recreation of the classic Casio F-91W appearance

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **Routing**: Wouter for lightweight client-side routing with minimal overhead
- **State Management**: React hooks for local component state, TanStack Query for server state management
- **UI Framework**: Radix UI primitives with shadcn/ui component library for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API services
- **Language**: TypeScript with ESM modules for modern JavaScript features
- **Development**: Hot reload with tsx for rapid development iteration
- **Storage Interface**: Abstracted storage layer with in-memory implementation, designed for easy database integration

## Data Storage Solutions
- **Current**: In-memory storage using JavaScript Map for development and testing
- **Prepared**: Drizzle ORM configured for PostgreSQL with schema definitions and migrations
- **Database**: Neon serverless PostgreSQL ready for production deployment
- **Schema**: User management with username/password authentication structure

## Authentication and Authorization
- **Session Management**: PostgreSQL session store (connect-pg-simple) for persistent user sessions
- **Security**: Prepared for user authentication with hashed password storage
- **API Security**: Express middleware for request logging and error handling

## Development and Build Process
- **Monorepo Structure**: Shared TypeScript definitions between client and server
- **Path Aliases**: Organized imports with @ prefix for clean code organization
- **Asset Management**: Configured asset handling with Vite for static resources
- **Production Build**: Optimized bundling with esbuild for server and Vite for client

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle Kit**: Database migration and schema management tools

## UI and Component Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Lucide React**: Icon library with consistent design language
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form handling with validation and performance optimization

## Development Tools
- **Replit Integration**: Development environment plugins and runtime error handling
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **TypeScript**: Static type checking across the entire application stack

## Utility Libraries
- **date-fns**: Date manipulation and formatting utilities
- **clsx & tailwind-merge**: Dynamic CSS class composition
- **nanoid**: Unique ID generation for secure identifiers
- **Zod**: Runtime type validation and schema definition