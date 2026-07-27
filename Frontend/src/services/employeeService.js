import api from "./api";

// Dashboard
export const getMyLeaves = async () => {
  const response = await api.get("/Leave/My");
  return response.data;
};

// Leave Types
export const getLeaveTypes = async () => {
  const response = await api.get("/LeaveTypes");
  return response.data;
};

// Apply Leave
export const applyLeave = async (leaveData) => {
  const response = await api.post("/Leave", leaveData);
  return response.data;
};

// Cancel Leave
export const cancelLeave = async (requestId) => {
  const response = await api.put(`/Leave/${requestId}/Cancel`);
  return response.data;
};