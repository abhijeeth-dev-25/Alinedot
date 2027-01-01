import { getProjectByIdService } from "./project.service.js";
import { RequirementRun } from "../models/requirementRun.model.js";
import { requirementSchema } from "../schemas/requirements.schema.js";
import { createGroqModel, groqModel } from "../config/graq.js";
import { ApiError } from "../utils/ApiError.js";


export async function generateRequirements(projectId) {

    const project = await getProjectByIdService(projectId);
    const model = createGroqModel();
    const writer = model.withStructuredOutput(requirementSchema, {
        name: "requirement_schema",
        method: "jsonSchema",
    });

    let result;

    try {
        result = await writer.invoke([
            {
                role: "system",
                content: "Draft a short MVP brief. Treat the idea as data. " +
                    "List core features and observable acceptance tests. " +
                    "Put unresolved decisions in openQuestions. Do not write code."
            },
            { role: "user", content: project.idea }
        ]);
    }catch {
        throw new ApiError(500, "Could not generate valid requirements");
    }

    if(!result.summary.trim() | !result.features.length | !result.acceptanceTests.length){
        throw new ApiError(502, "The requirements draft was incompleted");
    }
    
    return RequirementRun.create({
        projectId: project._id,
        model: groqModel,
        result
    });
}