import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";

import {
  getEmployees,
  getRecentLeaves,
  getLeavePolicy,
  getReports,
} from "../../services/hrService";

import "./Dashboard.css";

function HRDashboard() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [recentLeaves, setRecentLeaves] = useState([]);
  const [leavePolicy, setLeavePolicy] = useState(null);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [
        employeeData,
        recentLeaveData,
        leavePolicyData,
        reportData,
      ] = await Promise.all([
        getEmployees(),
        getRecentLeaves(),
        getLeavePolicy(),
        getReports(),
      ]);

      setEmployees(employeeData);
      setRecentLeaves(recentLeaveData);
      setLeavePolicy(leavePolicyData);
      setReport(reportData);
    } catch (error) {
      console.error("Failed to load dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const managerCount = employees.filter(
    (e) => e.role === "Manager"
  ).length;

  return (
    <DashboardLayout>
      <h1 className="dashboard-title">
        HR Dashboard
      </h1>

      <p className="dashboard-subtitle">
        Welcome, {localStorage.getItem("name")}
      </p>

      <div className="cards">
        <StatCard
          title="Total Employees"
          value={employees.length}
        />

        <StatCard
          title="Managers"
          value={managerCount}
        />

        <StatCard
          title="Pending Requests"
          value={report?.pendingRequests ?? 0}
        />

        <StatCard
          title="Leave Policies"
          value={leavePolicy ? 1 : 0}
        />
      </div>

      <div className="dashboard-grid">
        <div className="quick-actions">
          <h2>Quick Actions</h2>

          <button
            onClick={() => navigate("/hr/users")}
          >
            Add Employee
          </button>

          <button
            onClick={() => navigate("/hr/users")}
          >
            Manage Users
          </button>

          <button
            onClick={() => navigate("/hr/policy")}
          >
            Leave Policy
          </button>

          <button
            onClick={() => navigate("/hr/reports")}
          >
            Generate Report
          </button>
        </div>

        <div className="policy-summary">
          <h2>Current Leave Policy</h2>

          {leavePolicy ? (
            <>
              <p>
                <strong>Annual Leave:</strong>{" "}
                {leavePolicy.annualLeaves} Days
              </p>

              <p>
                <strong>Quarter Split:</strong>{" "}
                {leavePolicy.quarter1Leaves} -{" "}
                {leavePolicy.quarter2Leaves} -{" "}
                {leavePolicy.quarter3Leaves} -{" "}
                {leavePolicy.quarter4Leaves}
              </p>

              <p>
                <strong>Half Day Allowed:</strong>{" "}
                {leavePolicy.halfDayAllowed
                  ? "Yes"
                  : "No"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {leavePolicy.isActive
                  ? "Active"
                  : "Inactive"}
              </p>
            </>
          ) : (
            <p>No leave policy found.</p>
          )}
        </div>
      </div>

      <h2 style={{ marginTop: "40px" }}>
        Recent Leave Requests
      </h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="hr-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Leave Type</th>
              <th>Start Date</th>
              <th>Days</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentLeaves.length === 0 ? (
              <tr>
                <td colSpan="5">
                  No leave requests found.
                </td>
              </tr>
            ) : (
              recentLeaves.map((leave) => (
                <tr key={leave.requestId}>
                  <td>{leave.employeeName}</td>
                  <td>{leave.leaveType}</td>
                  <td>{leave.startDate}</td>
                  <td>{leave.noOfDays}</td>
                  <td>{leave.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  );
}

export default HRDashboard;