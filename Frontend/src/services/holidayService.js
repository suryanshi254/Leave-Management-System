import api from "./api";

// Get All Holidays
export const getHolidays = async () => {
  const response = await api.get("/HR/Holidays");
  return response.data;
};

// Add Holiday
export const addHoliday = async (holiday) => {
  const response = await api.post("/HR/Holidays", {
    holidayDate: holiday.holidayDate,
    holidayName: holiday.holidayName,
  });

  return response.data;
};

// Delete Holiday
export const deleteHoliday = async (holidayId) => {
  const response = await api.delete(`/HR/Holidays/${holidayId}`);
  return response.data;
};