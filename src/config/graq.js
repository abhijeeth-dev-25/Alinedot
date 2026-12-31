import { ChatGroq } from "@langchain/groq";
import { env } from "./env.js";

export const groqModel = "openai/gpt-oss-20b";

export function createGroqModel() {
    const apiKey = env.GROQ_API_KEY;

    return new ChatGroq({
        apiKey,
        model: groqModel,
        timeout: 300000,
        maxRetries: 0
    })
}