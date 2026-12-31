import { Project } from "../models/project.model.js";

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

export async function getProjectByIdService(id){
    return await Project.findById(id);
}