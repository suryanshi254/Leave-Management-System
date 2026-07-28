import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
import { getMyLeaves } from "../../services/employeeService";

import "./Dashboard.css";

function EmployeeDashboard() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  // Navigation hook
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const data = await getMyLeaves();
        setLeaves(data);
      } catch (error) {
        console.error("Error fetching leave requests:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaves();
  }, []);

  const pendingCount = leaves.filter(
    (leave) => leave.status === "Pending"
  ).length;

  const approvedCount = leaves.filter(
    (leave) => leave.status === "Approved"
  ).length;

  return (
    <DashboardLayout>
      <h1 className="dashboard-title">
        Employee Dashboard
      </h1>

      <p className="dashboard-subtitle">
        Welcome, {localStorage.getItem("name")}
      </p>

      <div className="cards">
        <StatCard
          title="Leave Balance"
          value="--"
        />

        <StatCard
          title="Pending Requests"
          value={pendingCount}
        />

        <StatCard
          title="Approved Leaves"
          value={approvedCount}
        />
      </div>

      <h2>Recent Leave Requests</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="leave-table">
          <thead>
            <tr>
              <th>Start Date</th>
              <th>Leave Type</th>
              <th>Days</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {leaves.length === 0 ? (
              <tr>
                <td colSpan="4">No leave requests found.</td>
              </tr>
            ) : (
              leaves.map((leave) => (
                <tr key={leave.requestId}>
                  <td>{leave.startDate}</td>
                  <td>{leave.leaveType}</td>
                  <td>{leave.noOfDays}</td>
                  <td>{leave.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      <button
        className="apply-btn"
        onClick={() => navigate("/employee/apply-leave")}
      >
        Apply Leave
      </button>
    </DashboardLayout>
  );
}

export default EmployeeDashboard;