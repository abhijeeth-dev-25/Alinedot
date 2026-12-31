import assert from "node:assert/strict";
import test from "node:test";
import mongoose from "mongoose";
import app from "../src/app.js";

test("the HTTP server waits for the database connection", async (t) => {
    process.env.PORT = "3000";
    process.env.MONGODB_URI = "mongodb://127.0.0.1/alinedot_test";
    const events = [];

    t.mock.method(mongoose, "connect", async () => {
        await Promise.resolve();
        events.push("connected");
    });
    t.mock.method(app, "listen", () => events.push("listening"));

    await import("../src/server.js");
    assert.deepEqual(events, ["connected", "listening"]);
});
