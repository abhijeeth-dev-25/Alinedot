import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import app from "../src/app.js";
import { Project } from "../src/models/project.model.js";

let server;
let projectsUrl;

before(async () => {
    server = app.listen(0, "127.0.0.1");
    await once(server, "listening");
    projectsUrl = `http://127.0.0.1:${server.address().port}/api/v1/projects`;
});

after(() => new Promise(resolve => server.close(resolve)));

async function assertApiError(response, status, message) {
    assert.equal(response.status, status);
    const body = await response.json();
    assert.equal(body.success, false);
    assert.equal(body.statusCode, status);
    if (message) assert.equal(body.message, message);
    else assert.ok(body.message);
}

for (const [description, input] of [
    ["missing idea", {}],
    ["short idea", { idea: "hi" }],
    ["non-string idea", { idea: 123 }],
    ["whitespace-only idea", { idea: "            " }],
    ["unexpected field", { idea: "Build a booking app", status: "completed" }]
]) {
    test(`POST projects rejects ${description}`, async () => {
        const response = await fetch(projectsUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(input)
        });
        await assertApiError(response, 400);
    });
}

test("POST projects rejects plain text", async () => {
    const response = await fetch(projectsUrl, { method: "POST", body: "Build a booking app" });
    await assertApiError(response, 415, "Send application/json");
});

test("GET project rejects an invalid ID", async () => {
    const response = await fetch(projectsUrl + "/abc");
    await assertApiError(response, 400, "Invalid project ID");
});

test("GET project reports a missing record", async (t) => {
    t.mock.method(Project, "findById", async () => null);
    const response = await fetch(projectsUrl + "/000000000000000000000001");
    await assertApiError(response, 404, "Project not found");
});

test("unexpected database errors keep their details private", async (t) => {
    t.mock.method(Project, "findById", async () => {
        throw new Error("private database details");
    });
    const response = await fetch(projectsUrl + "/000000000000000000000001");
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), { error: "Internal server error" });
});
