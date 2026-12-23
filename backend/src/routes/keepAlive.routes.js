const express = require('express');
const mongoose = require('mongoose');
const { pingMemory } = require('../services/vector.service');
const router = express.Router();

// Called daily by Vercel Cron so the free MongoDB and Pinecone plans see activity.
// Vercel sends CRON_SECRET as a bearer token when that variable is set.
router.get('/', async (req, res) => {
    const secret = process.env.CRON_SECRET;
    if(secret && req.headers.authorization !== `Bearer ${secret}`){
        return res.status(401).json({ message:"Unauthorized" });
    }

    const [mongo, pinecone] = await Promise.allSettled([
        mongoose.connection.db.command({ ping: 1 }),
        pingMemory(),
    ]);
    for(const r of [mongo, pinecone]){
        if(r.status === 'rejected') console.error('keep-alive failed:', r.reason);
    }

    const ok = mongo.status === 'fulfilled' && pinecone.status === 'fulfilled';
    res.status(ok ? 200 : 503).json({ mongo: mongo.status, pinecone: pinecone.status });
});

module.exports = router;
