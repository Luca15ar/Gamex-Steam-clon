import { Router } from "express";
import { loginUser, registerUser } from "../controllers/user.controllers.js";

const router = Router();

// Ruta pública para registrarse
router.post("/register", registerUser);

// Ruta pública para iniciar sesión
router.post("/login", loginUser);

export default router;