import test from "node:test";
import assert from "node:assert/strict";
import { ChatGroq } from "@langchain/groq";
import { Project } from "../src/models/project.model.js";
import { RequirementRun } from "../src/models/requirementRun.model.js";
import { generateRequirements } from "../src/services/requirement.service.js";

test("a bad ID stops before generation", async () => {
    await assert.rejects(generateRequirements("abc"), { statusCode: 400 });
});

test("the service sends the saved idea and links the result to its project", async (t) => {
    const original = process.env.GROQ_API_KEY;
    process.env.GROQ_API_KEY = "offline-test";
    t.after(() => {
        if (original === undefined) delete process.env.GROQ_API_KEY;
        else process.env.GROQ_API_KEY = original;
    });

    const id = "000000000000000000000001";
    const idea = "Build a restaurant table booking app";
    const draft = {
        summary: "Book a table at a restaurant.",
        features: ["Choose a time slot"],
        acceptanceTests: ["Only one reservation succeeds for the last table."],
        openQuestions: ["How long is a time slot?"]
    };

    t.mock.method(Project, "findById", async () => ({ _id: id, idea }));
    t.mock.method(RequirementRun, "create", async (data) => data);

    let messages;
    t.mock.method(ChatGroq.prototype, "withStructuredOutput", () => ({
        async invoke(input) {
            messages = input;
            return draft;
        }
    }));

    const run = await generateRequirements(id);
    assert.equal(messages[1].content, idea);
    assert.equal(run.projectId, id);
    assert.deepEqual(run.result, draft);
});
