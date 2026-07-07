import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
function EmployeeDashboard(){
    return (
        <DashboardLayout>
            <h1>Employee Dashboard</h1>
            <p>Welcome</p>
            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    marginTop: "20px"
                }}
            >
                <StatCard
                title ="Leave Balance " 
                value =" 6 days"/>
                <StatCard
                title ="Pending Request " 
                value ="2"/>
                <StatCard
                title ="Approved Request " 
                value =" 5"/>
            </div>
            <h2 style={{ marginTop: "40px" }}>
                Recent Leave Requests
            </h2>
             <table
                style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "20px",
            }}
      >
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

      <div style={{ marginTop: "30px" }}>
        <button>Apply Leave</button>
      </div>
        </DashboardLayout>
    );
}
export default EmployeeDashboard;