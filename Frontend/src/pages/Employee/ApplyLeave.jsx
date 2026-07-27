import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";
import {
  applyLeave,
  getLeaveTypes,
} from "../../services/employeeService";

import "./ApplyLeave.css";

function ApplyLeave() {
  const navigate = useNavigate();

  const [leaveTypes, setLeaveTypes] = useState([]);

  const [formData, setFormData] = useState({
    leaveTypeId: "",
    startDate: "",
    endDate: "",
    dayType: "Full Day",
    halfDaySession: "",
    reason: "",
  });

  useEffect(() => {
    loadLeaveTypes();
  }, []);

  const loadLeaveTypes = async () => {
    try {
      const data = await getLeaveTypes();
      setLeaveTypes(data);

      if (data.length > 0) {
        setFormData((prev) => ({
          ...prev,
          leaveTypeId: data[0].leaveTypeId,
        }));
      }
    } catch (err) {
      console.error(err);
      alert("Unable to load leave types.");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        leaveTypeId: formData.leaveTypeId,
        startDate: formData.startDate,
        endDate: formData.endDate,
        dayType: formData.dayType,
        halfDaySession:
          formData.dayType === "Half Day"
            ? formData.halfDaySession
            : null,
        reason: formData.reason,
      };

      await applyLeave(payload);

      alert("Leave request submitted successfully!");

      navigate("/employee/dashboard");
    } catch (err) {
      console.error(err);

      alert("Failed to submit leave request.");
    }
  };

  return (
    <DashboardLayout>
      <div className="apply-container">
        <h1>Apply Leave</h1>

        <form className="leave-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Leave Type</label>

            <select
              name="leaveTypeId"
              value={formData.leaveTypeId}
              onChange={handleChange}
            >
              {leaveTypes.map((type) => (
                <option
                  key={type.leaveTypeId}
                  value={type.leaveTypeId}
                >
                  {type.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Start Date</label>

            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>End Date</label>

            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Day Type</label>

            <select
              name="dayType"
              value={formData.dayType}
              onChange={handleChange}
            >
              <option value="Full Day">Full Day</option>
              <option value="Half Day">Half Day</option>
            </select>
          </div>

          {formData.dayType === "Half Day" && (
            <div className="form-group">
              <label>Half Day Session</label>

              <select
                name="halfDaySession"
                value={formData.halfDaySession}
                onChange={handleChange}
                required
              >
                <option value="">Select Session</option>
                <option value="First Half">First Half</option>
                <option value="Second Half">Second Half</option>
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
              placeholder="Enter reason..."
              required
            />
          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Submit Leave Request
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default ApplyLeave;