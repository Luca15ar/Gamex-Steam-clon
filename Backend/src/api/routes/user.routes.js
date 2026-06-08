import { Router } from "express";
import { registerUser } from "../controllers/user.controllers.js";

const router = Router();

// Ruta pública para registrarse
router.post("/register", registerUser);

export default router;