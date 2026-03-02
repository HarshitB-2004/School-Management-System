import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";


function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
const [classFilter, setClassFilter] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
  try {
    const { data } = await API.get(
      `/students?search=${search}&className=${classFilter}`
    );
    setStudents(data);
    setLoading(false);
  } catch (error) {
    console.error(error);
    setLoading(false);
  }
};

  const handleDelete = async (id) => {
  try {
    await API.delete(`/students/${id}`);
    fetchStudents(); // refresh list
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div>
     <div className="flex justify-between mb-4">
  <h2 className="text-2xl font-bold text-gray-800">
    Students Management
  </h2>

  <Link
    to="/add-student"
    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
  >
    + Add Student
  </Link>
</div>
<div className="flex gap-4 mb-4">

  <input
    type="text"
    placeholder="Search by name or roll..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="border p-2 rounded w-64"
  />

  <select
    value={classFilter}
    onChange={(e) => setClassFilter(e.target.value)}
    className="border p-2 rounded"
  >
    <option value="">All Classes</option>
    <option value="8">Class 8</option>
    <option value="9">Class 9</option>
    <option value="10">Class 10</option>
  </select>

  <button
    onClick={fetchStudents}
    className="bg-gray-800 text-white px-4 rounded"
  >
    Apply
  </button>

</div>

      <div className="bg-white rounded-xl shadow-sm p-6 overflow-x-auto">
        {loading ? (
          <p className="text-gray-500">Loading students...</p>
        ) : (
          
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="py-3">Name</th>
                <th className="py-3">Roll No</th>
                <th className="py-3">Class</th>
                <th className="py-3">Section</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student._id} className="border-b hover:bg-gray-50">
                  <td className="py-3">{student.name}</td>
                  <td className="py-3">{student.rollNumber}</td>
                  <td className="py-3">{student.className}</td>
                  <td className="py-3">{student.section}</td>
                  <td className="py-3 space-x-2">
                    <Link
  to={`/edit-student/${student._id}`}
  className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
>
  Edit
</Link>
                    <button
  onClick={() => handleDelete(student._id)}
  className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
>
  Delete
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

export default Students;