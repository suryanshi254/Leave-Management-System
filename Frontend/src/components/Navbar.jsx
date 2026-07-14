import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Leave Management System</h2>

      <div className="nav-icons">
        <span>🔔</span>
        <span>👤</span>
      </div>
    </nav>
  );
}

export default Navbar;