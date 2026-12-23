// Vercel entry point: one function serves the Express API and Socket.IO.
// Vercel accepts an http.Server as the default export and forwards WebSocket upgrades to it.
import server from '../backend/src/httpServer.js';

export default server;
