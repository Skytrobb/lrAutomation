# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript + Vite project using React 19 with modern ESLint configuration. The project is named "lrAutomation" and uses Vite for build tooling with hot module replacement (HMR) for development.

## Development Commands

```bash
# Start development server with HMR
npm run dev

# Build for production (runs TypeScript compiler then Vite build)
npm run build

# Lint all files
npm run lint

# Preview production build
npm run preview
```

## TypeScript Configuration

The project uses TypeScript project references with two configurations:
- `tsconfig.app.json`: Main app configuration for `src/` directory
  - Target: ES2022
  - Module: ESNext with bundler resolution
  - JSX: react-jsx
  - Strict mode enabled with additional linting flags
- `tsconfig.node.json`: Configuration for Vite config and other Node.js files
- `tsconfig.json`: Root configuration that references both configs

## Build System

- **Vite 7.x**: Build tool and dev server
- **@vitejs/plugin-react**: Uses Babel for Fast Refresh during development
- The build process runs `tsc -b` (TypeScript project build) followed by `vite build`

## Code Quality

- **ESLint**: Flat config format (`eslint.config.js`)
  - Configured for TypeScript files (`**/*.{ts,tsx}`)
  - Uses recommended configs from @eslint/js, typescript-eslint, react-hooks, and react-refresh
  - Targets browser globals with ES2020 syntax
  - Ignores `dist/` directory
