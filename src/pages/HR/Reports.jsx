import DashboardLayout from "../../layouts/DashboardLayout";
import "./Reports.css";

function Reports() {

  const reportData = [
    {
      id: 1,
      employee: "Rahul Sharma",
      department: "Engineering",
      leavesTaken: 6,
      balance: 4,
    },
    {
      id: 2,
      employee: "Anjali Singh",
      department: "HR",
      leavesTaken: 4,
      balance: 6,
    },
    {
      id: 3,
      employee: "Vikas Kumar",
      department: "Finance",
      leavesTaken: 8,
      balance: 2,
    },
  ];

  return (
    <DashboardLayout>

      <div className="reports-container">

        <h1>Leave Reports</h1>

        <div className="summary-cards">

          <div className="summary-card">
            <h3>Total Employees</h3>
            <p>120</p>
          </div>

          <div className="summary-card">
            <h3>Total Leaves Taken</h3>
            <p>346</p>
          </div>

          <div className="summary-card">
            <h3>Pending Requests</h3>
            <p>18</p>
          </div>

        </div>

        <div className="filter-section">

          <select>
            <option>All Departments</option>
            <option>Engineering</option>
            <option>HR</option>
            <option>Finance</option>
          </select>

          <select>
            <option>Current Quarter</option>
            <option>Q1</option>
            <option>Q2</option>
            <option>Q3</option>
            <option>Q4</option>
          </select>

          <button>Generate Report</button>

        </div>

        <table className="report-table">

          <thead>

            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Leaves Taken</th>
              <th>Balance</th>
            </tr>

          </thead>

          <tbody>

            {reportData.map((item) => (

              <tr key={item.id}>

                <td>{item.employee}</td>

                <td>{item.department}</td>

                <td>{item.leavesTaken}</td>

                <td>{item.balance}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}

export default Reports;