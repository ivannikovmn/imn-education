const aiConfig = require('../config/ai-config');

async function askAI(prompt) {
    switch (aiConfig.provider) {
        case 'ollama': {
            const { generateAnswer } = require('./ollama-provider');
            return generateAnswer(prompt);
        }

        case 'openai': {
            const { generateAnswer } = require('./openai-provider');
            return generateAnswer(prompt);
        }

        default:
            throw new Error(`Unsupported AI provider: ${aiConfig.provider}`);
    }
}

module.exports = { askAI };
