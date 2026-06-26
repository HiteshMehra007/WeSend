# WeSend

WeSend is an email notification service built with Express, BullMQ, Redis, and Nodemailer. The API accepts email requests, pushes them into a Redis-backed queue, and a worker processes the queue asynchronously.

## Features

- Queue-based email processing with BullMQ
- Redis-backed job storage
- Retry support with exponential backoff
- Custom email endpoint
- Welcome email endpoint
- SMTP delivery through Nodemailer

## Tech Stack

- Node.js
- Express
- BullMQ
- Redis
- Nodemailer

## Project Structure

```text
03-notification-service/
  src/
    email.js              # Nodemailer transporter and sendEmail helper
    emailQueue.js         # BullMQ queue producer
    index.js              # Express API server
    redisConnection.js    # Shared Redis connection config
    worker.js             # BullMQ worker that sends emails
  .env                    # Local environment variables, not committed
  package.json
```

## Prerequisites

- Node.js with `--env-file` support
- Redis running locally on port `6379`
- SMTP credentials, such as a Gmail app password

This repository includes a Redis service in the root `docker-compose.yml`.

From the repository root:

```bash
docker compose up -d redis
```

If the container already exists:

```bash
docker start local-redis
```

## Setup

Install dependencies from this folder:

```bash
npm install
```

Create a `.env` file in `03-notification-service/`:

```env
PORT=3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
REDIS_HOST=localhost
REDIS_PORT=6379
```

Do not commit `.env`. It is already listed in `.gitignore`.

## Running the Service

Start the API server:

```bash
npm run dev
```

Start the worker in a separate terminal:

```bash
cd src
node --env-file=../.env worker.js
```

The API adds jobs to the queue. The worker consumes those jobs and sends the emails.

## API Endpoints

### Send Custom Email

```http
POST /send-email
Content-Type: application/json
```

Request body:

```json
{
  "to": ["user@example.com"],
  "subject": "Hello from WeSend",
  "message": "This is a custom notification."
}
```

Example:

```bash
curl -X POST http://localhost:3000/send-email \
  -H "Content-Type: application/json" \
  -d "{\"to\":[\"user@example.com\"],\"subject\":\"Hello from WeSend\",\"message\":\"This is a custom notification.\"}"
```

### Send Welcome Email

```http
POST /welcome-email
Content-Type: application/json
```

Request body:

```json
{
  "to": ["user@example.com"]
}
```

Example:

```bash
curl -X POST http://localhost:3000/welcome-email \
  -H "Content-Type: application/json" \
  -d "{\"to\":[\"user@example.com\"]}"
```

## Queue Behavior

Each email job is added to the `email-queue` queue with:

- `attempts: 3`
- exponential backoff
- initial backoff delay of `1000ms`

## Redis Configuration

The service uses this Redis config by default:

```env
REDIS_HOST=localhost
REDIS_PORT=6379
```