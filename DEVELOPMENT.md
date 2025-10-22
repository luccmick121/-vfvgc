# Development Guide

## Getting Started

### Initial Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
PORT=3000
NODE_ENV=development
```

3. Generate Prisma Client:
```bash
npm run prisma:generate
```

4. Start PostgreSQL database (ensure it's running on the configured host/port)

5. Run database migrations:
```bash
npm run prisma:migrate
```

6. (Optional) Seed the database with sample data:
```bash
npm run db:seed
```

7. Start the development server:
```bash
npm run dev
```

The server will be available at `http://localhost:3000`

## Development Workflow

### Running the Development Server

```bash
npm run dev
```

This starts the server with hot reload using `ts-node-dev`. The server automatically restarts when you make changes to TypeScript files.

### Database Schema Changes

When you modify the Prisma schema:

1. Update `prisma/schema.prisma`
2. Create and apply migration:
```bash
npm run prisma:migrate
```
3. Prisma Client is automatically regenerated

### Building for Production

```bash
npm run build
```

This compiles TypeScript files to JavaScript in the `dist/` directory.

### Running Production Build

```bash
npm run build
npm start
```

## Project Architecture

### Layered Architecture

The application follows a layered architecture pattern:

1. **Routes Layer** (`src/routes/`)
   - Define HTTP endpoints
   - Map routes to controllers
   - Handle route-level middleware

2. **Controllers Layer** (`src/controllers/`)
   - Handle HTTP requests and responses
   - Validate input data
   - Call service layer methods
   - Format responses

3. **Services Layer** (`src/services/`)
   - Contain business logic
   - Interact with database through Prisma
   - Perform data transformations
   - Handle complex operations

4. **Middlewares Layer** (`src/middlewares/`)
   - Cross-cutting concerns
   - Error handling
   - Request logging
   - Authentication (to be added)

5. **Configuration Layer** (`src/config/`)
   - Environment configuration
   - Database client setup
   - External service configuration

### Data Flow

```
Request → Routes → Controllers → Services → Database (Prisma)
                                     ↓
Response ← Routes ← Controllers ← Services
```

## Database Management

### Prisma Commands

**Generate Client:**
```bash
npm run prisma:generate
```
Generates TypeScript types and client from schema.

**Create Migration:**
```bash
npm run prisma:migrate
```
Creates a new migration file and applies it to the database.

**Deploy Migrations:**
```bash
npm run prisma:migrate:deploy
```
Apply pending migrations (for production).

**Push Schema:**
```bash
npm run db:push
```
Push schema changes directly to database without creating migrations (useful for prototyping).

**Studio:**
```bash
npm run prisma:studio
```
Opens Prisma Studio - a visual database browser.

**Seed Database:**
```bash
npm run db:seed
```
Runs the seed script to populate database with sample data.

### Migration Best Practices

- Always review generated migration SQL before applying
- Test migrations on a development database first
- Create descriptive migration names
- Never edit applied migrations
- Keep migrations in version control

## API Endpoints

### Current Endpoints

**Root Endpoint:**
```
GET /
```
Returns API welcome message.

**Health Check:**
```
GET /api/health
```
Returns server health status and database connectivity.

### Adding New Endpoints

1. Create a service in `src/services/`:
```typescript
// src/services/exampleService.ts
import prisma from '../config/database';

export const exampleService = {
  async getAll() {
    return await prisma.example.findMany();
  },
};
```

2. Create a controller in `src/controllers/`:
```typescript
// src/controllers/exampleController.ts
import { Request, Response } from 'express';
import { exampleService } from '../services/exampleService';

export const getExamples = async (_req: Request, res: Response) => {
  try {
    const examples = await exampleService.getAll();
    res.json({ success: true, data: examples });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch examples' });
  }
};
```

3. Create routes in `src/routes/`:
```typescript
// src/routes/exampleRoutes.ts
import { Router } from 'express';
import { getExamples } from '../controllers/exampleController';

const router = Router();

router.get('/', getExamples);

export default router;
```

4. Register routes in `src/routes/index.ts`:
```typescript
import exampleRoutes from './exampleRoutes';

router.use('/examples', exampleRoutes);
```

## Error Handling

The application uses centralized error handling via the `errorHandler` middleware.

### Throwing Errors

```typescript
const error = new Error('Something went wrong') as AppError;
error.statusCode = 400;
throw error;
```

### Error Response Format

```json
{
  "success": false,
  "error": {
    "message": "Error message",
    "stack": "Stack trace (development only)"
  }
}
```

## Logging

Request logging is automatic via the `logger` middleware. Logs include:
- Timestamp
- HTTP method
- Request path
- Response status code
- Request duration

## TypeScript Configuration

The project uses strict TypeScript configuration:
- Strict mode enabled
- No implicit any
- Strict null checks
- Unused locals/parameters detection
- No implicit returns

## Environment Variables

Required variables:

- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment: `development` or `production`

## Testing

Testing infrastructure is not yet implemented. Consider adding:
- Jest for unit testing
- Supertest for API testing
- Test database for integration tests

## Next Steps

Suggested features to implement:

1. **Authentication & Authorization**
   - JWT-based authentication
   - User registration/login
   - Protected routes

2. **CRUD Operations**
   - User management endpoints
   - Product management endpoints

3. **Validation**
   - Input validation middleware (e.g., express-validator, zod)
   - Data sanitization

4. **Documentation**
   - Swagger/OpenAPI documentation
   - API versioning

5. **Testing**
   - Unit tests for services
   - Integration tests for endpoints
   - E2E tests

6. **Performance**
   - Response caching
   - Database query optimization
   - Rate limiting

7. **Security**
   - Helmet.js for security headers
   - CSRF protection
   - Input sanitization

8. **Monitoring**
   - Application logging (Winston, Pino)
   - Error tracking (Sentry)
   - Performance monitoring
