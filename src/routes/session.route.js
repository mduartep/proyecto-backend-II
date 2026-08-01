import { Router } from "express";
import { register, login, currentUser, logout } from "../controllers/session.controller.js";
import { validateUser, userExists, validToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", validateUser, register);
router.post("/login", userExists, login);
router.post('/logout', logout);
router.get("/current" , validToken, currentUser );

export default router;