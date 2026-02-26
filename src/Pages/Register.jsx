import "./Styles/Auth.css";
import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="auth-container">
      <form className="auth-card">
        <h2>Create Account</h2>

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
          <label>Email</label>
          <input type="email" required />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" required />
        </div>

        <button className="auth-btn">Register</button>

        <Link to="/login" className="auth-link">
          Already have an account? Login
        </Link>
      </form>
    </div>
  );
}

export default Register;