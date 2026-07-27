import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {

    // Read logged-in user's role
    const role = localStorage.getItem("role");

    return (

        <div className="sidebar">

            <h2 className="sidebar-title">LMS</h2>

            {/* ================= EMPLOYEE ================= */}

            {role === "Employee" && (
                <>
                    <Link
                        to="/employee/dashboard"
                        className="menu-item"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/employee/apply-leave"
                        className="menu-item"
                    >
                        Apply Leave
                    </Link>

                    <Link
                        to="/employee/leave-history"
                        className="menu-item"
                    >
                        Leave History
                    </Link>
                </>
            )}

            {/* ================= MANAGER ================= */}

            {role === "Manager" && (
                <>
                    <Link
                        to="/manager/dashboard"
                        className="menu-item"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/manager/team-calendar"
                        className="menu-item"
                    >
                        Team Calendar
                    </Link>

                    <Link
                        to="/manager/approvals"
                        className="menu-item"
                    >
                        Approvals
                    </Link>
                </>
            )}

            {/* ================= HR ================= */}

            {role === "HR" && (
                <>
                    <Link
                        to="/hr/dashboard"
                        className="menu-item"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/hr/users"
                        className="menu-item"
                    >
                        Users
                    </Link>
                    <Link to="/hr/holidays" 
                    className="menu-item">
  Holidays
</Link>
                    <Link
                        to="/hr/reports"
                        className="menu-item"
                    >
                        Reports
                    </Link>

                    <Link
                        to="/hr/leave-balances"
                        className="menu-item"
                    >
                          Leave Balances
                    </Link>
                    <Link
                        to="/hr/policy"
                        className="menu-item"
                    >
                        Leave Policy
                    </Link>
                </>
            )}

        </div>

    );
}

export default Sidebar;