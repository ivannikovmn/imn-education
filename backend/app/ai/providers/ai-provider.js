
const aiConfig = require('../config/ai-config');

async function askAI(prompt, context = {}) {
    switch (aiConfig.provider) {
        case 'ollama': {
            const { generateAnswer } = require('./ollama-provider');
            return generateAnswer(prompt, context);
        }

        case 'openai': {
            const { generateAnswer } = require('./openai-provider');
            return generateAnswer(prompt, context);
        }

        default:
            throw new Error(`Unsupported AI provider: ${aiConfig.provider}`);
    }
}

module.exports = { askAI };
