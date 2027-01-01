import assert from "node:assert/strict";
import test from "node:test";
import { Project } from "../src/models/project.model.js";
import { RequirementRun } from "../src/models/requirementRun.model.js";
import { generateRequirements } from "../src/services/requirement.service.js";

const id = "000000000000000000000001";
const draft = {
    summary: "Table reservations",
    features: ["Reserve a table"],
    acceptanceTests: ["Only one booking wins the last table"],
    openQuestions: []
};

function setup(t, apiKey) {
    const original = process.env.GROQ_API_KEY;
    process.env.GROQ_API_KEY = apiKey;
    t.after(() => {
        if (original === undefined) delete process.env.GROQ_API_KEY;
        else process.env.GROQ_API_KEY = original;
    });
    t.mock.method(Project, "findById", async () => ({ _id: id, idea: draft.summary }));
    return t.mock.method(RequirementRun, "create", async data => data);
}

test("a blank key stops generation without calling Groq", async (t) => {
    const save = setup(t, "   ");
    const request = t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 503 }));
    await assert.rejects(generateRequirements(id), { statusCode: 503 });
    assert.equal(request.mock.callCount(), 0);
    assert.equal(save.mock.callCount(), 0);
});

// Mock the transport so LangChain still parses the response with our Zod schema.
function mockGroqResponse(t, output) {
    t.mock.method(globalThis, "fetch", async () => {
        if (!output) return Response.json({ error: { message: "Unavailable" } }, { status: 503 });
        return Response.json({
            choices: [{
                index: 0,
                message: { role: "assistant", content: JSON.stringify(output) },
                finish_reason: "stop"
            }]
        });
    });
}

test("a valid draft can have no open questions", async (t) => {
    const save = setup(t, "offline-test");
    mockGroqResponse(t, draft);
    const run = await generateRequirements(id);
    assert.deepEqual(run.result, draft);
    assert.equal(save.mock.callCount(), 1);
});

for (const [name, output] of [
    ["provider failure", null],
    ["missing fields", { summary: "Incomplete" }],
    ["unexpected fields", { ...draft, projectId: "other" }],
    ["empty feature list", { ...draft, features: [] }],
    ["blank acceptance test", { ...draft, acceptanceTests: ["   "] }]
]) {
    test(`rejects ${name} without storing a draft`, async (t) => {
        const save = setup(t, "offline-test");
        mockGroqResponse(t, output);
        await assert.rejects(generateRequirements(id), { statusCode: 502 });
        assert.equal(save.mock.callCount(), 0);
    });
}
