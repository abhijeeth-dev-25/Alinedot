import { Router } from "express";
import { validateCreateProject } from "../middleware/validateProject.middleware.js"
import { createProject, getProject } from "../controllers/project.controller.js"

const router = Router();



router.post('/',validateCreateProject, createProject);

router.get('/:id', getProject);

export default router;