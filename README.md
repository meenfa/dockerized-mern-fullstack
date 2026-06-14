# 🐳 Dockerized MERN Stack

A simple MERN (MongoDB, Express, React, Node)  application containerized using Docker Compose. This project uses **MongoDB Atlas** for cloud database management and implements hot-reloading for a seamless development experience.

## Key Features
- **Containerized Architecture:** Isolated environments for Client, Server, and Database.
- **Hot Reloading:** Instant code updates without rebuilding images.
- **Cloud Database:** Integrated with MongoDB Atlas for scalable data storage.
- **Type-Safe:** Built with TypeScript on both the frontend and backend.
- **Environment Management:** Secure handling of secrets via `.env` files.

## Tech Stack
- **Frontend:** React.js, Vite, Axios, TypeScript
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB Atlas
- **DevOps:** Docker, Docker Compose

## Getting Started
1. Clone the repository.
2. Create a `.env` file in the root directory (see `.env.example`).
3. Run `docker-compose up -d --build`.
4. Visit `http://localhost:4173` to view the app.