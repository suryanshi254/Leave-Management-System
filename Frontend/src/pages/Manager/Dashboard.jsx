import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
import "./Dashboard.css";

function ManagerDashboard() {

  const pendingRequests = [
    {
      id: 1,
      employee: "Rahul Sharma",
      leaveType: "Casual",
      days: 2,
      status: "Pending"
    },
    {
      id: 2,
      employee: "Anjali Singh",
      leaveType: "Sick",
      days: 1,
      status: "Pending"
    },
    {
      id: 3,
      employee: "Amit Kumar",
      leaveType: "Annual",
      days: 3,
      status: "Pending"
    }
  ];

  return (

    <DashboardLayout>

      <h1 className="dashboard-title">
        Manager Dashboard
      </h1>

      <p className="dashboard-subtitle">
        Welcome Manager 👋
      </p>

      <div className="cards">

        <StatCard
          title="Pending Approvals"
          value="3"
        />

        <StatCard
          title="Team Members"
          value="12"
        />

        <StatCard
          title="Employees On Leave"
          value="2"
        />

      </div>

      <h2>Pending Leave Requests</h2>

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

          {pendingRequests.map((request) => (

            <tr key={request.id}>

              <td>{request.employee}</td>

              <td>{request.leaveType}</td>

              <td>{request.days}</td>

              <td>{request.status}</td>

              <td>

                <button className="approve-btn">
                  Approve
                </button>

                <button className="reject-btn">
                  Reject
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </DashboardLayout>

  );
}

export default ManagerDashboard;