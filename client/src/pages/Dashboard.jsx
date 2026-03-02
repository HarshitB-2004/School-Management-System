import { useEffect, useState } from "react";
import API from "../services/api";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await API.get("/students/dashboard/stats");
      setStats(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!stats) return <p>Loading dashboard...</p>;

  const chartData = {
    labels: stats.studentsPerClass.map(item => `Class ${item._id}`),
    datasets: [
      {
        label: "Students",
        data: stats.studentsPerClass.map(item => item.count),
        backgroundColor: "#111827"
      }
    ]
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Dashboard Overview
      </h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Total Students</h3>
          <p className="text-3xl font-bold mt-2">
            {stats.totalStudents}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Total Classes</h3>
          <p className="text-3xl font-bold mt-2">
            {stats.studentsPerClass.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-gray-500">System Status</h3>
          <p className="text-3xl font-bold mt-2 text-green-600">
            Active
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold mb-4">
          Students Per Class
        </h3>
        <Bar data={chartData} />
      </div>
    </div>
  );
}

export default Dashboard;