# Full-Stack Monorepo

A modern full-stack monorepo with separate backend and frontend workspaces, shared tooling, and Docker Compose for local PostgreSQL.

## 🏗️ Project Structure

```
.
├── backend/               # Express.js + TypeScript backend
│   ├── src/
│   │   └── index.ts      # Main server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
├── frontend/              # React + TypeScript frontend
│   ├── src/
│   │   ├── App.tsx       # Main App component
│   │   ├── main.tsx      # Entry point
│   │   └── ...
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── README.md
├── docker-compose.yml     # PostgreSQL database service
├── package.json           # Root package with workspace configuration
├── .eslintrc.json        # Shared ESLint configuration
├── .prettierrc           # Shared Prettier configuration
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **Docker** and **Docker Compose** (for PostgreSQL)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd <repository-name>
```

2. Install dependencies for all workspaces:

```bash
npm install
```

3. Set up environment variables:

```bash
# Copy the example environment file
cp .env.example .env

# Set up backend environment
cp backend/.env.example backend/.env

# Set up frontend environment
cp frontend/.env.example frontend/.env
```

4. Start the PostgreSQL database:

```bash
npm run docker:up
```

### Development

Start both frontend and backend in development mode:

```bash
npm run dev
```

Or start them individually:

```bash
# Start backend only
npm run dev:backend

# Start frontend only
npm run dev:frontend
```

The services will be available at:

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **PostgreSQL**: localhost:5432

## 📜 Available Scripts

### Root Level Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start both frontend and backend in development mode |
| `npm run dev:backend` | Start backend in development mode |
| `npm run dev:frontend` | Start frontend in development mode |
| `npm run build` | Build both frontend and backend for production |
| `npm run build:backend` | Build backend only |
| `npm run build:frontend` | Build frontend only |
| `npm run lint` | Lint all workspaces |
| `npm run lint:fix` | Fix linting errors in all workspaces |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run type-check` | Run TypeScript type checking for all workspaces |
| `npm run test` | Run tests in all workspaces |
| `npm run test:backend` | Run backend tests only |
| `npm run test:frontend` | Run frontend tests only |
| `npm run clean` | Remove all node_modules and build artifacts |
| `npm run docker:up` | Start Docker services (PostgreSQL) |
| `npm run docker:down` | Stop Docker services |
| `npm run docker:logs` | View Docker logs |
| `npm run db:reset` | Reset database (destroy and recreate) |

## 🐳 Docker & Database

### Starting PostgreSQL

```bash
npm run docker:up
```

This will start a PostgreSQL 16 instance with the following default credentials:

- **Host**: localhost
- **Port**: 5432
- **Database**: fullstack_db
- **Username**: postgres
- **Password**: postgres

### Managing the Database

```bash
# Stop PostgreSQL
npm run docker:down

# View logs
npm run docker:logs

# Reset database (WARNING: destroys all data)
npm run db:reset
```

### Database Connection

The backend can connect to PostgreSQL using the `DATABASE_URL` environment variable:

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/fullstack_db
```

## 🔧 Configuration

### ESLint

Shared ESLint configuration is in `.eslintrc.json` at the root. Both workspaces extend this configuration.

### Prettier

Shared Prettier configuration is in `.prettierrc` at the root.

### TypeScript

Each workspace has its own `tsconfig.json` for workspace-specific TypeScript configuration.

## 📦 Workspaces

This project uses npm workspaces to manage multiple packages in a monorepo structure.

- **backend**: Express.js API server
- **frontend**: React application with Vite

You can run commands in specific workspaces using:

```bash
npm run <script> -w <workspace>
```

For example:

```bash
npm run dev -w backend
npm run build -w frontend
```

## 🧪 Testing

Run tests for all workspaces:

```bash
npm run test
```

Or test individual workspaces:

```bash
npm run test:backend
npm run test:frontend
```

## 🎨 Code Style

This project uses ESLint and Prettier for code quality and formatting.

Check and fix linting issues:

```bash
npm run lint
npm run lint:fix
```

Format code:

```bash
npm run format
```

## 🔍 Type Checking

Run TypeScript type checking across all workspaces:

```bash
npm run type-check
```

## 📚 Documentation

For more details on each workspace, see their respective README files:

- [Backend Documentation](./backend/README.md)
- [Frontend Documentation](./frontend/README.md)

## 🌱 Environment Variables

### Root `.env`

```env
# Database Configuration
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=fullstack_db
POSTGRES_PORT=5432
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/fullstack_db

# Application Configuration
NODE_ENV=development
PORT=3000

# Frontend Configuration
VITE_API_URL=http://localhost:3000
```

### Backend `.env`

```env
# Server Configuration
NODE_ENV=development
PORT=3000
HOST=0.0.0.0

# Database Configuration
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/fullstack_db

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

### Frontend `.env`

```env
# API Configuration
VITE_API_URL=http://localhost:3000
```

## 🛠️ Tech Stack

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Testing**: Jest
- **Validation**: Zod

### Frontend

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Testing**: Vitest
- **Styling**: CSS

### Development Tools

- **Package Manager**: npm with workspaces
- **Linting**: ESLint
- **Formatting**: Prettier
- **Containerization**: Docker & Docker Compose

## 🤝 Contributing

1. Create a new branch for your feature
2. Make your changes
3. Run tests, linting, and type checking
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
