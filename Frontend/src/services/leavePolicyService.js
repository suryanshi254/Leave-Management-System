import api from "./api";

// Get Leave Policy
export const getLeavePolicy = async () => {
    const response = await api.get("/HR/LeavePolicy");
    return response.data;
};

// Update Leave Policy
export const updateLeavePolicy = async (policy) => {
    const response = await api.put("/HR/LeavePolicy", {
        annualLeaves: policy.annualLeaves,
        quarter1Leaves: policy.quarter1Leaves,
        quarter2Leaves: policy.quarter2Leaves,
        quarter3Leaves: policy.quarter3Leaves,
        quarter4Leaves: policy.quarter4Leaves,
        halfDayAllowed: policy.halfDayAllowed,
    });

    return response.data;
};