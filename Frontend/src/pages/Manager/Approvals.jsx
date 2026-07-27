import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getPendingLeaves,
  approveLeave,
  rejectLeave,
} from "../../services/managerService";
import "./Approvals.css";

const Approvals = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load pending requests
  const fetchPendingLeaves = async () => {
    try {
      const data = await getPendingLeaves();
      setRequests(data);
    } catch (error) {
      console.error(error);
      alert("Unable to load pending leave requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingLeaves();
  }, []);

  // Approve Leave
  const handleApprove = async (requestId) => {
    const remarks =
      window.prompt("Enter approval remarks:", "Approved by Manager");

    if (remarks === null) return;

    try {
      await approveLeave(requestId, remarks);

      alert("Leave approved successfully.");

      fetchPendingLeaves();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Unable to approve leave."
      );
    }
  };

  // Reject Leave
  const handleReject = async (requestId) => {
    const remarks =
      window.prompt("Enter rejection remarks:", "Rejected by Manager");

    if (remarks === null) return;

    try {
      await rejectLeave(requestId, remarks);

      alert("Leave rejected successfully.");

      fetchPendingLeaves();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Unable to reject leave."
      );
    }
  };

  return (
    <DashboardLayout>
      <div className="approval-container">
        <h1>Leave Approvals</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="approval-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Email</th>
                <th>Leave Type</th>
                <th>From</th>
                <th>To</th>
                <th>Days</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {requests.length === 0 ? (
                <tr>
                  <td colSpan="9">No pending leave requests.</td>
                </tr>
              ) : (
                requests.map((request) => (
                  <tr key={request.requestId}>
                    <td>{request.employeeName}</td>

                    <td>{request.employeeEmail}</td>

                    <td>{request.leaveType}</td>

                    <td>{request.startDate}</td>

                    <td>{request.endDate}</td>

                    <td>{request.noOfDays}</td>

                    <td>{request.reason}</td>

                    <td>
                      <span className="pending-status">
                        {request.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="approve-btn"
                        onClick={() => handleApprove(request.requestId)}
                      >
                        Approve
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() => handleReject(request.requestId)}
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
      </div>
    </DashboardLayout>
  );
};

export default Approvals;