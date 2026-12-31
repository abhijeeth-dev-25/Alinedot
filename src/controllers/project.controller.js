import { ApiResponse } from "../utils/ApiResponse.js";
import { listRecentProjects, createProjectService, getProjectByIdService } from "../services/project.service.js";

export async function createProject(req, res) {
    
    const { idea } = res.locals;

    const project = await createProjectService(idea);

    res.location(`${req.baseUrl}/${project._id}`);

    return res.status(201).json(new ApiResponse(201, { project }, 'Project created successfully'));
}

export async function getProject(req, res) {
    const project = await getProjectByIdService(req.params.id);

    return res.status(200).json(new ApiResponse(200, { project }, "Project fetched successfully"));
}

export async function getAllProjects(req, res) {
    const projects = await listRecentProjects();

    return res.status(200).json(new ApiResponse(
        200,
        { count: projects.length, projects },
        "Recent projects fetched successfully"
    ));
}
