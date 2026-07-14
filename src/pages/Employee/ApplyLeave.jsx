import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "./ApplyLeave.css";

function ApplyLeave() {
  const [formData, setFormData] = useState({
    leaveType: "",
    startDate: "",
    endDate: "",
    dayType: "Full Day",
    halfDaySession: "First Half",
    reason: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Leave Request Submitted!");

    console.log(formData);
  };

  return (
    <DashboardLayout>

      <div className="apply-container">

        <h1>Apply Leave</h1>

        <form className="leave-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Leave Type</label>

            <select
              name="leaveType"
              value={formData.leaveType}
              onChange={handleChange}
            >
              <option value="">Select Leave Type</option>
              <option value="Casual">Casual Leave</option>
              <option value="Sick">Sick Leave</option>
              <option value="Annual">Annual Leave</option>
            </select>
          </div>

          <div className="form-group">
            <label>Start Date</label>

            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>End Date</label>

            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Day Type</label>

            <select
              name="dayType"
              value={formData.dayType}
              onChange={handleChange}
            >
              <option>Full Day</option>
              <option>Half Day</option>
            </select>
          </div>

          {formData.dayType === "Half Day" && (

            <div className="form-group">

              <label>Half Day Session</label>

              <select
                name="halfDaySession"
                value={formData.halfDaySession}
                onChange={handleChange}
              >
                <option>First Half</option>
                <option>Second Half</option>
              </select>

            </div>

          )}

          <div className="form-group">

            <label>Reason</label>

            <textarea
              rows="4"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Enter reason for leave..."
            />

          </div>

          <button type="submit" className="submit-btn">
            Submit Leave Request
          </button>

        </form>

      </div>

    </DashboardLayout>
  );
}

export default ApplyLeave;