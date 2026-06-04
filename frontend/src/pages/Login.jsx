import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/global.css";

const API = "http://localhost:3000";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.identifier || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.message);
        return;
      }

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem("student", JSON.stringify(data.student));

      navigate("/dashboard");
    } catch {
      setError("Cannot reach server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="auth-card">
        {/* Logo */}
        <div className="card-logo">
          <div className="logo-icon">🎓</div>
          <span className="logo-text">StudentPortal</span>
        </div>

        <h1 className="card-title">Welcome back</h1>
        <p className="card-subtitle">
          Log in to access your student dashboard.
        </p>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Email / Register Number */}
          <div className="form-group">
            <label htmlFor="identifier">
              Email or Register Number
            </label>

            <div className="input-wrap">
              <span className="input-icon">✉️</span>

              <input
                id="identifier"
                name="identifier"
                type="text"
                className="with-icon"
                placeholder="student@email.com or IT2026001"
                value={form.identifier}
                onChange={handleChange}
                autoComplete="username"
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>

            <div className="input-wrap">
              <span className="input-icon">🔒</span>

              <input
                id="password"
                name="password"
                type={showPass ? "text" : "password"}
                className="with-icon"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPass((p) => !p)}
                aria-label="Toggle password visibility"
              >
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Remember me + Forgot */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <div className="checkbox-group">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(e.target.checked)
                }
              />

              <label htmlFor="rememberMe">
                Remember me
              </label>
            </div>

            <Link
              to="/forgot-password"
              className="link"
              style={{ fontSize: "13px" }}
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner" />
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="link">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}