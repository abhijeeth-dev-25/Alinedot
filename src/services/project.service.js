import mongoose from "mongoose";
import { Project } from "../models/project.model.js";
import { ApiError } from "../utils/ApiError.js";
import { RequirementRun } from "../models/requirementRun.model.js";

export function listRecentProjects() {
    return Project.find({})
                  .sort({ createdAt: -1, _id: -1 })
                  .limit(10)
                  .select("_id idea createdAt updatedAt")
                  .lean()
                  .exec();
}

export async function createProjectService(idea) {
    return await Project.create({ idea });
}

export async function getProjectByIdService(id) {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid project ID");
    }

    const project = await Project.findById(id);
    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    return project;
}
