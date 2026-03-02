import { useEffect, useState } from "react";
import API from "../services/api";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [attendanceData, setAttendanceData] = useState({});

  useEffect(() => {
    if (classFilter) {
      fetchStudents();
    }
  }, [classFilter]);

  const fetchStudents = async () => {
    try {
      const { data } = await API.get(
        `/students?className=${classFilter}`
      );
      setStudents(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleStatusChange = (studentId, status) => {
    setAttendanceData({
      ...attendanceData,
      [studentId]: status
    });
  };

  const handleSubmit = async () => {
    if (!date) {
      alert("Please select date");
      return;
    }

    try {
      for (let studentId in attendanceData) {
        await API.post("/attendance", {
          studentId,
          date,
          status: attendanceData[studentId]
        });
      }

      alert("Attendance submitted successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Error submitting attendance");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Mark Attendance
      </h2>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Class</option>
          <option value="8">Class 8</option>
          <option value="9">Class 9</option>
          <option value="10">Class 10</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded"
        />

        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-4 rounded hover:bg-green-700"
        >
          Submit Attendance
        </button>
      </div>

      {/* Student List */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        {students.length === 0 ? (
          <p className="text-gray-500">Select class to load students</p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="py-3 text-left">Name</th>
                <th className="py-3 text-left">Roll No</th>
                <th className="py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id} className="border-b">
                  <td className="py-3">{student.name}</td>
                  <td className="py-3">{student.rollNumber}</td>
                  <td className="py-3 space-x-3">
                    <button
                      onClick={() =>
                        handleStatusChange(student._id, "Present")
                      }
                      className={`px-3 py-1 rounded ${
                        attendanceData[student._id] === "Present"
                          ? "bg-green-600 text-white"
                          : "bg-gray-200"
                      }`}
                    >
                      Present
                    </button>

                    <button
                      onClick={() =>
                        handleStatusChange(student._id, "Absent")
                      }
                      className={`px-3 py-1 rounded ${
                        attendanceData[student._id] === "Absent"
                          ? "bg-red-600 text-white"
                          : "bg-gray-200"
                      }`}
                    >
                      Absent
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Attendance;