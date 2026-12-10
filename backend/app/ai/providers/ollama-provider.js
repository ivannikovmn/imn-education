
const aiConfig = require('../config/ai-config');
const systemPrompt = require('../prompts/system-prompt');
const knowledgeBase = require('../knowledge/knowledge-base');

const OLLAMA_URL = aiConfig.ollama.url;
const OLLAMA_MODEL = aiConfig.ollama.model;

async function generateAnswer(prompt, context = {}) {
    const response = await fetch(`${OLLAMA_URL}/api/chat`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: OLLAMA_MODEL,
            messages: [
                {
                    role: 'system',
                    content: `${systemPrompt}

                    База знаний IMN Education:
                    ${knowledgeBase}

                    Контекст текущего пользователя:
                    ${JSON.stringify(context, null, 2)}

                    Использовать контекст только для ответа на вопросы о данных текущего пользователя. Если нужных данных нет, сообщите об этом. Не придумывайте отсутствующие сведения.`
                },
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
