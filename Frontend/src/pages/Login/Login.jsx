import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    role: "Employee",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (loginData.role === "Employee") {
      navigate("/employee/dashboard");
    } else if (loginData.role === "Manager") {
      navigate("/manager/dashboard");
    } else {
      navigate("/hr/dashboard");
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>Leave Management System</h1>

        <p>Sign in to continue</p>

        <form onSubmit={handleLogin}>

          <div className="input-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={loginData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={loginData.password}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Role</label>

            <select
              name="role"
              value={loginData.role}
              onChange={handleChange}
            >
              <option>Employee</option>
              <option>Manager</option>
              <option>HR</option>
            </select>
          </div>

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;