import api from "./api";

// Employee Role IDs
const ROLE_IDS = {
  Employee: "BA711761-5DD7-48CE-9CED-7141F3A8A6A0",
  HR: "F0DD6EA6-C481-4F2D-9F4A-B24050A63677",
  Manager: "C886AADD-136B-4390-A854-E4A543ACAA73",
};

// =======================
// Employee
// =======================

// Get Employees
export const getEmployees = async () => {
  const response = await api.get("/HR/Employees");
  return response.data;
};

// Create Employee
export const createEmployee = async (employee) => {
  const response = await api.post("/HR/Employees", {
    name: employee.name,
    email: employee.email,
    password: employee.password,
    roleId: ROLE_IDS[employee.role],
  });

  return response.data;
};

// Update Employee
export const updateEmployee = async (id, employee) => {
  const response = await api.put(`/HR/Employees/${id}`, {
    name: employee.name,
    email: employee.email,
    isActive: employee.isActive,
  });

  return response.data;
};

// Delete Employee
export const deleteEmployee = async (id) => {
  const response = await api.delete(`/HR/Employees/${id}`);
  return response.data;
};

// =======================
// Dashboard
// =======================

// Recent Leave Requests
export const getRecentLeaves = async () => {
  const response = await api.get("/HR/RecentLeaves");
  return response.data;
};

// Leave Policy
export const getLeavePolicy = async () => {
  const response = await api.get("/HR/LeavePolicy");
  return response.data;
};

// Reports
export const getReports = async () => {
  const response = await api.get("/HR/Reports");
  return response.data;
};