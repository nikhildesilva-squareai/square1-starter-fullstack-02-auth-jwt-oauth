# Auth System (JWT + OAuth) — Square 1 AI starter

**Part of [Square 1 AI](https://square1-tutor.vercel.app) · Full Stack Development · Project 2.**

🛠️ **Full-stack project.** This repo provides the project scaffold, function stubs, and contract tests. Read the full brief on Square 1 for guidance.

MIT licensed — fork it, build on it, put it in your portfolio.

---

# P02 — Auth System (JWT + OAuth)

Build an authentication system using JSON Web Tokens and OAuth integration with Node.js and Express.

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start the development server
npm run dev
```

## Project Structure

```
src/
  index.js            # Express app entry point
  routes/
    auth.js           # Authentication routes (register, login, profile)
  middleware/
    auth.js           # JWT verification middleware
tests/
  auth.test.js        # Test suite
```

## API Endpoints

| Method | Path             | Description         | Auth Required |
|--------|------------------|---------------------|---------------|
| POST   | /auth/register   | Create a new user   | No            |
| POST   | /auth/login      | Log in and get JWT  | No            |
| GET    | /auth/profile    | Get user profile    | Yes           |

## Running Tests

```bash
npm test
```
