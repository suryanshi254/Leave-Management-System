import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {

    // Read authentication details from localStorage
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // If user is not logged in
    if (!token) {
        return <Navigate to="/" replace />;
    }

    // If logged in but doesn't have permission
    if (!allowedRoles.includes(role)) {
        return <Navigate to="/" replace />;
    }

    // User is authorized
    return children;
}

export default ProtectedRoute;