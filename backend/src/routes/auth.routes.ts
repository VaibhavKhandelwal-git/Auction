import { Router } from "express";
import { checkAuth, login, logout, refreshToken, signup } from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import refreshMiddleware from "../middlewares/refresh.middleware.js";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", authMiddleware, logout);
router.get('/checkauth',authMiddleware, checkAuth);
router.post('/refreshtoken', refreshMiddleware, refreshToken);

export default router;