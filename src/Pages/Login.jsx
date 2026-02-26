import "./Styles/Auth.css";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="auth-container">
      <form className="auth-card">
        <h2>Login</h2>

        <div className="form-group">
          <label>Username</label>
          <input type="text" required />
        </div>

        <div className="form-group">
          <label>Role</label>
          <select required>
            <option value="">Select Role</option>
            <option value="artist">Artist</option>
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" required />
        </div>

        <button className="auth-btn">Login</button>

        <Link to="/register" className="auth-link">
          Don't have an account? Register
        </Link>
      </form>
    </div>
  );
}

export default Login;