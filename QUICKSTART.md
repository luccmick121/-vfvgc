# Quick Start Guide

## Prerequisites

Ensure you have the following installed:
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Setup Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env` file (or copy from `.env.example`):

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/dbname?schema=public"
PORT=3000
NODE_ENV=development
```

### 3. Setup Database

Make sure PostgreSQL is running, then:

```bash
# Generate Prisma Client
npm run prisma:generate

# Apply database migrations
npm run prisma:migrate

# (Optional) Seed with sample data
npm run db:seed
```

### 4. Start Development Server

```bash
npm run dev
```

The server will start at `http://localhost:3000`

## Verify Installation

### Check API Root

```bash
curl http://localhost:3000/
```

Expected response:
```json
{
  "success": true,
  "message": "Welcome to the API",
  "version": "1.0.0"
}
```

### Check Health Endpoint

```bash
curl http://localhost:3000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is healthy",
  "timestamp": "2024-10-22T19:00:00.000Z",
  "database": "connected"
}
```

## Common Commands

```bash
# Development
npm run dev              # Start dev server with hot reload

# Build
npm run build            # Compile TypeScript to JavaScript
npm start                # Run production build

# Database
npm run prisma:generate  # Generate Prisma Client
npm run prisma:migrate   # Create and apply migration
npm run prisma:studio    # Open database GUI
npm run db:seed          # Seed database
```

## Troubleshooting

### Database Connection Failed

If you see `Can't reach database server` error:

1. Check PostgreSQL is running:
   ```bash
   # Linux/Mac
   sudo service postgresql status
   # or
   pg_ctl status
   ```

2. Verify database exists:
   ```bash
   psql -U postgres
   \l  # List databases
   CREATE DATABASE mydb;  # Create if needed
   ```

3. Check credentials in `.env` file match your PostgreSQL setup

### Port Already in Use

If port 3000 is already in use, change `PORT` in `.env`:

```env
PORT=3001
```

### Module Not Found Errors

Reinstall dependencies:

```bash
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

- Read [README.md](./README.md) for full documentation
- Read [DEVELOPMENT.md](./DEVELOPMENT.md) for development guide
- Explore the code structure in `src/` directory
- Check the Prisma schema in `prisma/schema.prisma`

## Project Structure Overview

```
project/
├── src/
│   ├── config/          # Configuration (DB, env)
│   ├── controllers/     # Request handlers
│   ├── middlewares/     # Express middlewares
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── types/           # TypeScript types
│   ├── app.ts          # Express app setup
│   └── server.ts       # Entry point
├── prisma/
│   ├── migrations/      # DB migrations
│   ├── schema.prisma   # Database schema
│   └── seed.ts         # Seed script
└── dist/               # Compiled JavaScript
```

## Available Models

The database includes two models:

**User:**
- id, email (unique), name, password
- timestamps: createdAt, updatedAt
- relations: products (one-to-many)

**Product:**
- id, name, description, price, stock
- timestamps: createdAt, updatedAt  
- relations: user (many-to-one)

## Support

For more detailed information:
- Architecture: [DEVELOPMENT.md](./DEVELOPMENT.md)
- API Docs: [README.md](./README.md)
- Prisma Docs: https://www.prisma.io/docs
- Express Docs: https://expressjs.com
