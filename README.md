# ChatGPT Clone

A ChatGPT-like conversational AI web application that allows users to create chat sessions, send messages, and receive real-time AI-generated responses.

## 🚀 Tech Stack

* **React** (Frontend UI)
* **Redux Toolkit** (State management)
* **Node.js & Express** (Backend server)
* **MongoDB** (Database)
* **Socket.IO** (Real-time communication)
* **TailwindCSS** (Styling)
* **Pinecone** (Vector Database for embeddings)
* **RAG (Retrieval Augmented Generation)** for enhanced AI responses

## ✨ Features

* User Authentication (Login / Register)
* Create and manage chat sessions
* Real-time message streaming via Socket.IO
* AI response generation using RAG
* Vector similarity search powered by Pinecone
* Stores conversation history per user
* Clean & responsive UI built with TailwindCSS

## 📂 Project Structure (High-Level)

```
project
│
├── client/            # React Frontend
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── store/     # Redux
│   │   └── api/
│   └── ...
│
└── server/            # Backend API
    ├── routes/
    ├── controllers/
    ├── models/
    └── ...
```

## 🧑‍💻 Installation & Setup

### 1️⃣ Clone the Repository

```
$ git clone https://github.com/adityamaurya-git/chatgpt-clone.git
$ cd chatgpt-clone
```

### 2️⃣ Setup Client

```
$ cd client
$ npm install
$ npm start
```

### 3️⃣ Setup Server

```
$ cd server
$ npm install
$ npm run dev
```

## 🔧 Environment Variables 

Create a `.env` file in the `server/` directory:

```
MONGO_URL=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
ORIGIN=http://localhost:3000
PINECON_API_KEY=your_Pinecone_api_key
GEMINI_API_KEY=your_api_key
```

## 📖 Usage

* Register/Login
* Create a new chat
* Start messaging your AI assistant

## 👤 Author

**GitHub:** [https://github.com/adityamaurya-git](https://github.com/adityamaurya-git)

## ⭐️ Show Your Support

If you like this project, please give it a star!

```
⭐️ Star this repo → It helps!
```

## ☁️ Deployment (Vercel)

The React app and the Express + Socket.IO backend deploy as **one Vercel project** (see `vercel.json`).

1. Import the repo in Vercel and keep **Root Directory** at the repository root (not `frontend`).
2. Make sure **Fluid Compute** is enabled; WebSockets need it (default for new projects).
3. Add the variables from `backend/.env.example` under **Environment Variables**.
4. In MongoDB Atlas → **Network Access**, allow `0.0.0.0/0`, because Vercel functions have no fixed IP.

The Pinecone index `chat-gpt` is created automatically if it is missing. Do not create it in the Pinecone console, which makes an incompatible "document" index. If Pinecone is unavailable, chat still works without long-term memory. A daily cron job calls `/api/keep-alive` so the free databases are not idle.

For local development, run `npm run dev` in both `backend` and `frontend`; Vite proxies `/api` to port 3000.
