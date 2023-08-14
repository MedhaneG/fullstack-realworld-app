# Fullstack RealWorld App

A full-stack application following the [RealWorld](https://github.com/gothinkster/realworld) spec.
Backend: Node.js/Express + PostgreSQL. Frontend: React + TypeScript.

## Features
- User authentication (JWT)
- CRUD articles with tags
- Comments on articles
- Follow users / Favorite articles
- Global and personal feed
- Pagination and filtering

## Monorepo Structure
```
packages/
  backend/   - Express API server
  frontend/  - React SPA
  shared/    - Shared types and utilities
```

## Quick Start
```bash
npm install
npm run dev        # starts both backend and frontend
npm run test       # runs all tests
```
