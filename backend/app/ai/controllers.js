const { askAI } = require('./providers/ai-provider');
const { getUserContext } = require('./services/user-context');

const chat = async (req, res) => {
    const { prompt } = req.body;

    if (typeof prompt !== 'string' || !prompt.trim()) {
        return res.status(400).send({
            message: 'Необходимо указать текст сообщения'
        });
    }

    if (prompt.length > 2000) {
        return res.status(400).send({
            message: 'Сообщение не должно превышать 2000 символов'
        });
    }

    try {
        const context = await getUserContext(req.user.id);
        const answer = await askAI(prompt.trim(), context);

        res.status(200).send({ answer });
    } catch (error) {
        console.error('AI assistant error:', error.message);

        res.status(502).send({
            message: 'Не удалось получить ответ от AI-ассистента'
        });
    }
};

module.exports = { chat };
