import { z } from "zod";

const envSchema = z.object({

    PORT : z.coerce.number().int().min(1).max(65535),
    MONGODB_URI : z.string().trim().min(1),
    GROQ_API_KEY: z.string().trim().min(1)

})

export const env = envSchema.parse(process.env)

