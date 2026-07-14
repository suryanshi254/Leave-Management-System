
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";

import "./Dashboard.css";

function EmployeeDashboard() {
  return (
    <DashboardLayout>
      <h1 className="dashboard-title">
        Employee Dashboard
      </h1>

      <p className="dashboard-subtitle">
        Welcome, Suryanshi
      </p>

      <div className="cards">
        <StatCard
          title="Leave Balance"
          value="6 Days"
        />

        <StatCard
          title="Pending Requests"
          value="2"
        />

        <StatCard
          title="Approved Leaves"
          value="5"
        />
      </div>

      <h2>Recent Leave Requests</h2>

      <table className="leave-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Leave Type</th>
            <th>Days</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>2 Jul</td>
            <td>Casual</td>
            <td>2</td>
            <td>Approved</td>
          </tr>

          <tr>
            <td>8 Jul</td>
            <td>Sick</td>
            <td>1</td>
            <td>Pending</td>
          </tr>
        </tbody>
      </table>

      <button className="apply-btn">
        Apply Leave
      </button>
    </DashboardLayout>
  );
}

export default EmployeeDashboard;