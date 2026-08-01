import { Router } from "express";
import passport from "passport";
import { registerResponse, loginResponse, getCurrentUser, logout } from "../controllers/session.controller.js";

const router = Router();

router.post(
  '/register',
  passport.authenticate('register', {
    session: false
  }),
  registerResponse
);

router.post(
  '/login',
  passport.authenticate('login', {
    session: false
  }),
  loginResponse
)

router.post('/logout', logout);

router.get(
  '/current',
  passport.authenticate('current', {
    session: false
  }),
  getCurrentUser
)

export default router;