# Secure Banking API

A production-ready RESTful Banking API built with Node.js, Express, and MongoDB.

## Features

- **JWT Authentication**: Secure user registration and login.
- **Account Management**: Create and view bank accounts.
- **Transactions**: Atomic transfers, deposits, and withdrawals using MongoDB sessions.
- **Security**: Rate limiting, input validation, and password hashing.
- **Error Handling**: Centralized error management middleware.

## Prerequisites

- Node.js (v14+)
- MongoDB (Local or Atlas)

## Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example` and add your configuration.

## Running the API

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Create a new user
- `POST /api/auth/login` - Login and get JWT

### Accounts
- `POST /api/accounts` - Create a bank account (Auth required)
- `GET /api/accounts` - Get all user accounts (Auth required)
- `GET /api/accounts/:id` - Get specific account details (Auth required, owner only)

### Transactions
- `POST /api/transactions/deposit` - Deposit money into an account (Auth required)
- `POST /api/transactions/withdraw` - Withdraw money from an account (Auth required, owner only)
- `POST /api/transactions/transfer` - Transfer money between accounts (Auth required, owner only, atomic)
- `GET /api/transactions/history/:accountNumber` - Get transaction history (Auth required, owner only)

## Project Structure

```
controllers/    # Business logic
models/         # Database schemas
routes/         # API routes
middleware/     # Auth, validation, error handling
config/         # Database connection
app.js          # Express app setup
server.js       # Entry point
```
