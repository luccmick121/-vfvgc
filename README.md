# Backend API with Express, TypeScript, and Prisma

A robust backend API built with Express.js, TypeScript, and Prisma ORM with PostgreSQL.

## Features

- **Express.js** - Fast, unopinionated web framework
- **TypeScript** - Type-safe development
- **Prisma** - Modern database ORM
- **PostgreSQL** - Reliable relational database
- **Hot Reload** - Development server with ts-node-dev
- **Environment Configuration** - Managed via dotenv
- **Error Handling** - Centralized error handling middleware
- **Request Logging** - Custom logger middleware
- **Health Check** - API health monitoring endpoint

## Project Structure

```
project/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── config/
│   │   ├── database.ts        # Prisma client configuration
│   │   └── env.ts             # Environment configuration
│   ├── controllers/
│   │   └── healthController.ts # Health check controller
│   ├── middlewares/
│   │   ├── errorHandler.ts    # Error handling middleware
│   │   └── logger.ts          # Request logging middleware
│   ├── routes/
│   │   ├── healthRoutes.ts    # Health check routes
│   │   └── index.ts           # Route aggregator
│   ├── services/              # Business logic layer
│   ├── types/                 # TypeScript type definitions
│   ├── app.ts                 # Express app configuration
│   └── server.ts              # Server entry point
├── .env                       # Environment variables
├── .env.example               # Environment variables template
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies
```

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials:
```
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
PORT=3000
NODE_ENV=development
```

5. Generate Prisma client:
```bash
npm run prisma:generate
```

6. Run database migrations:
```bash
npm run prisma:migrate
```

## Database Models

### User Model
- `id` - Unique identifier (UUID)
- `email` - User email (unique)
- `name` - User name
- `password` - User password (hashed)
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp
- `products` - Related products

### Product Model
- `id` - Unique identifier (UUID)
- `name` - Product name
- `description` - Product description (optional)
- `price` - Product price
- `stock` - Available stock quantity
- `userId` - Owner user ID (foreign key)
- `user` - Related user
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

## Available Scripts

### Development
```bash
npm run dev                    # Start development server with hot reload
```

### Build
```bash
npm run build                  # Compile TypeScript to JavaScript
npm start                      # Start production server
```

### Database Management
```bash
npm run prisma:generate        # Generate Prisma client
npm run prisma:migrate         # Create and apply migrations (dev)
npm run prisma:migrate:deploy  # Apply migrations (production)
npm run prisma:studio          # Open Prisma Studio (DB GUI)
npm run db:push                # Push schema changes without migrations
npm run db:seed                # Seed database with initial data
```

## API Endpoints

### Health Check
```
GET /api/health
```

Returns server health status and database connectivity.

**Response:**
```json
{
  "success": true,
  "message": "Server is healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "database": "connected"
}
```

### Root
```
GET /
```

Returns API welcome message.

**Response:**
```json
{
  "success": true,
  "message": "Welcome to the API",
  "version": "1.0.0"
}
```

## Development

The application uses `ts-node-dev` for development, which provides:
- Automatic TypeScript transpilation
- Hot reload on file changes
- Fast restart times

Run the development server:
```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## Database Migrations

To create a new migration after modifying the schema:

1. Update `prisma/schema.prisma`
2. Run migration command:
```bash
npm run prisma:migrate
```
3. Enter a descriptive name for the migration when prompted

## Error Handling

The application includes centralized error handling:
- All errors are caught and processed by the error handler middleware
- Errors include appropriate HTTP status codes
- Development mode includes stack traces
- Production mode returns sanitized error messages

## Logging

Request logging includes:
- HTTP method
- Request path
- Response status code
- Request duration
- Timestamp

## Environment Variables

Required environment variables:

- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

## License

ISC
