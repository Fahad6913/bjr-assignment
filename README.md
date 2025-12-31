Professional Task Management System

A full-stack task management application built with the MERN stack, featuring modern UI/UX principles, secure authentication, and server-side route guarding.

## Tech Stack

Frontend: Next.js 15 (App Router), Tailwind CSS v4, Shadcn UI, Lucide React.

Backend: Node.js, Express, MongoDB, Mongoose.

Auth: JWT (JSON Web Tokens) with Middleware-based route protection.

State Management: React Hooks (useState, useEffect) and Axios Interceptors.

## Key Features

Secure Authentication: Login and Registration with JWT stored in secure cookies for server-side verification.

Server-Side Protection: Next.js Middleware prevents unauthenticated access to the dashboard and auto-redirects authenticated users away from login pages.

Complete CRUD: Full Task lifecycle management (Create, Read, Update, Delete) with real-time UI updates.

User Profile: Persistent user session and profile display using a protected /me endpoint.

Search & Filter: Client-side filtering for immediate feedback when searching through task lists.

Modern UI: Built with Tailwind v4's new CSS-first engine and Shadcn's accessible component library.

## Installation & Setup

Prerequisites

Node.js (v18+)

MongoDB Atlas account or local MongoDB instance

1. Backend Setup

cd backend
npm install
# Create a .env file in /backend with:
# PORT=5000
# MONGO_URI=your_mongodb_uri
# JWT_SECRET=your_secret_key
npm start


2. Frontend Setup

cd frontend
npm install
# Create a .env.local file in /frontend with:
# NEXT_PUBLIC_API_URL=http://localhost:5000/api
npm run dev


## Project Structure

/frontend/src/middleware.ts: The "Route Guard" that manages access control via cookies.

/frontend/src/app/globals.css: Integrated Tailwind v4 variables and Shadcn themes.

/backend/middleware/auth.js: Verifies JWTs for protected API requests.

/SCALING.md: Technical analysis of future growth and production requirements.

## Assignment Requirements Satisfied

[x] User Registration & Login

[x] Task CRUD Operations

[x] Search/Filter functionality

[x] Protected Routes (Middleware)

[x] User Profile Display

[x] Modern UI Framework (Shadcn/Tailwind v4)

[x] Scalability Documentation
