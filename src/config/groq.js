import { ChatGroq } from "@langchain/groq";
import { ApiError } from "../utils/ApiError.js";

export const groqModel = "openai/gpt-oss-20b";

export function createGroqModel() {
    const apiKey = process.env.GROQ_API_KEY?.trim();
    if (!apiKey) {
        throw new ApiError(503, "Groq is not configured");
    }

    return new ChatGroq({
        apiKey,
        model: groqModel,
        timeout: 300000,
        maxRetries: 0
    });
}
