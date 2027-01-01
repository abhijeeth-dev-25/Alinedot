import { z } from "zod";

const nonBlankText = z.string().refine(value => value.trim().length > 0);

export const requirementSchema = z.strictObject({
    summary: nonBlankText,
    features: z.array(nonBlankText),
    acceptanceTests: z.array(nonBlankText),
    openQuestions: z.array(nonBlankText)
});
