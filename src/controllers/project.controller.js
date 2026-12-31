import mongoose from "mongoose";
import { Project } from "../models/project.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export async function createProject(req, res) {
    
    const { idea } = res.locals;

    const project = await Project.create({
        idea
    });

    res.location(`${req.baseUrl}/${project._id}`);

    return res.status(201).json(new ApiResponse(201, { project }, 'Project created successfully'));
}

export async function getProject(req, res, next) {

    const { id } = req.params;

    if(!mongoose.isValidObjectId(id)){
        return next(new ApiError(400, "Invalid project ID"));
    }

    const project =  await Project.findById(id);

    if(!project){
        return next(new ApiError(404, "Project not found"));
    }

    return res.status(200).json(new ApiResponse(200, {project}, "Project fetched successfully"));
}