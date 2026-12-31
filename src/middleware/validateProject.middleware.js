import { createProjectSchema } from "../schemas/project.schema.js";
import { ApiError } from "../utils/ApiError.js";

export function validateCreateProject(req, res, next) {

    if(!req.is("application/json")){
        return next(new ApiError(415, "Send application/json"))
    }

    const result = createProjectSchema.safeParse(req.body);

    if(!result.success){
        return next(new ApiError(400, result.error.issues[0]?.message))
    }

    res.locals.idea = result.data.idea;  // validated & trimmed input for the controller

    next();
}