import { Router } from "express";
import { validateProject } from "../middleware/validateProject.middleware.js"
import { createProject, getProject } from "../controllers/project.controller.js"

const router = Router();



router.post('/',validateProject, createProject);

router.get('/:id', getAllProjects);

export default router;