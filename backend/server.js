require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/db/db');
const initSocketServer = require('./src/sockets/socket.server');
const httpServer = require('http').createServer(app);

// DATABASE CONNECTION CALLING:-
connectDB();
initSocketServer(httpServer, app.allowedOrigins);


// SOCKET IO:-



const PORT = process.env.PORT || 3000;
httpServer.listen(PORT , ()=>{
    console.log(`server is running on port ${PORT}`);
})