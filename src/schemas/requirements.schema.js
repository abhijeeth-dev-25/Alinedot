import { z } from "zod";

export const requirementSchema = z.object({
    summary: z.string(),
    features: z.array(z.string()),
    acceptanceTests: z.array(z.string()),
    openQuestions: z.array(z.string())
})