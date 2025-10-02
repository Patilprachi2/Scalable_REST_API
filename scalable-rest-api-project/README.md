# Scalable REST API with Auth & Role-Based Access (Demo)

This archive contains a Node.js + Express backend and a simple React frontend.

## Structure
- backend/: Express + Sequelize + Postgres
- frontend/: React test UI

## Quick start (using docker-compose)
1. Copy `.env.example` to `.env` inside backend/ and adjust if needed.
2. From the `backend/` directory run:
   ```
   docker-compose up --build
   ```
3. Frontend:
   ```
   cd frontend
   npm install
   REACT_APP_API_URL=http://localhost:4000/api/v1 npm start
   ```

Swagger: http://localhost:4000/api-docs
API base: http://localhost:4000/api/v1

(This is a demo scaffold. For production harden secrets, use HttpOnly cookies, refresh tokens, rate-limiting, etc.)
