import ProtectedRoute from "./ProtectedRoute";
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
import Holidays from "../pages/HR/Holidays";
import LeaveBalances from "../pages/HR/LeaveBalances";
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        <Route
  path="/employee/dashboard"
  element={
    <ProtectedRoute allowedRoles={["Employee"]}>
      <EmployeeDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/employee/apply-leave"
  element={
    <ProtectedRoute allowedRoles={["Employee"]}>
      <ApplyLeave />
    </ProtectedRoute>
  }
/>

<Route
  path="/employee/leave-history"
  element={
    <ProtectedRoute allowedRoles={["Employee"]}>
      <LeaveHistory />
    </ProtectedRoute>
  }
/>

        {/* Manager Routes */}
        <Route
  path="/manager/dashboard"
  element={
    <ProtectedRoute allowedRoles={["Manager"]}>
      <ManagerDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/team-calendar"
  element={
    <ProtectedRoute allowedRoles={["Manager"]}>
      <TeamCalendar />
    </ProtectedRoute>
  }
/>

<Route
  path="/manager/approvals"
  element={
    <ProtectedRoute allowedRoles={["Manager"]}>
      <Approvals />
    </ProtectedRoute>
  }
/>

        {/* HR Routes */}
        <Route
  path="/hr/dashboard"
  element={
    <ProtectedRoute allowedRoles={["HR"]}>
      <HRDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/hr/reports"
  element={
    <ProtectedRoute allowedRoles={["HR"]}>
      <Reports />
    </ProtectedRoute>
  }
/>

<Route
  path="/hr/users"
  element={
    <ProtectedRoute allowedRoles={["HR"]}>
      <Users />
    </ProtectedRoute>
  }
/>
<Route
  path="/hr/holidays"
  element={
    <ProtectedRoute allowedRoles={["HR"]}>
      <Holidays />
    </ProtectedRoute>
  }
/>

<Route
  path="/hr/policy"
  element={
    <ProtectedRoute allowedRoles={["HR"]}>
      <Policy />
    </ProtectedRoute>
  }
/>
<Route
  path="/hr/leave-balances"
  element={
    <ProtectedRoute allowedRoles={["HR"]}>
      <LeaveBalances />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;