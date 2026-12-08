(function (root, factory) {
    if (typeof module === "object" && module.exports) {
        module.exports = factory();
    } else {
        root.ModelProvider = factory();
    }
})(typeof self !== "undefined" ? self : globalThis, function () {
    "use strict";

    const BEDROCK_REGION = "us-east-1";
    const BEDROCK_RUNTIME_ENDPOINT = `https://bedrock-runtime.${BEDROCK_REGION}.amazonaws.com`;
    const DEFAULT_MAX_TOKENS = 4096;

    const MODELS = Object.freeze([
        Object.freeze({
            id: "us.anthropic.claude-sonnet-4-6",
            name: "Claude Sonnet 4.6",
            tag: "Best accuracy",
            badge: "Recommended",
            description: "Strong reasoning for complex quiz questions."
        }),
        Object.freeze({
            id: "us.anthropic.claude-haiku-5-5",
            name: "Claude Haiku 5.5",
            tag: "Fast",
            badge: "Lower cost",
            description: "Fast responses with lower token costs."
        }),
        Object.freeze({
            id: "us.amazon.nova-lite-v1:0",
            name: "Amazon Nova Lite",
            tag: "Value",
            badge: "AWS model",
            description: "Lower-cost Amazon model with no Anthropic access form."
        })
    ]);

    const DEFAULT_MODEL_ID = MODELS[0].id;

    function normalizeModelId(modelId) {
        const resolvedId = typeof modelId === "string" ? modelId.trim() : "";
        if (!resolvedId || /^gemini-/i.test(resolvedId)) {
            return DEFAULT_MODEL_ID;
        }
        return resolvedId;
    }

    function getModelById(modelId) {
        const resolvedId = normalizeModelId(modelId);
        return MODELS.find((model) => model.id === resolvedId) || {
            id: resolvedId,
            name: resolvedId,
            tag: "Custom",
            badge: "Custom model",
            description: "Custom Amazon Bedrock model or inference profile."
        };
    }

    function buildQuizPrompt(questions) {
        const questionData = typeof questions === "string"
            ? questions
            : JSON.stringify(questions, null, 2);

        return [
            "Analyze the following Coursera quiz questions and return the best answer for each question.",
            "",
            "Format and rules:",
            "1. For multiple-choice questions (type: \"mcq\"):",
            "   - Return \"correctOptions\" as an array containing the exact answer text from the input.",
            "   - Return \"correctOptionsIndex\" as an array of zero-based indices into the input options array.",
            "   - Include every correct index for questions that allow multiple answers.",
            "2. For open-ended or fill-in questions (type: \"textArea\"):",
            "   - Return \"content\" as a concise answer.",
            "3. Return one object per input question, in the same order as the input.",
            "4. Return only a valid JSON array. Do not use Markdown fences or add explanations.",
            "",
            "Question data:",
            questionData
        ].join("\n");
    }

    function parseSolutions(text) {
        if (typeof text !== "string" || !text.trim()) {
            throw new Error("Amazon Bedrock returned an empty text response.");
        }

        let cleaned = text.trim();
        cleaned = cleaned
            .replace(/^```(?:json)?\s*/i, "")
            .replace(/\s*```$/i, "")
            .trim();

        const arrayStart = cleaned.indexOf("[");
        const arrayEnd = cleaned.lastIndexOf("]");
        if (arrayStart !== -1 && arrayEnd > arrayStart) {
            cleaned = cleaned.slice(arrayStart, arrayEnd + 1);
        }

        let parsed;
        try {
            parsed = JSON.parse(cleaned);
        } catch (error) {
            throw new Error(`Amazon Bedrock returned invalid JSON: ${error.message}`);
        }

        if (!Array.isArray(parsed)) {
            throw new Error("Amazon Bedrock did not return a JSON array of quiz solutions.");
        }

        return parsed;
    }

    function getResponseText(payload) {
        const content = payload?.output?.message?.content;
        if (!Array.isArray(content)) {
            return "";
        }

        return content
            .filter((block) => typeof block?.text === "string")
            .map((block) => block.text)
            .join("")
            .trim();
    }

    function getServiceErrorMessage(payload, fallback) {
        return payload?.message
            || payload?.error?.message
            || payload?.Message
            || payload?.__rawText
            || fallback;
    }

    async function readResponsePayload(response) {
        const rawText = await response.text();
        if (!rawText) {
            return {};
        }

        try {
            return JSON.parse(rawText);
        } catch (_error) {
            return { __rawText: rawText };
        }
    }

    function createHttpError(response, payload, modelId) {
        const fallback = `HTTP ${response.status} ${response.statusText}`.trim();
        const detail = getServiceErrorMessage(payload, fallback);

        if (response.status === 401 || response.status === 403) {
            return new Error(
                `Amazon Bedrock authentication or access failed: ${detail}. `
                + "Check the API key, its Region, and model permissions."
            );
        }

        if (response.status === 404) {
            return new Error(
                `Amazon Bedrock model '${modelId}' was not found in ${BEDROCK_REGION}: ${detail}`
            );
        }

        if (response.status === 429) {
            return new Error(`Amazon Bedrock rate limit exceeded: ${detail}. Try again shortly.`);
        }

        if (response.status === 400) {
            return new Error(`Amazon Bedrock rejected the request: ${detail}`);
        }

        return new Error(`Amazon Bedrock API error: ${detail}`);
    }

    async function invokeBedrock({
        apiKey,
        modelId = DEFAULT_MODEL_ID,
        prompt,
        maxTokens = DEFAULT_MAX_TOKENS
    }) {
        const normalizedKey = typeof apiKey === "string" ? apiKey.trim() : "";
        const normalizedModelId = normalizeModelId(modelId);

        if (!normalizedKey) {
            throw new Error(
                "Amazon Bedrock API key is missing. Configure it in the extension popup."
            );
        }
        if (typeof prompt !== "string" || !prompt.trim()) {
            throw new Error("A non-empty prompt is required for Amazon Bedrock.");
        }
        if (!Number.isInteger(maxTokens) || maxTokens < 1) {
            throw new Error("maxTokens must be a positive integer.");
        }

        const endpoint = `${BEDROCK_RUNTIME_ENDPOINT}/model/${encodeURIComponent(normalizedModelId)}/converse`;
        const requestBody = {
            messages: [
                {
                    role: "user",
                    content: [{ text: prompt }]
                }
            ],
            inferenceConfig: {
                maxTokens,
                temperature: 0
            }
        };

        const controller = typeof AbortController === "function" ? new AbortController() : null;
        const timeoutId = controller
            ? setTimeout(() => controller.abort(), 120000)
            : null;

        let response;
        try {
            response = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${normalizedKey}`
                },
                body: JSON.stringify(requestBody),
                ...(controller ? { signal: controller.signal } : {})
            });
        } catch (error) {
            if (error?.name === "AbortError") {
                throw new Error("Amazon Bedrock request timed out after 120 seconds.");
            }
            throw new Error(`Network error connecting to Amazon Bedrock: ${error.message}`);
        } finally {
            if (timeoutId !== null) {
                clearTimeout(timeoutId);
            }
        }

        const payload = await readResponsePayload(response);
        if (!response.ok) {
            throw createHttpError(response, payload, normalizedModelId);
        }

        if (payload.stopReason === "max_tokens") {
            throw new Error(
                `Amazon Bedrock reached the ${maxTokens}-token output limit before completing the answer.`
            );
        }

        const text = getResponseText(payload);
        if (!text) {
            throw new Error("Amazon Bedrock returned no text content.");
        }

        return {
            text,
            raw: payload,
            modelId: normalizedModelId
        };
    }

    async function solveQuizQuestions(questions, options = {}) {
        if (questions === null || questions === undefined || questions === "") {
            throw new Error("Quiz question data is required.");
        }

        const modelId = options.modelId || DEFAULT_MODEL_ID;
        const prompt = buildQuizPrompt(questions);
        const response = await invokeBedrock({
            apiKey: options.apiKey,
            modelId,
            prompt,
            maxTokens: DEFAULT_MAX_TOKENS
        });

        return parseSolutions(response.text);
    }

    async function testApiKey(apiKey, modelId = DEFAULT_MODEL_ID) {
        const response = await invokeBedrock({
            apiKey,
            modelId,
            prompt: "Respond with only the word READY.",
            maxTokens: 16
        });
        const model = getModelById(response.modelId);

        return {
            success: true,
            modelId: response.modelId,
            modelName: model.name,
            output: response.text.trim()
        };
    }

    return {
        MODELS,
        DEFAULT_MODEL_ID,
        BEDROCK_REGION,
        BEDROCK_RUNTIME_ENDPOINT,
        getModelById,
        buildQuizPrompt,
        parseSolutions,
        invokeBedrock,
        solveQuizQuestions,
        testApiKey
    };
});
