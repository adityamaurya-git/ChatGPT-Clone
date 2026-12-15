const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const path = require('path');

// ROUTERS:- 

const authRoutes = require('./routes/auth.routes')
const chatRoutes = require("./routes/chat.routes")
const messageRoutes = require("./routes/message.routes")



const app = express();

// MIDDLEWARES:-
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));


// Comma-separated list of allowed frontend origins, e.g.
// FRONTEND_URL=https://your-app.vercel.app,http://localhost:5173
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
    .split(',').map((o) => o.trim()).filter(Boolean);

const corsOptions = {
    origin: allowedOrigins,
    credentials: true, // This is the crucial line that allows cookies
};

app.use(cors(corsOptions));

// ROUTES SETUP:-
app.use('/api/auth' , authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/messages' , messageRoutes);


app.get('*name' , (req ,res)=>{
    res.sendFile(path.join(__dirname,  '../public/index.html'));
})
app.allowedOrigins = allowedOrigins;
module.exports = app;