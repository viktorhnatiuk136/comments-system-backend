# Comments System Backend

Backend part of the Comments System application.

## Technologies

- NestJS
- Prisma ORM
- PostgreSQL
- Docker
- Docker Compose
- SVG Captcha
- sanitize-html

## Features

- Create comments
- Nested replies
- CAPTCHA validation
- Server-side validation
- HTML sanitization
- Sorting
- Pagination

## API Endpoints

### Get comments

```http
GET /comments
```

### Create comment

```http
POST /comments
```

### Get captcha

```http
GET /captcha
```

## Project Structure

src/
├── comments/
├── captcha/
├── prisma/
├── app.module.ts

## Installation

Clone repository:

```bash
git clone https://github.com/viktorhnatiuk136/comments-system-backend.git
```

## Run with Docker

Build and start containers:

```bash
docker compose up --build -d
```

Check running containers:

```bash
docker compose ps
```

Stop containers:

```bash
docker compose down
```

Backend will be available at:

```txt
http://localhost:3000
```

## Database

Database is PostgreSQL running in Docker container.

Prisma migrations are applied automatically during startup.

## Frontend Repository

https://github.com/viktorhnatiuk136/comments-system-frontend

## Author

Viktor Hnatiuk
