import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  getMyLeaves,
  cancelLeave,
} from "../../services/employeeService";

import "./LeaveHistory.css";

function LeaveHistory() {
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaves = async () => {
    try {
      const data = await getMyLeaves();
      setLeaveHistory(data);
    } catch (error) {
      console.error(error);
      alert("Unable to load leave history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleCancel = async (requestId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this leave request?"
    );

    if (!confirmCancel) return;

    try {
      await cancelLeave(requestId);

      alert("Leave cancelled successfully.");

      fetchLeaves();
    } catch (error) {
      console.error(error);
      alert("Unable to cancel leave.");
    }
  };

  return (
    <DashboardLayout>
      <div className="history-container">

        <h1>Leave History</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="history-table">

            <thead>
              <tr>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>No. of Days</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {leaveHistory.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    No leave requests found.
                  </td>
                </tr>
              ) : (
                leaveHistory.map((leave) => (
                  <tr key={leave.requestId}>

                    <td>{leave.leaveType}</td>

                    <td>{leave.startDate}</td>

                    <td>{leave.endDate}</td>

                    <td>{leave.noOfDays}</td>

                    <td>
                      <span
                        className={`status ${leave.status.toLowerCase()}`}
                      >
                        {leave.status}
                      </span>
                    </td>

                    <td>

                      {leave.status === "Pending" ? (
                        <button
                          className="cancel-btn"
                          onClick={() =>
                            handleCancel(leave.requestId)
                          }
                        >
                          Cancel
                        </button>
                      ) : (
                        "-"
                      )}

                    </td>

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

export default LeaveHistory;