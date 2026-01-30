# Backend Setup

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Setup environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

3. **Run dev server**:
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests

## Project Structure

- `src/config/` - Database and configuration files
- `src/controllers/` - Route handlers
- `src/middleware/` - Custom middleware (auth, etc.)
- `src/models/` - Database models
- `src/routes/` - API route definitions
- `src/server.js` - Main server file

## API Documentation

See main README.md for API endpoints.
