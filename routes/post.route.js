import { Router } from "express";
import { handleGetPostAdd } from "../controllers/post.controller.js";

// NOTE: when adding image uploads, never use file.originalname in the stored
// path; generate the name yourself and set multer `limits` + a `fileFilter`.

const router = Router();

router.get("/new", handleGetPostAdd);

export default router;
