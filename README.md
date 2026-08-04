Comments System Backend

Backend part of the Comments System application.

Live API

API URL: https://comments-system-backend.onrender.com

Technologies
NestJS
Prisma ORM
PostgreSQL
Docker
Docker Compose
SVG Captcha
sanitize-html
TypeScript
Features
Create comments
Nested replies
CAPTCHA validation
Server-side validation
HTML sanitization
Sorting by User Name, Email and Date
Pagination
REST API
API Endpoints
Get comments
GET /comments
Create comment
POST /comments
Get CAPTCHA
GET /captcha
Project Structure
src/
├── comments/
├── captcha/
├── prisma/
├── app.module.ts
Installation

Clone the repository:

git clone https://github.com/viktorhnatiuk136/comments-system-backend.git

Install dependencies:

npm install

Create a .env file:

DATABASE_URL=your_postgresql_connection_string

Run the application:

npm run start:dev

The API will be available at:

http://localhost:3000
Run with Docker

Build and start containers:

docker compose up --build -d

Check running containers:

docker compose ps

Stop containers:

docker compose down
Database

The application uses PostgreSQL with Prisma ORM.

Run migrations:

npx prisma migrate deploy

Generate Prisma Client:

npx prisma generate
Deployment
Backend: Render
Database: PostgreSQL
Containerization: Docker
Frontend Repository

https://github.com/viktorhnatiuk136/comments-system-frontend

Author

Viktor Hnatiuk
