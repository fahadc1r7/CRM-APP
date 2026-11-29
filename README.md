# MiniCRM

Full-stack CRM built with React (Vite + Tailwind), Express, MongoDB Atlas and JWT authentication. Each user sees only their own customers.

## Features
- Register and login with hashed passwords (bcrypt) and JWT tokens
- Protected API routes
- Add, edit and delete customers
- Customers are private to each user

## Run locally

### Server
    cd server
    npm install
    npx nodemon server.js

### Client
    cd client
    npm install
    npm run dev

## server/.env

    PORT=5000
    MONGO_URL=your-atlas-connection-string
    JWT_SECRET=a-long-random-string