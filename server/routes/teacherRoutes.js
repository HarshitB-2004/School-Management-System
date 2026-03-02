import express from "express";
import protect, { authorizeRoles } from "../middleware/authMiddleware.js";
import {
  createTeacher,
  getTeachers,
  deleteTeacher
} from "../controllers/teacherController.js";

const router = express.Router();

// Only Admin can create/delete teachers
router.post("/", protect, authorizeRoles("admin"), createTeacher);
router.get("/", protect, authorizeRoles("admin"), getTeachers);
router.delete("/:id", protect, authorizeRoles("admin"), deleteTeacher);

export default router;