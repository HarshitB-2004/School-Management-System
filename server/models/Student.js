import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollNumber: { type: String, required: true, unique: true },
    className: { type: String, required: true },
    section: { type: String },
    gender: { type: String },
    dateOfBirth: { type: Date },
    parentName: { type: String },
    contactNumber: { type: String },
    address: { type: String }
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;