# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Nuxt 4 application using Vue 3, with Vuetify as the UI framework. The project uses TypeScript and Sass for styling.

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Generate static site
npm run generate
```

## Architecture

### Application Structure

- **app/app.vue**: Root application component that wraps all pages with AppHeader and AppFooter, defines global page transitions
- **app/pages/**: File-based routing - each .vue file becomes a route
  - `index.vue`: Home page composed of IndexHero and IndexContent components
  - `Vehicles.vue`: Vehicles page
- **app/components/**: Auto-imported components following Nuxt conventions
  - Components are referenced without imports (e.g., `<AppHeader />` resolves to `components/AppHeader.vue`)
  - Nested components use directory prefixes (e.g., `<IndexHero />` resolves to `components/Index/Hero.vue`)

### Configuration

- **nuxt.config.ts**:
  - Vuetify module enabled for Material Design components
  - DevTools enabled in development
  - Page transitions configured with fade/blur effect
  - Custom app metadata (title, favicon, language)

### TypeScript

The project uses Nuxt's TypeScript configuration with project references for app, server, shared, and node contexts. Auto-generated types are in `.nuxt/` directory.

### Styling

- Sass is available for component styles (use `<style lang="scss">`)
- Vuetify provides pre-built Material Design components
- Global page transitions use opacity and blur effects (0.4s duration)

## Key Conventions

- Components in `app/components/` are auto-imported - no manual imports needed
- Pages use file-based routing - filename determines the route
- Use `<NuxtPage />` to render matched page components
- Vuetify components are available globally (e.g., `<v-btn>`, `<v-card>`)
  
## Language
- The default language for the application is set to English (`en`).