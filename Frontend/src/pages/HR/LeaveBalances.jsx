import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getLeaveBalances,
  unlockQuarter,
} from "../../services/leaveBalanceService";
import "./LeaveBalances.css";

function LeaveBalances() {
  const [balances, setBalances] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBalances = async () => {
    try {
      const data = await getLeaveBalances();
      setBalances(data);
    } catch (error) {
      console.error(error);
      alert("Unable to load leave balances.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBalances();
  }, []);

  const handleUnlock = async (quarter) => {
    if (!window.confirm(`Unlock Quarter ${quarter}?`)) return;

    try {
      await unlockQuarter(quarter);

      alert(`Quarter ${quarter} unlocked successfully.`);

      fetchBalances();
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Unable to unlock quarter.");
    }
  };

  return (
    <DashboardLayout>
      <div className="balances-container">

        <div className="balances-header">
          <h1>Leave Balances</h1>

          <div className="unlock-buttons">
            <button onClick={() => handleUnlock(1)}>Unlock Q1</button>
            <button onClick={() => handleUnlock(2)}>Unlock Q2</button>
            <button onClick={() => handleUnlock(3)}>Unlock Q3</button>
            <button onClick={() => handleUnlock(4)}>Unlock Q4</button>
          </div>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="balances-table">

            <thead>
              <tr>
                <th>Employee</th>
                <th>Available</th>
                <th>Used</th>
                <th>Current Quarter</th>
              </tr>
            </thead>

            <tbody>

              {balances.length === 0 ? (
                <tr>
                  <td colSpan="4">No data found.</td>
                </tr>
              ) : (
                balances.map((employee) => (
                  <tr key={employee.userId}>
                    <td>{employee.employeeName}</td>
                    <td>{employee.availableLeaves}</td>
                    <td>{employee.usedLeaves}</td>
                    <td>{employee.currentQuarter}</td>
                  </tr>
                ))
              )}

            </tbody>

          </table>
        )}

      </div>
    </DashboardLayout>
  );
}

export default LeaveBalances;