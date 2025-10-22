# Database Initialization Scripts

This directory contains SQL scripts that are automatically executed when the PostgreSQL container starts for the first time.

## Usage

- Place `.sql` or `.sh` files in this directory
- Files are executed in alphabetical order
- Scripts are only run on first container startup (when the data volume is empty)

## Example

```sql
-- 01-init.sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Resetting the Database

To run these scripts again, you need to remove the Docker volume:

```bash
npm run db:reset
```

This will destroy all data and recreate the database with the initialization scripts.
