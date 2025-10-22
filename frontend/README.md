# Frontend

React + TypeScript frontend application powered by Vite.

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

From the root directory:

```bash
npm install
```

Or from the frontend directory:

```bash
cd frontend
npm install
```

### Environment Setup

1. Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

2. Update the environment variables as needed.

### Development

Run the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` by default.

### Building

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

### Testing

Run tests:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run tests with coverage:

```bash
npm run test:coverage
```

### Linting

Check for linting errors:

```bash
npm run lint
```

Fix linting errors:

```bash
npm run lint:fix
```

### Type Checking

Run TypeScript type checking:

```bash
npm run type-check
```

## Project Structure

```
frontend/
├── public/             # Static assets
├── src/
│   ├── App.tsx         # Main App component
│   ├── App.css         # App styles
│   ├── main.tsx        # Application entry point
│   ├── index.css       # Global styles
│   └── vite-env.d.ts   # Vite type definitions
├── index.html          # HTML template
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## Features

- ⚡️ Vite for fast development and builds
- ⚛️ React 18
- 🔷 TypeScript
- 🎨 CSS Modules support
- 🔥 Hot Module Replacement (HMR)
- 📦 API proxy configuration for backend integration
