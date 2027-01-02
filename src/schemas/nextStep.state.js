import { StateSchema } from "@langchain/langgraph";
import { z } from "zod";
 
export const NextStepState = new StateSchema({

    projectId: z.string(),

    runId: z.string().nullable().default(null),

    openQuestions: z.array(z.string()).default([]),

    nextStep: z.enum([
        "generate_requirements",
        "answer_questions",
        "plan_architecture"
    ]).optional()

});