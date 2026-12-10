const aiConfig = {
    provider: process.env.AI_PROVIDER || 'ollama',

    ollama: {
        url: process.env.OLLAMA_URL || 'http://localhost:11434',
        model: process.env.OLLAMA_MODEL || 'mikhail-jr'
    },

    openai: {
        apiKey: process.env.OPENAI_API_KEY,
        model: process.env.OPENAI_MODEL || 'gpt-4.1-mini'
    }
};

module.exports = aiConfig;