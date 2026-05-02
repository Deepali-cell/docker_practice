Collaborative Code Editor (Docker Practice Project)

This is a simple real-time collaborative code editor built for Docker practice. The main goal of this project was to understand containerization of a full-stack MERN application and how frontend, backend, and real-time services work together in a Docker environment.

It’s not a production-level app — just a hands-on learning project.

🚀 Tech Stack

Frontend

React.js
SCSS
Yjs (for real-time collaboration)
y-monoaco-editor (Monaco editor integration)
Socket.io client

Backend

Node.js
Express.js
Socket.io

Other

Docker
Docker Compose
📌 Features
Real-time collaborative code editing
Multiple users can join the same session
Live sync using Yjs + WebSockets
Monaco editor integration (VS Code-like experience)
Separate Docker setup for frontend and backend
🐳 Docker Setup

This project was mainly built to practice Docker, so both frontend and backend are containerized separately.

Services:
Frontend container (React app)
Backend container (Node + Express server)
WebSocket connection handled via backend
▶️ How to Run

Make sure Docker and Docker Compose are installed.

docker-compose up --build

Frontend will run on:

http://localhost:5173

Backend will run on:

http://localhost:3000
🧠 What I Learned
How to containerize a full-stack app
Connecting multiple services using Docker Compose
Working with real-time collaboration using Yjs
Managing WebSocket communication in a Docker environment
Structuring MERN apps for deployment
⚠️ Notes

This project is just for practice and learning purposes. The focus was more on Docker + real-time sync rather than building a production-ready editor.
