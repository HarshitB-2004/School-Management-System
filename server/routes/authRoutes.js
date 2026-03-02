import express from "express";
// import { loginAdmin } from "../controllers/authController.js";
import { loginUser } from "../controllers/authController.js";
const router = express.Router();

// router.post("/login", loginAdmin);
router.post("/login", loginUser);

export default router;