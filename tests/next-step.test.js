import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import app from "../src/app.js";
import { Project } from "../src/models/project.model.js";
import { RequirementRun } from "../src/models/requirementRun.model.js";

const projectId = "000000000000000000000001";
const runId = "000000000000000000000002";

let server;
let projectsUrl;

before(async () => {
    server = app.listen(0, "127.0.0.1");
    await once(server, "listening");
    projectsUrl = `http://127.0.0.1:${server.address().port}/api/v1/projects`;
});

after(() => new Promise((resolve) => server.close(resolve)));

function mockFindOne(doc) {
    const query = {
        sort: () => query,
        select: () => query,
        lean: () => query,
        exec: async () => doc,
    };
    return query;
}

test("GET next-step rejects an invalid project ID", async () => {
    const response = await fetch(`${projectsUrl}/abc/next-step`);
    assert.equal(response.status, 400);
    const body = await response.json();
    assert.equal(body.success, false);
    assert.equal(body.message, "Invalid project ID");
});

test("GET next-step reports a missing project", async (t) => {
    t.mock.method(Project, "findById", async () => null);
    const response = await fetch(`${projectsUrl}/${projectId}/next-step`);
    assert.equal(response.status, 404);
    const body = await response.json();
    assert.equal(body.success, false);
    assert.equal(body.message, "Project not found");
});

test("GET next-step returns generate_requirements when no run exists", async (t) => {
    t.mock.method(Project, "findById", async () => ({ _id: projectId }));
    t.mock.method(RequirementRun, "findOne", () => mockFindOne(null));

    const response = await fetch(`${projectsUrl}/${projectId}/next-step`);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.success, true);
    assert.deepEqual(body.data, {
        runId: null,
        openQuestions: [],
        nextStep: "generate_requirements",
    });
});

test("GET next-step returns answer_questions when open questions exist", async (t) => {
    const openQuestions = ["How long is a time slot?"];
    t.mock.method(Project, "findById", async () => ({ _id: projectId }));
    t.mock.method(RequirementRun, "findOne", () =>
        mockFindOne({ _id: runId, result: { openQuestions } })
    );

    const response = await fetch(`${projectsUrl}/${projectId}/next-step`);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.success, true);
    assert.deepEqual(body.data, {
        runId,
        openQuestions,
        nextStep: "answer_questions",
    });
});

test("GET next-step returns plan_architecture when no open questions remain", async (t) => {
    t.mock.method(Project, "findById", async () => ({ _id: projectId }));
    t.mock.method(RequirementRun, "findOne", () =>
        mockFindOne({ _id: runId, result: { openQuestions: [] } })
    );

    const response = await fetch(`${projectsUrl}/${projectId}/next-step`);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.success, true);
    assert.deepEqual(body.data, {
        runId,
        openQuestions: [],
        nextStep: "plan_architecture",
    });
});
