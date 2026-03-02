import express from "express";
import protect, { authorizeRoles } from "../middleware/authMiddleware.js";
import {
  markAttendance,
  getAttendanceByDate,
  getAttendanceByStudent
} from "../controllers/attendanceController.js";

const router = express.Router();

// Only Teacher can mark attendance
router.post("/", protect, authorizeRoles("teacher"), markAttendance);

// Admin & Teacher can view attendance
router.get("/", protect, authorizeRoles("admin", "teacher"), getAttendanceByDate);

router.get("/student/:studentId",
  protect,
  authorizeRoles("admin", "teacher"),
  getAttendanceByStudent
);

export default router;