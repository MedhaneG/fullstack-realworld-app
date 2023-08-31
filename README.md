# Fullstack RealWorld App

A full-stack implementation of the [RealWorld](https://github.com/gothinkster/realworld) spec.

## Architecture
- **Monorepo** with npm workspaces
- **Backend**: Express + TypeScript + Knex + PostgreSQL
- **Frontend**: React + TypeScript + Vite + TanStack Query + Zustand
- **Shared**: Common types and validation logic

## Features
- User registration and authentication (JWT)
- Create/Read/Update/Delete articles
- Comments on articles
- Follow users
- Favorite articles
- Tag-based filtering
- Paginated feeds (global + personal)

## Getting Started
```bash
# Install all dependencies
npm install

# Start PostgreSQL (via Docker)
docker-compose up db -d

# Run migrations
npm run migrate -w backend

# Seed demo data
npm run seed -w backend

# Start dev servers (backend :4000, frontend :3000)
npm run dev
```

## Testing
```bash
npm run test           # Run all tests
npm run test -w backend   # Backend only
npm run test -w frontend  # Frontend only
```

## Docker
```bash
docker-compose up      # Start full stack
```
