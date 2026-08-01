import { Router } from "express";
import { register, login, current } from "../controllers/session.controller.js";
import { ValidateUser, userExists, validToken } from "../middlewares/session.middleware.js";

const router = Router();

router.post("/register", ValidateUser, register);
router.post("/login", userExists, login);
router.get("/current" , validToken, current );

export default router;