import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getLeavePolicy,
  updateLeavePolicy,
} from "../../services/leavePolicyService";
import "./Policy.css";

function LeavePolicy() {
  const [loading, setLoading] = useState(true);

  const [policy, setPolicy] = useState({
    annualLeaves: 0,
    quarter1Leaves: 0,
    quarter2Leaves: 0,
    quarter3Leaves: 0,
    quarter4Leaves: 0,
    halfDayAllowed: false,
  });

  const fetchPolicy = async () => {
    try {
      const data = await getLeavePolicy();

      setPolicy({
        annualLeaves: data.annualLeaves,
        quarter1Leaves: data.quarter1Leaves,
        quarter2Leaves: data.quarter2Leaves,
        quarter3Leaves: data.quarter3Leaves,
        quarter4Leaves: data.quarter4Leaves,
        halfDayAllowed: data.halfDayAllowed,
      });
    } catch (error) {
      console.error(error);
      alert("Unable to load leave policy.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicy();
  }, []);

  const handleSave = async () => {
    try {
      await updateLeavePolicy(policy);

      alert("Leave Policy Updated Successfully.");
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Unable to update policy.");
    }
  };

  return (
    <DashboardLayout>
      <div className="policy-container">

        <h1>Leave Policy</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="policy-form">

            <label>Annual Leaves</label>
            <input
              type="number"
              value={policy.annualLeaves}
              onChange={(e) =>
                setPolicy({
                  ...policy,
                  annualLeaves: Number(e.target.value),
                })
              }
            />

            <label>Quarter 1 Leaves</label>
            <input
              type="number"
              value={policy.quarter1Leaves}
              onChange={(e) =>
                setPolicy({
                  ...policy,
                  quarter1Leaves: Number(e.target.value),
                })
              }
            />

            <label>Quarter 2 Leaves</label>
            <input
              type="number"
              value={policy.quarter2Leaves}
              onChange={(e) =>
                setPolicy({
                  ...policy,
                  quarter2Leaves: Number(e.target.value),
                })
              }
            />

            <label>Quarter 3 Leaves</label>
            <input
              type="number"
              value={policy.quarter3Leaves}
              onChange={(e) =>
                setPolicy({
                  ...policy,
                  quarter3Leaves: Number(e.target.value),
                })
              }
            />

            <label>Quarter 4 Leaves</label>
            <input
              type="number"
              value={policy.quarter4Leaves}
              onChange={(e) =>
                setPolicy({
                  ...policy,
                  quarter4Leaves: Number(e.target.value),
                })
              }
            />

            <label>Half Day Allowed</label>

            <select
              value={policy.halfDayAllowed ? "true" : "false"}
              onChange={(e) =>
                setPolicy({
                  ...policy,
                  halfDayAllowed: e.target.value === "true",
                })
              }
            >
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>

            <button
              className="save-btn"
              onClick={handleSave}
            >
              Save Policy
            </button>

          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default LeavePolicy;