
"use client";

import { useState, useSyncExternalStore } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { END_POINT } from "@/config/end-point";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export default function AIAssistant() {
    const mounted = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
    );

    const { isAuth, currentUser } = useSelector((state) => state.auth);

    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [prompt, setPrompt] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [isFullscreen, setIsFullscreen] = useState(false);

    const isEmployee = currentUser?.role?.name === "employee";

    const sendMessage = async (event) => {
        event.preventDefault();

        const text = prompt.trim();

        if (!text || loading) return;

        setMessages((prev) => [
            ...prev,
            { role: "user", content: text },
        ]);

        setPrompt("");
        setError("");
        setLoading(true);

        try {
            const response = await axios.post(
                `${END_POINT}/api/ai/chat`,
                { prompt: text }
            );

            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: response.data.answer },
            ]);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Не удалось получить ответ. Попробуйте ещё раз."
            );
        } finally {
            setLoading(false);
        }
    };

    if (!mounted || !isAuth || !isEmployee) return null;

    return (
        <div className="ai-assistant">
            {isOpen ? (
                <section
                    className={`ai-assistant-window${isFullscreen ? " ai-assistant-window--fullscreen" : ""}`}
                >
                    <header className="ai-assistant-header">
                        <div>
                            <strong>AI-помощник IMN Education</strong>
                            <span>Задайте вопрос о платформе</span>
                        </div>
                    </header>

                    <div className="ai-assistant-messages">
                        {messages.length === 0 && (
                            <div className="ai-assistant-welcome">
                                Привет! Я помогу разобраться с платформой
                                IMN Education. С чего хотите начать?
                            </div>
                        )}

                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`ai-assistant-message ai-assistant-message--${message.role}`}
                            >
                                {message.content}
                            </div>
                        ))}

                        {loading && (
                            <div className="ai-assistant-loading">
                                Mikhail Jr. печатает ... 
                            </div>
                        )}
                    </div>

                    {error && (
                        <div className="ai-assistant-error">{error}</div>
                    )}

                    <div className="ai-assistant-footer">
                        <form
                            className="ai-assistant-form"
                            onSubmit={sendMessage}
                        >
                            <input
                                value={prompt}
                                onChange={(event) => setPrompt(event.target.value)}
                                placeholder="Напишите вопрос..."
                                disabled={loading}
                                maxLength={2000}
                            />

                            <button
                                type="submit"
                                disabled={!prompt.trim() || loading}
                            >
                                Отправить
                            </button>
                        </form>

                        <div className="ai-assistant-controls">
                            <button
                                type="button"
                                className="ai-assistant-fullscreen"
                                onClick={() => setIsFullscreen((value) => !value)}
                                aria-label={isFullscreen ? "Свернуть чат" : "Развернуть чат"}
                            >
                                {isFullscreen ? "⤢" : "⛶"}
                            </button>

                            <button
                                type="button"
                                className="ai-assistant-toggle"
                                onClick={() => {
                                    setIsOpen(false);
                                    setIsFullscreen(false);
                                }}
                                aria-label="Закрыть помощника"
                            >
                                ×
                            </button>
                        </div>
                    </div>
                </section>
            ) : (
                <button
                    type="button"
                    className="ai-assistant-toggle"
                    onClick={() => setIsOpen(true)}
                    aria-label="Открыть помощника"
                >
                    AI
                </button>
            )}
        </div>
    );
}
