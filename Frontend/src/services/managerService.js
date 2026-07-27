import api from "./api";

// Get Pending Leaves
export const getPendingLeaves = async () => {
  const response = await api.get("/Manager/PendingLeaves");
  return response.data;
};

// Approve Leave
export const approveLeave = async (requestId, remarks) => {
  const response = await api.put(
    `/Manager/${requestId}/Approve`,
    {
      remarks: remarks,
    }
  );

  return response.data;
};

// Reject Leave
export const rejectLeave = async (requestId, remarks) => {
  const response = await api.put(
    `/Manager/${requestId}/Reject`,
    {
      remarks: remarks,
    }
  );

  return response.data;
};
// Team Calendar
export const getTeamCalendar = async () => {
  const response = await api.get("/Manager/TeamCalendar");
  return response.data;
};