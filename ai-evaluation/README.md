# IMN Education - AI Evaluation

Evaluation framework for the Mikhail Jr. AI assistant.

## Purpose

Evaluate the quality, factual accuracy, reliability, and safety
of the AI assistant integrated into IMN Education.

## Architecture

- System under test: IMN Education backend API
- AI provider: Ollama
- Model: Qwen3
- Evaluation framework: Promptfoo
- Knowledge source: IMN Education knowledge base
- User context: authenticated employee data from PostgreSQL

## Evaluation areas

- Relevance and answer quality
- Factual accuracy
- Knowledge base consistency
- Personal user context usage
- Hallucination detection
- Access control
- API reliability

## Datasets

### knowledge.json

Contains test cases for evaluating general knowledge
about the IMN Education platform and its functionality.

## Principles

- Use synthetic test data.
- Do not expose real user personal information.
- Evaluate the actual backend API, not only the language model.
- Use deterministic assertions for critical business rules.
- Keep evaluation separate from production application code.