import { z } from "zod";

export const createProjectSchema = z.strictObject({
    idea: z.string().trim().min(10).max(4000)
})

