# Backend

Express.js backend service with TypeScript and PostgreSQL.

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL (via Docker or local installation)

### Installation

From the root directory:

```bash
npm install
```

Or from the backend directory:

```bash
cd backend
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

The server will start on `http://localhost:3000` by default.

### Building

Build the TypeScript code:

```bash
npm run build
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

## API Endpoints

### Health Check

- **GET** `/health` - Returns the health status of the service

### API Root

- **GET** `/api` - Returns a welcome message

## Project Structure

```
backend/
├── src/
│   └── index.ts        # Main application entry point
├── dist/               # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```
