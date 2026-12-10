const aiConfig = require('../config/ai-config');

const OLLAMA_URL = aiConfig.ollama.url;
const OLLAMA_MODEL = aiConfig.ollama.model;

async function generateAnswer(prompt) {
    const response = await fetch(`${OLLAMA_URL}/api/chat`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: OLLAMA_MODEL,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            stream: false
        })
    });

    if (!response.ok) {
        throw new Error(`Ollama API error: ${response.status}`);
    }

    const data = await response.json();

    return data.message.content;
}

module.exports = { generateAnswer };