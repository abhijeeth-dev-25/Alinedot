import assert from "node:assert/strict";
import { once } from "node:events";
import test from "node:test";
import app from "../src/app.js";
import { Project } from "../src/models/project.model.js";
import { getProjectByIdService } from "../src/services/project.service.js";
import { ApiError } from "../src/utils/ApiError.js";

test("direct lookup rejects an invalid ID before querying MongoDB", async (t) => {
    const lookup = t.mock.method(Project, "findById", async () => null);
    await assert.rejects(getProjectByIdService("abc"), (error) =>
        error instanceof ApiError && error.statusCode === 400
    );
    assert.equal(lookup.mock.callCount(), 0);
});

test("direct lookup reports a missing project", async (t) => {
    t.mock.method(Project, "findById", async () => null);
    await assert.rejects(getProjectByIdService("000000000000000000000001"), (error) =>
        error instanceof ApiError && error.statusCode === 404
    );
});

for (const size of [0, 1, 10]) {
    test(`GET projects returns count ${size}`, async (t) => {
        const rows = Array.from({ length: size }, (_, i) => ({ idea: `Project idea ${i}` }));
        t.mock.method(Project.collection, "find", () => ({ toArray: async () => rows }));

        const server = app.listen(0, "127.0.0.1");
        t.after(() => new Promise(resolve => server.close(resolve)));
        await once(server, "listening");

        const response = await fetch(`http://127.0.0.1:${server.address().port}/api/v1/projects`);
        assert.equal(response.status, 200);
        const { data } = await response.json();
        assert.deepEqual(data.projects, rows);
        assert.equal(data.count, size);
    });
}
