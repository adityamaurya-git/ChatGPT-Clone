// Import the Pinecone library
const { Pinecone, Errors } = require('@pinecone-database/pinecone');

// Initialize a Pinecone client with your API key
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const INDEX_NAME = 'chat-gpt';
const chatGptIndex = pc.Index(INDEX_NAME);

let creating = null;

// Creates the classic vector index this app needs. The Pinecone console creates
// "document" indexes, which reject the upsert call below.
const createIndex = () => {
    if (!creating) {
        console.log(`Pinecone index "${INDEX_NAME}" not found, creating it.`);
        creating = pc.createIndex({
            name: INDEX_NAME,
            dimension: 768, // must match outputDimensionality in ai.service.js
            metric: 'cosine',
            spec: { serverless: { cloud: 'aws', region: 'us-east-1' } },
            suppressConflicts: true,
            waitUntilReady: true,
        }).finally(() => { creating = null; });
    }
    return creating;
}

const isMissingIndex = (err) => err instanceof Errors.PineconeNotFoundError;

// Long-term memory is optional: chat must still work when it is slow or down.
const optional = async (label, fallback, work) => {
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('timed out after 5s')), 5000);
    });
    try {
        return await Promise.race([work(), timeout]);
    } catch (err) {
        console.error(`Chat memory unavailable (${label}):`, err.message);
        if (isMissingIndex(err)) {
            // Not awaited: creation takes several seconds and the reply should not wait.
            createIndex().catch((e) => console.error('Could not create Pinecone index:', e.message));
        }
        return fallback;
    } finally {
        clearTimeout(timer);
    }
}

const createMemory = ({ vectors, metadata , messageId }) => optional('save', undefined, () =>
    chatGptIndex.upsert([{
        id:String(messageId),
        values:vectors,
        metadata,
    }])
);

const queryMemory = ({queryVector, limit = 5, metadata}) => optional('search', [], async () => {
    const data = await chatGptIndex.query({
        vector: queryVector,
        topK: limit,
        filter: metadata ? metadata : undefined,
        includeMetadata:true
    })

    return data.matches
});

// Used by the daily keep-alive job; also creates the index when it is missing.
const pingMemory = async () => {
    try {
        await chatGptIndex.describeIndexStats();
    } catch (err) {
        if (!isMissingIndex(err)) throw err;
        await createIndex();
    }
}

module.exports = {
    pingMemory,
    createMemory,
    queryMemory
}
