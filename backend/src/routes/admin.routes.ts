import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

import {
    adminCreditWallet,
    adminDebitWallet
} from "../controllers/payment.controller.js";

const router = Router();

// Admin wallet routes
router.post("/wallet/credit", authMiddleware, adminMiddleware, adminCreditWallet);
router.post("/wallet/debit", authMiddleware, adminMiddleware, adminDebitWallet);

export default router;