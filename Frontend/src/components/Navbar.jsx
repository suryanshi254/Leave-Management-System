import "./Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {

  // Hook used to navigate between pages
  const navigate = useNavigate();

  // Logout Function
  const handleLogout = () => {

    // Remove all authentication data
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");

    // Redirect user back to Login page
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* Application Title */}
      <h2 className="logo">
        Leave Management System
      </h2>

      <div className="nav-icons">

        {/* Welcome User */}
        <span className="username">
          Welcome, {localStorage.getItem("name")}
        </span>

        {/* Logout Button */}
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;