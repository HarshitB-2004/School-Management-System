import Attendance from "../models/Attendance.js";
import Student from "../models/Student.js";

// Mark Attendance (Teacher Only)
export const markAttendance = async (req, res) => {
  try {
    const { studentId, date, status } = req.body;

    // Normalize date (remove time)
    const attendanceDate = new Date(date);
    attendanceDate.setHours(0, 0, 0, 0);

    // Check if attendance already exists
    const existingRecord = await Attendance.findOne({
      studentId,
      date: attendanceDate
    });

    if (existingRecord) {
      return res.status(400).json({
        message: "Attendance already marked for this student on this date"
      });
    }

    const attendance = await Attendance.create({
      studentId,
      teacherId: req.user.id,
      date: attendanceDate,
      status
    });

    res.status(201).json(attendance);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get Attendance by Date
export const getAttendanceByDate = async (req, res) => {
  try {
    const { date } = req.query;

    const records = await Attendance.find({ date })
      .populate("studentId", "name rollNumber")
      .populate("teacherId", "name");

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Attendance by Student
export const getAttendanceByStudent = async (req, res) => {
  try {
    const records = await Attendance.find({
      studentId: req.params.studentId
    }).populate("teacherId", "name");

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};