import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-container">

      <h2 className="login-title">
        Signin to your PopX account
      </h2>

      <p className="login-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="form-group">
        <label>Email Address</label>
        <input type="email" placeholder="Enter email address" />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input type="password" placeholder="Enter password" />
      </div>

      <button className="login-btn" onClick={() => navigate("/account")}>
        Login
      </button>

    </div>
  );
}

export default Login;