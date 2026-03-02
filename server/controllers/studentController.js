import Student from "../models/Student.js";

// Create Student
export const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get All Students
export const getStudents = async (req, res) => {
  try {
    const { search, className } = req.query;

    let query = {};

    // Search by name or roll number
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { rollNumber: { $regex: search, $options: "i" } }
      ];
    }

    // Filter by class
    if (className) {
      query.className = className;
    }

    const students = await Student.find(query).sort({ createdAt: -1 });

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Student
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    res.json(student);
  } catch (error) {
    res.status(404).json({ message: "Student not found" });
  }
};

// Update Student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete Student
export const deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();

    const studentsPerClass = await Student.aggregate([
      {
        $group: {
          _id: "$className",
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      totalStudents,
      studentsPerClass
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};