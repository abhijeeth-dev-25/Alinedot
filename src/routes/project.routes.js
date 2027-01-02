import { Router } from "express";
import { validateCreateProject } from "../middleware/validateProject.middleware.js"
import { createProject, getProject, getAllProjects } from "../controllers/project.controller.js";
import { createRequirements, getRequirementsHistory, getNextStep } from "../controllers/requirements.controller.js"

const router = Router();



router.post('/',validateCreateProject, createProject);

router.get('/:id', getProject);

router.get('/', getAllProjects);

router.post('/:id/requirements', createRequirements);

router.get('/:id/requirements', getRequirementsHistory);

router.get('/:id/next-step', getNextStep);


export default router;