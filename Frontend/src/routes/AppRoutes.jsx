import { BrowserRouter, Routes, Route } from "react-router-dom";

// Login
import Login from "../pages/Login/Login";

// Employee Pages
import EmployeeDashboard from "../pages/Employee/Dashboard";
import ApplyLeave from "../pages/Employee/ApplyLeave";
import LeaveHistory from "../pages/Employee/LeaveHistory";

// Manager Pages
import ManagerDashboard from "../pages/Manager/Dashboard";
import TeamCalendar from "../pages/Manager/TeamCalendar";
import Approvals from "../pages/Manager/Approvals";

// HR Pages
import HRDashboard from "../pages/HR/Dashboard";
import Reports from "../pages/HR/Reports";
import Users from "../pages/HR/Users";
import Policy from "../pages/HR/Policy";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Employee Routes */}
        <Route
          path="/employee/dashboard"
          element={<EmployeeDashboard />}
        />

        <Route
          path="/employee/apply-leave"
          element={<ApplyLeave />}
        />

        <Route
          path="/employee/leave-history"
          element={<LeaveHistory />}
        />

        {/* Manager Routes */}
        <Route
          path="/manager/dashboard"
          element={<ManagerDashboard />}
        />

        <Route
          path="/manager/team-calendar"
          element={<TeamCalendar />}
        />
        <Route
          path="/manager/approvals"
          element={<Approvals />}
        />

        {/* HR Routes */}
        <Route
          path="/hr/dashboard"
          element={<HRDashboard />}
        />

        <Route
          path="/hr/reports"
          element={<Reports />}
        />

        <Route
          path="/hr/users"
          element={<Users />}
        />

        <Route
          path="/hr/policy"
          element={<Policy />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;