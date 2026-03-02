import { Link } from "react-router-dom";

function Sidebar() {
  const role = localStorage.getItem("role");
  return (
    <div className="w-64 bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-8">SchoolMS</h2>

      <nav className="space-y-4">
        <Link
          to="/"
          className="block py-2 px-3 rounded hover:bg-gray-700 transition"
        >
          Dashboard
        </Link>

        <Link
          to="/students"
          className="block py-2 px-3 rounded hover:bg-gray-700 transition"
        >
          Students
        </Link>
        {role === "teacher" && (
  <Link
    to="/attendance"
    className="block py-2 px-3 rounded hover:bg-gray-700 transition"
  >
    Attendance
  </Link>
)}
      </nav>
    </div>
  );
}

export default Sidebar;