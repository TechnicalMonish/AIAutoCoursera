const test = require("node:test");
const assert = require("node:assert/strict");

const ModelProvider = require("../model-provider.js");

const originalFetch = global.fetch;

test.afterEach(() => {
    global.fetch = originalFetch;
});

function mockResponse(payload, { status = 200, statusText = "OK" } = {}) {
    return {
        ok: status >= 200 && status < 300,
        status,
        statusText,
        async text() {
            return typeof payload === "string" ? payload : JSON.stringify(payload);
        }
    };
}

test("solveQuizQuestions sends a valid Nova Premier Converse request", async () => {
    let capturedUrl;
    let capturedOptions;

    global.fetch = async (url, options) => {
        capturedUrl = url;
        capturedOptions = options;
        return mockResponse({
            output: {
                message: {
                    role: "assistant",
                    content: [
                        { text: "```json\n" },
                        { text: "[{\"correctOptions\":[\"4\"],\"correctOptionsIndex\":[1]}]" },
                        { text: "\n```" }
                    ]
                }
            },
            stopReason: "end_turn"
        });
    };

    const solutions = await ModelProvider.solveQuizQuestions(
        [
            {
                type: "mcq",
                question: "What is 2 + 2?",
                options: ["3", "4"]
            }
        ],
        {
            apiKey: "test-bedrock-key",
            modelId: "us.amazon.nova-premier-v1:0"
        }
    );

    assert.deepEqual(solutions, [
        {
            correctOptions: ["4"],
            correctOptionsIndex: [1]
        }
    ]);
    assert.equal(
        capturedUrl,
        "https://bedrock-runtime.us-east-1.amazonaws.com/model/us.amazon.nova-premier-v1%3A0/converse"
    );
    assert.equal(capturedOptions.method, "POST");
    assert.equal(capturedOptions.headers.Authorization, "Bearer test-bedrock-key");
    assert.equal(capturedOptions.headers["Content-Type"], "application/json");

    const body = JSON.parse(capturedOptions.body);
    assert.equal(body.inferenceConfig.maxTokens, 4096);
    assert.equal(body.inferenceConfig.temperature, 0);
    assert.equal(body.messages[0].role, "user");
    assert.match(body.messages[0].content[0].text, /What is 2 \+ 2\?/);
});

test("testApiKey supports Nova 2 Lite and limits output tokens", async () => {
    let capturedUrl;
    let capturedBody;

    global.fetch = async (url, options) => {
        capturedUrl = url;
        capturedBody = JSON.parse(options.body);
        return mockResponse({
            output: {
                message: {
                    role: "assistant",
                    content: [{ text: "READY" }]
                }
            },
            stopReason: "end_turn"
        });
    };

    const result = await ModelProvider.testApiKey(
        "test-bedrock-key",
        "us.amazon.nova-2-lite-v1:0"
    );

    assert.equal(
        capturedUrl,
        "https://bedrock-runtime.us-east-1.amazonaws.com/model/us.amazon.nova-2-lite-v1%3A0/converse"
    );
    assert.equal(capturedBody.inferenceConfig.maxTokens, 16);
    assert.deepEqual(result, {
        success: true,
        modelId: "us.amazon.nova-2-lite-v1:0",
        modelName: "Amazon Nova 2 Lite",
        output: "READY"
    });
});

test("unsupported third-party and legacy models migrate to Nova Premier", async () => {
    const capturedUrls = [];

    global.fetch = async (url) => {
        capturedUrls.push(url);
        return mockResponse({
            output: {
                message: {
                    role: "assistant",
                    content: [{ text: "READY" }]
                }
            },
            stopReason: "end_turn"
        });
    };

    for (const unsupportedId of [
        "gemini-3.8-flash",
        "us.anthropic.claude-sonnet-4-6",
        "meta.llama3-70b-instruct-v1:0"
    ]) {
        const result = await ModelProvider.testApiKey(
            "test-bedrock-key",
            unsupportedId
        );

        assert.equal(result.modelId, "us.amazon.nova-premier-v1:0");
        assert.equal(result.modelName, "Amazon Nova Premier");
    }

    assert.deepEqual(capturedUrls, Array(3).fill(
        "https://bedrock-runtime.us-east-1.amazonaws.com/model/us.amazon.nova-premier-v1%3A0/converse"
    ));
});

test("invokeBedrock reports authentication and permission failures", async () => {
    global.fetch = async () => mockResponse(
        { message: "The provided API key is not authorized" },
        { status: 403, statusText: "Forbidden" }
    );

    await assert.rejects(
        () => ModelProvider.testApiKey("invalid-key"),
        /authentication or access failed.*API key.*Region.*model permissions/i
    );
});

test("solveQuizQuestions rejects truncated model output", async () => {
    global.fetch = async () => mockResponse({
        output: {
            message: {
                role: "assistant",
                content: [{ text: "[{\"correctOptionsIndex\":[0]}" }]
            }
        },
        stopReason: "max_tokens"
    });

    await assert.rejects(
        () => ModelProvider.solveQuizQuestions(
            [{ type: "mcq", options: ["A", "B"] }],
            { apiKey: "test-bedrock-key" }
        ),
        /4096-token output limit/
    );
});
