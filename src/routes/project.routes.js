import { Router } from "express";
import { validateCreateProject } from "../middleware/validateProject.middleware.js"
import { createProject, getProject, getAllProjects } from "../controllers/project.controller.js"

const router = Router();



router.post('/',validateCreateProject, createProject);

router.get('/:id', getProject);

router.get('/', getAllProjects);

export default router;