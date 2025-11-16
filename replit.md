# Social Media Image Generator

## Overview

A professional web-based tool for creating customized social media graphics across multiple platforms. The application provides a Canva/Figma-inspired split-panel editor interface with template selection, image uploads, text styling, and multi-platform export capabilities. Built with React on the frontend and Express on the backend, featuring a canvas-based editor with real-time preview and comprehensive customization controls.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**UI Framework & Styling**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for lightweight client-side routing
- **TanStack Query (React Query)** for server state management and caching
- **Tailwind CSS** with custom design system using CSS variables for theming
- **shadcn/ui** component library (New York style) with Radix UI primitives for accessible, composable components

**Editor Interface Pattern**
- Split-panel layout inspired by Canva/Figma editors
- Left sidebar (320px fixed): Template selection, asset uploads, styling controls
- Center canvas area (flexible, min 800px): Live preview with zoom controls
- Right properties panel (280px fixed, collapsible): Context-sensitive element properties
- Canvas implemented using Fabric.js for object manipulation and rendering

**State Management Strategy**
- Local component state for UI interactions and editor controls
- React Query for server data fetching and mutations
- No global state management library needed due to focused application scope

**Design System**
- Custom Tailwind configuration with semantic color tokens
- Light/dark theme support via CSS custom properties
- Consistent spacing, typography, and component patterns
- Google Fonts integration for web typography (Inter primary, plus user-selectable fonts)

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for type-safe API development
- ESM module system for modern JavaScript patterns
- Middleware-based request processing pipeline

**API Design**
- RESTful endpoints for image upload and retrieval
- File upload handling with **Multer** for multipart/form-data
- Image processing pipeline using **Sharp** for optimization and format conversion
- In-memory storage pattern via `MemStorage` class for temporary image storage during session

**Image Processing Pipeline**
- Automatic resizing to max 2000x2000 while maintaining aspect ratio
- PNG conversion with 90% quality for consistent output
- File size limit of 10MB for uploads
- MIME type validation to ensure only images are accepted

**Request/Response Flow**
1. Image upload → Multer processes multipart data → Sharp optimizes image → Store in memory → Return URL
2. Image retrieval → Fetch from memory storage → Serve as static file
3. Export → Client-side canvas rendering → Download generated image

### Data Storage

**Temporary Storage Pattern**
- In-memory storage (`MemStorage` class) for uploaded images during user session
- No persistent database required for current feature set
- Images stored as Buffer objects in memory Map structure
- URL-based access pattern: `/uploads/{filename}`

**Database Configuration (Ready for Expansion)**
- Drizzle ORM configured with PostgreSQL dialect
- Connection ready via Neon serverless driver
- Schema location: `shared/schema.ts`
- Migration output directory: `./migrations`
- Currently not used but infrastructure in place for future features (user accounts, saved templates, etc.)

### Schema & Validation

**Shared Type Definitions**
- **Zod schemas** in `shared/schema.ts` for runtime validation and TypeScript type inference
- Canvas element types: text, image, logo, footer, date
- Platform presets: Instagram (post/story), Facebook, Twitter, LinkedIn, custom dimensions
- Template configurations with positioning, styling, and element properties
- Export request schema for multi-platform image generation

**Type Safety Strategy**
- Shared schema between frontend and backend ensures consistency
- Zod provides both runtime validation and static TypeScript types
- No type drift between client and server

### Build & Deployment

**Development Workflow**
- Vite dev server with HMR for rapid frontend development
- Express server runs concurrently via `tsx` for TypeScript execution
- Shared types ensure consistency across full stack

**Production Build**
- Frontend: Vite builds optimized static assets to `dist/public`
- Backend: esbuild bundles Express server to `dist/index.js` as ESM module
- Single Node.js process serves both API and static files
- Platform-agnostic build (runs on Node 18+)

### Code Organization

**Monorepo Structure**
- `client/`: React frontend application
  - `src/components/`: Reusable UI components (shadcn/ui)
  - `src/pages/`: Route-level components (Editor, NotFound)
  - `src/hooks/`: Custom React hooks
  - `src/lib/`: Utility functions and query client setup
- `server/`: Express backend application
  - `routes.ts`: API endpoint definitions
  - `storage.ts`: Image storage abstraction
  - `vite.ts`: Development server integration
- `shared/`: Code shared between client and server
  - `schema.ts`: Zod schemas and TypeScript types

**Path Aliases**
- `@/`: Maps to `client/src/` for cleaner imports
- `@shared/`: Maps to `shared/` for accessing shared code
- `@assets/`: Maps to `attached_assets/` for static resources

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Unstyled, accessible component primitives (accordion, dialog, dropdown, select, slider, switch, tabs, toast, tooltip, etc.)
- **shadcn/ui**: Pre-styled Radix components with Tailwind CSS
- **Lucide React**: Icon library for consistent iconography
- **React Icons**: Social media icons (SiFacebook, SiInstagram, SiLinkedin, SiYoutube, FaXTwitter)
- **Fabric.js**: Canvas manipulation library for the editor
- **react-colorful**: Color picker component (HexColorPicker)
- **react-dropzone**: Drag-and-drop file upload interface

### Backend Services
- **Multer**: Multipart form data handling for file uploads
- **Sharp**: High-performance image processing library
- **Neon Serverless**: PostgreSQL database driver (configured but not actively used)

### Development Tools
- **Drizzle Kit**: Database schema management and migrations
- **Replit Plugins**: Development environment enhancements (error overlay, cartographer, dev banner)
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Font Resources
- **Google Fonts CDN**: Inter (primary UI font), plus additional web fonts for canvas text (DM Sans, Fira Code, Geist Mono, Architects Daughter)

### Potential Extension Points
- User authentication system (infrastructure ready via Drizzle + Postgres)
- Saved templates and user galleries (requires persistent storage)
- Cloud image storage (S3, Cloudinary) to replace in-memory storage
- Real-time collaboration features
- Additional export formats (SVG, PDF, video)