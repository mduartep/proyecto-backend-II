import { Router } from "express";
import { register } from "../controllers/session.controller.js";
import { ValidateUser } from "../middlewares/session.middleware.js";

const router = Router();

router.post("/register", ValidateUser, register);

export default router;