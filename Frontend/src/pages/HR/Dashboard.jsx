
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
import "./Dashboard.css";

function HRDashboard() {

  const recentRequests = [
    {
      id: 1,
      employee: "Rahul Sharma",
      department: "Engineering",
      type: "Casual",
      status: "Pending"
    },
    {
      id: 2,
      employee: "Anjali Singh",
      department: "HR",
      type: "Sick",
      status: "Approved"
    },
    {
      id: 3,
      employee: "Amit Kumar",
      department: "Finance",
      type: "Annual",
      status: "Pending"
    }
  ];

  return (
    <DashboardLayout>

      <h1 className="dashboard-title">
        HR Dashboard
      </h1>

      <p className="dashboard-subtitle">
        Welcome, HR
      </p>

      <div className="cards">

        <StatCard
          title="Total Employees"
          value="120"
        />

        <StatCard
          title="Managers"
          value="15"
        />

        <StatCard
          title="Pending Requests"
          value="8"
        />

        <StatCard
          title="Leave Policies"
          value="3"
        />

      </div>

      <div className="dashboard-grid">

        <div className="quick-actions">

          <h2>Quick Actions</h2>

          <button>Add Employee</button>

          <button>Manage Users</button>

          <button>Leave Policy</button>

          <button>Generate Report</button>

        </div>

        <div className="policy-summary">

          <h2>Current Leave Policy</h2>

          <p><strong>Annual Leave:</strong> 10 Days</p>

          <p><strong>Quarter Split:</strong> 4 - 2 - 2 - 2</p>

          <p><strong>Advance Leave:</strong> Disabled</p>

          <p><strong>Current Financial Year:</strong> 2026-27</p>

        </div>

      </div>

      <h2 style={{ marginTop: "40px" }}>
        Recent Leave Requests
      </h2>

      <table className="hr-table">

        <thead>

          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Leave Type</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {recentRequests.map((request) => (

            <tr key={request.id}>

              <td>{request.employee}</td>

              <td>{request.department}</td>

              <td>{request.type}</td>

              <td>{request.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </DashboardLayout>
  );
}

export default HRDashboard;