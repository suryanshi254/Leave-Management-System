import api from "./api";

export const getLeaveBalances = async () => {
    const response = await api.get("/HR/LeaveBalances");
    return response.data;
};

export const unlockQuarter = async (quarter) => {
    const response = await api.post(`/HR/UnlockQuarter/${quarter}`);
    return response.data;
};