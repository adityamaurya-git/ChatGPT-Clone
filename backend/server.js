require('dotenv').config();
const httpServer = require('./src/httpServer');

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT , ()=>{
    console.log(`server is running on port ${PORT}`);
})
