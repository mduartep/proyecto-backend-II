import { Router } from "express";
import { getAllTicket } from "../controllers/ticket.controller.js";

const router = Router();

router.get("/", getAllTicket);

export default router;