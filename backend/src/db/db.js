const mongoose = require('mongoose');

let connecting = null;

// Reuses one connection per process and retries after a failed attempt.
function connectDB(){
    if(mongoose.connection.readyState === 1) return Promise.resolve();

    if(!connecting){
        connecting = mongoose
            .connect(process.env.MONGODB_URL, { serverSelectionTimeoutMS: 10000 })
            .then(() => { console.log("Connect to DB"); })
            .finally(() => { connecting = null; });
    }
    return connecting;
}

module.exports = connectDB;
