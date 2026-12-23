const http = require('http');
const app = require('./app');
const connectDB = require('./db/db');
const initSocketServer = require('./sockets/socket.server');

// Shared by server.js (local / always-on hosts) and api/index.mjs (Vercel).
const httpServer = http.createServer(app);
initSocketServer(httpServer, app.allowedOrigins);

// Start connecting early; requests await the same promise and retry on failure.
connectDB().catch((err) => console.error('MongoDB connection failed:', err.message));

module.exports = httpServer;
