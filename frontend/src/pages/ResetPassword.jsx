import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../css/global.css";

const API = "http://localhost:3000";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const { email = "", otp = "" } = location.state || {};

  const [form, setForm] = useState({ newPassword: "", confirmPassword: "" });
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Password strength
  const strength = (() => {
    const p = form.newPassword;
    if (!p) return null;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/\d/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    if (score <= 1) return { label: "Weak", color: "var(--error)", width: "30%" };
    if (score === 2) return { label: "Fair", color: "var(--warning)", width: "55%" };
    if (score === 3) return { label: "Good", color: "#60c6ff", width: "75%" };
    return { label: "Strong", color: "var(--success)", width: "100%" };
  })();

  useEffect(() => {
    if (!email || !otp) navigate("/forgot-password");
  }, [email, otp, navigate]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp, ...form }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message);
        return;
      }
      setSuccess("Password reset! Redirecting to login…");
      setTimeout(() => navigate("/login"), 2000);
    } catch {
      setError("Cannot reach server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="auth-card">
        <div className="card-logo">
          <div className="logo-icon">🎓</div>
          <span className="logo-text">StudentPortal</span>
        </div>

        <h1 className="card-title">Set new password</h1>
        <p className="card-subtitle">
          Resetting password for{" "}
          <strong style={{ color: "var(--text-primary)" }}>{email}</strong>.
        </p>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span> {error}
          </div>
        )}
        {success && (
          <div className="alert alert-success">
            <span>✅</span> {success}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* New Password */}
          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <div className="input-wrap">
              <span className="input-icon">🔒</span>
              <input
                id="newPassword"
                name="newPassword"
                type={showNew ? "text" : "password"}
                className="with-icon"
                placeholder="Create a strong password"
                value={form.newPassword}
                onChange={handleChange}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowNew((p) => !p)}
              >
                {showNew ? "🙈" : "👁️"}
              </button>
            </div>

            {/* Strength bar */}
            {strength && (
              <div style={{ marginTop: "8px" }}>
                <div
                  style={{
                    height: "4px",
                    borderRadius: "99px",
                    background: "var(--border)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: strength.width,
                      background: strength.color,
                      borderRadius: "99px",
                      transition: "width 0.3s ease, background 0.3s ease",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontSize: "11px",
                    color: strength.color,
                    fontWeight: 600,
                    marginTop: "4px",
                    display: "block",
                  }}
                >
                  {strength.label}
                </span>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="input-wrap">
              <span className="input-icon">🔒</span>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                className="with-icon"
                placeholder="Re-enter your password"
                value={form.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm((p) => !p)}
              >
                {showConfirm ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <div style={{ marginBottom: "20px" }} />

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !!success}
          >
            {loading ? <span className="spinner" /> : "Change Password"}
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          <Link to="/login" className="link">
            ← Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
