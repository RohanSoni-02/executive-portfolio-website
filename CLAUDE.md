# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Development server**: `pnpm dev` (or `npm run dev`)
- **Production build**: `pnpm build` (or `npm run build`)
- **Start production server**: `pnpm start` (or `npm run start`)
- **Linting**: `pnpm lint` (or `npm run lint`)

## Code Structure

### Project Architecture
- Next.js 16.2.6 with App Router
- React 19 with TypeScript 5.7.3
- Tailwind CSS v4.3.3 for styling
- Package manager: pnpm

### Directory Structure
```
/app - Next.js app router (layout.tsx, page.tsx)
/components - Reusable UI components organized by section:
  - hero.tsx, profile-section.tsx, experience-section.tsx, etc.
  - /ui - shadcn/ui components (button.tsx)
/hooks - Custom React hooks (use-scroll-reveal.ts)
/lib - Utility functions (utils.ts - cn utility for clsx/tailwind-merge)
/public - Static assets
```

### Key Features
- Executive portfolio website for Group CHRO/VP HR professional
- Sections: Hero, Industries Strip, Profile, Competencies, Experience, Projects, Testimonials, Contact Footer
- Smooth scroll animations with Intersection Observer
- Custom CSS variables for theme colors (--gold, --background, --foreground, etc.)
- Server-side rendering with Next.js App Router

### Common Development Patterns
- Client components marked with `'use client'` directive
- Tailwind CSS with custom CSS variables defined in globals.css
- Component composition pattern in app/page.tsx
- Scroll reveal animations using Intersection Observer API
- Responsive design with mobile-first approach

### Styling Approach
- Tailwind CSS v4 with custom CSS variables
- Global styles in `/app/globals.css`
- Component-specific styling using Tailwind utility classes
- Custom CSS variables for theme colors (--gold, --background, --foreground, --muted-foreground, etc.)
- Dark/light mode support via CSS variables

### Component Guidelines
- All components are React functional components with TypeScript
- Client components use `'use client'` directive
- Styling follows Tailwind CSS utility-first approach
- Reusable UI components in `/components/ui` (currently button.tsx)
- Section components follow consistent structure and animation patterns

### Utilities
- `cn()` function in `/lib/utils.ts` combines `clsx` and `tailwind-merge` for conditional class naming
- Custom hook `use-scroll-reveal` in `/hooks/use-scroll-reveal.ts` for scroll-based animations