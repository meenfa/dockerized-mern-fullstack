# 🐳 Fullstack MERN Vite Docker

A production-grade MERN (MongoDB, Express, React, Node) application fully containerized using Docker Compose. This project features a **multi-stage build** process, an **Nginx reverse proxy** for the frontend, and a **local MongoDB** instance for efficient development.

## 🚀 Key Features
- **Production-Ready Architecture:** Multi-stage Dockerfiles for optimized image size and security.
- **Nginx Reverse Proxy:** The frontend is served via Nginx, which also proxies API requests to eliminate CORS issues.
- **Local Database:** Integrated local MongoDB container with persistent volume storage.
- **Type-Safe:** Built with TypeScript on both the frontend and backend.
- **Clean Separation:** Distinct build and runtime stages for both Client and Server.

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, Axios, TypeScript, Nginx
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB (Local Container)
- **DevOps:** Docker, Docker Compose

