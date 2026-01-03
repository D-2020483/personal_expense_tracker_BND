import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

const router = express.Router();

// Register user(Signup)
// route : POST /api/auth/register
router.post("/register", registerUser);

// login user
// route : POST /api/auth/login
router.post("/login", loginUser);

export default router;