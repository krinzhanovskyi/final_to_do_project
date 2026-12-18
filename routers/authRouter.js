import express from "express";
import { login, verify, logout } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.get("/verify", verify);
router.delete("/logout", logout);

export default router;
