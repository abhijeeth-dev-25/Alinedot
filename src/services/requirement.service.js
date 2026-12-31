import { getProjectByIdService } from "./project.service.js";
import { RequirementRun } from "../models/requirementRun.model.js";
import { requirementSchema } from "../schemas/requirements.schema.js";
import { createGroqModel } from "../config/graq.js";
import { ApiError } from "../utils/ApiError.js";

export async function generateRequirements(projectId) {
    
}