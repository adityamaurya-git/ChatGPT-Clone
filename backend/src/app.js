const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const path = require('path');

// ROUTERS:- 

const authRoutes = require('./routes/auth.routes')
const chatRoutes = require("./routes/chat.routes")
const messageRoutes = require("./routes/message.routes")
const keepAliveRoutes = require("./routes/keepAlive.routes")
const connectDB = require("./db/db")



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

// Make sure MongoDB is connected before any API route runs.
app.use('/api', async (req, res, next) => {
    try{
        await connectDB();
        next();
    }catch(err){
        console.error('MongoDB connection failed:', err.message);
        res.status(503).json({ message:"Database unavailable." });
    }
});

// ROUTES SETUP:-
app.use('/api/auth' , authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/messages' , messageRoutes);
app.use('/api/keep-alive' , keepAliveRoutes);
app.use('/api' , (req, res) => res.status(404).json({ message:"Not Found" }));


app.get('*name' , (req ,res)=>{
    res.sendFile(path.join(__dirname,  '../public/index.html'));
})
app.allowedOrigins = allowedOrigins;
module.exports = app;