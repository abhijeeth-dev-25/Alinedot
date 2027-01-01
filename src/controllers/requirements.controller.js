import { generateRequirements, listRequirementsRuns } from "../services/requirement.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export async function createRequirements(req, res) {
    const { id } = req.params;

    const run = await generateRequirements(id);

    return res.status(201).json(
        new ApiResponse(201, { run }, "Requirements generated successfully")
    );
}

export async function getRequirementsHistory(req, res){
    const { id } = req.params;

    const requirements = await listRequirementsRuns(id);

    return res.status(200).json(
        new ApiResponse(200, requirements, "Requirements history fetched successfully")
    );
}