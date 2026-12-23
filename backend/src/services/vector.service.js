// Import the Pinecone library
const { Pinecone } = require('@pinecone-database/pinecone');

// Initialize a Pinecone client with your API key
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const chatGptIndex = pc.Index('chat-gpt');


const createMemory = async ({ vectors, metadata , messageId }) => {
    await chatGptIndex.upsert([{
        id:messageId,
        values:vectors,
        metadata,
    }]);
}

const queryMemory = async ({queryVector, limit = 5, metadata}) => {
    const data = await chatGptIndex.query({
        vector: queryVector,
        topK: limit,
        filter: metadata ? metadata : undefined,
        includeMetadata:true
    })

    return data.matches
}


const pingMemory = () => chatGptIndex.describeIndexStats();

module.exports = {
    pingMemory,
    createMemory,
    queryMemory
}