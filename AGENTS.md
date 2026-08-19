# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

MPE App Store — an AI-powered smart manufacturing tool platform with an extensible plugin architecture. Split into a React frontend (deployed on Netlify) and a Python backend (FastAPI).

### Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend Framework | TanStack Start + TanStack Router v1 |
| Frontend UI | React 19, Tailwind CSS 4 |
| Frontend Build | Vite 7 |
| Backend | Python FastAPI |
| Serverless | Netlify Functions (API proxy) |
| Language | TypeScript 5.7 (frontend), Python 3.11+ (backend) |
| Deployment | Netlify (frontend) + any Python host (backend) |

## Directory Structure

```
mpe-platform/
├── backend/                          # Python FastAPI backend
│   ├── main.py                       # FastAPI app entry point
│   ├── requirements.txt              # Python dependencies
│   ├── libs/                         # Third-party scripts from colleagues
│   │   └── magic_algo.py             # Example: external algorithm script
│   └── routers/                      # API route handlers
│       ├── spc_engine.py             # Native tool: SPC data processing
│       └── tool_wrapper.py           # Wrapper: turns scripts into APIs
│
├── netlify/
│   └── functions/
│       └── api-proxy.mts             # Proxies /api/* to Python backend
│
├── public/
│   └── tools/                        # HTML tools (iframe-embeddable)
│       ├── fc-profile-plot.html      # D110 FC profile plot tool
│       └── spc-auto-plot.html        # SPC Auto Plot tool
│
├── src/                              # React frontend
│   ├── data/
│   │   └── tools.ts                  # Tool registry (App Store core)
│   ├── routes/
│   │   ├── __root.tsx                # Root layout
│   │   ├── index.tsx                 # Home: app store grid
│   │   ├── $toolId.tsx               # Tool detail page
│   │   └── embed.$toolId.tsx         # Iframe sandbox for HTML tools
│   ├── router.tsx                    # TanStack Router setup
│   └── styles.css                    # Global styles (Tailwind)
│
├── netlify.toml                      # Netlify config with API proxy redirect
├── package.json                      # Frontend dependencies
├── tsconfig.json                     # TypeScript config
└── vite.config.ts                    # Vite build config
```

## Adding New Tools

### Adding an HTML Tool (from a colleague)

1. Place the `.html` file in `public/tools/` (e.g., `public/tools/my-tool.html`)
2. Add an entry to `src/data/tools.ts`:
   ```typescript
   {
     id: 'my-tool',
     name: 'My Tool',
     shortDescription: 'Brief description.',
     description: 'Full description.',
     icon: '🔧',
     category: 'Category',
     version: '1.0.0',
     author: 'Author Name',
     type: 'embed',
     embedUrl: '/tools/my-tool.html',
   }
   ```

### Adding a Python Tool (from a colleague)

1. Place the Python script in `backend/libs/` (e.g., `backend/libs/my_script.py`)
2. Create a wrapper in `backend/routers/` that imports and exposes the script as API endpoints
3. Register the router in `backend/main.py`
4. Add a tool entry in `src/data/tools.ts` with `type: 'native'` and `apiEndpoint`

### Adding a Native React Tool

1. Create a new route file in `src/routes/` (e.g., `src/routes/tools.my-tool.tsx`)
2. Add a tool entry in `src/data/tools.ts` with `type: 'native'`

## Tool Registry

The tool registry at `src/data/tools.ts` is the central configuration for all tools. Each tool has a `type` field:

| Type | Description | Where to put files |
|------|-------------|-------------------|
| `embed` | HTML tool in iframe sandbox | `public/tools/*.html` |
| `native` | React page calling backend API | `src/routes/tools.*.tsx` + `backend/routers/` |
| `link` | External download/link | N/A |
| `coming-soon` | Placeholder | N/A |

## Backend API

The Python backend runs independently and is accessed via the `/api/*` proxy:

- **Local dev**: Run `cd backend && uvicorn main:app --reload --port 8000`
- **Production**: Deploy to any Python host, set `BACKEND_URL` env var on Netlify
- **API proxy**: Frontend calls `/api/...` → Netlify Function → Python backend

## Development Commands

```bash
# Frontend
npm run dev          # Start frontend dev server (port 3000)

# Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Full stack with Netlify CLI
netlify dev          # Starts frontend + functions on port 8888
```

## Conventions

### Naming
- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files
- Python: snake_case

### Styling
- Tailwind CSS utility classes
- CSS variables for theme tokens in `styles.css`

### TypeScript
- Strict mode enabled
- Import paths use `@/` alias
- Type-only imports with `type` keyword

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `BACKEND_URL` | Python backend URL (default: `http://localhost:8000`) |
