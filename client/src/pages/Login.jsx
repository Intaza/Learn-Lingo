import React, { useState, useContext } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [emailOrName, setEmailOrName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await API.post("/auth/login", { emailOrName, password });

      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);

      setSuccess("✅ Login successful!");
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.error || "Login failed";
      setError(msg);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Email or Username"
          value={emailOrName}
          onChange={(e) => setEmailOrName(e.target.value)}
          required
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />
        
        <p>
          <Link to="/forgot-password" style={{ color: "blue" }}>
            Forgot password?
          </Link>
        </p>
        
        <button type="submit">Login</button>
      </form>

      {error && (
        <p style={{ color: "red" }}>
          {error}{" "}
          {error.includes("verify") && (
            <>
              <br />
              Didn’t get the email?{" "}
              <Link to="/resend-verification" style={{ color: "blue" }}>
                Resend verification
              </Link>
            </>
          )}
        </p>
      )}
      {success && <p style={{ color: "green" }}>{success}</p>}
    </div>
  );
};

export default Login;
