import { login } from "../../services/authService";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
  email: "",
  password: "",
});

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await login(
      loginData.email,
      loginData.password
    );

    localStorage.setItem("token", response.jwtToken);
    localStorage.setItem("role", response.role);
    localStorage.setItem("name", response.name);

    if (response.role === "Employee") {
      navigate("/employee/dashboard");
    } else if (response.role === "Manager") {
      navigate("/manager/dashboard");
    } else {
      navigate("/hr/dashboard");
    }
  } catch (error) {
    console.error(error);
    alert("Invalid email or password");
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

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;