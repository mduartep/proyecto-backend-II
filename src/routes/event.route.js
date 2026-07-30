import { Router } from "express";
import { getAllEvent } from "../controllers/event.controller.js";

const router = Router();

router.get("/", getAllEvent);

export default router;