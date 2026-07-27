import api from "./api";

export const getReport = async () => {
    const response = await api.get("/HR/Reports");
    return response.data;
};