import express from "express";
import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getDashboardStats
} from "../controllers/studentController.js";
import protect from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/authMiddleware.js";


const router = express.Router();

router.post("/", protect, createStudent);
router.get("/", protect, getStudents);
router.get("/dashboard/stats", protect, getDashboardStats);
router.get("/:id", protect, getStudentById);
router.put("/:id", protect, updateStudent);
router.delete("/:id", protect, deleteStudent);
router.post("/", protect, authorizeRoles("admin"), createStudent);
router.delete("/:id", protect, authorizeRoles("admin"), deleteStudent);

export default router;