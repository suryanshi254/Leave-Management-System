import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
import {
  getPendingLeaves,
  approveLeave,
  rejectLeave,
} from "../../services/managerService";

import "./Dashboard.css";

function ManagerDashboard() {
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingLeaves = async () => {
    try {
      const data = await getPendingLeaves();
      setPendingRequests(data);
    } catch (error) {
      console.error("Error fetching pending leaves:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingLeaves();
  }, []);

  const handleApprove = async (requestId) => {
    try {
      await approveLeave(requestId, "Approved by Manager");
      alert("Leave Approved Successfully!");
      fetchPendingLeaves();
    } catch (error) {
      console.error(error);
      alert("Failed to approve leave.");
    }
  };

  const handleReject = async (requestId) => {
    try {
      await rejectLeave(requestId, "Rejected by Manager");
      alert("Leave Rejected Successfully!");
      fetchPendingLeaves();
    } catch (error) {
      console.error(error);
      alert("Failed to reject leave.");
    }
  };

  return (
    <DashboardLayout>
      <h1 className="dashboard-title">
        Manager Dashboard
      </h1>

      <p className="dashboard-subtitle">
        Welcome, {localStorage.getItem("name")}
      </p>

      <div className="cards">
        <StatCard
          title="Pending Approvals"
          value={pendingRequests.length}
        />

        <StatCard
          title="Team Members"
          value="--"
        />

        <StatCard
          title="Employees On Leave"
          value="--"
        />
      </div>

      <h2>Pending Leave Requests</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="manager-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Leave Type</th>
              <th>Days</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {pendingRequests.length === 0 ? (
              <tr>
                <td colSpan="5">
                  No Pending Leave Requests
                </td>
              </tr>
            ) : (
              pendingRequests.map((request) => (
                <tr key={request.requestId}>
                  <td>{request.employeeName}</td>
                  <td>{request.leaveType}</td>
                  <td>{request.noOfDays}</td>
                  <td>{request.status}</td>
                  <td>
                    <button
                      className="approve-btn"
                      onClick={() =>
                        handleApprove(request.requestId)
                      }
                    >
                      Approve
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() =>
                        handleReject(request.requestId)
                      }
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  );
}

export default ManagerDashboard;