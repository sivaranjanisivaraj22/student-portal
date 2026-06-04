import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/global.css";

const API = "http://localhost:3000";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [devOtp, setDevOtp] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!identifier.trim()) {
      setError("Please enter your email or mobile number.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API}/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message);
        return;
      }
      setDevOtp(data.devOtp);
      // After a short delay, go to verify OTP — pass email via state
      setTimeout(() => {
        navigate("/verify-otp", { state: { email: data.email, devOtp: data.devOtp } });
      }, 2000);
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

        <h1 className="card-title">Forgot password?</h1>
        <p className="card-subtitle">
          Enter your registered email or mobile number and we&apos;ll send you
          an OTP.
        </p>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span> {error}
          </div>
        )}

        {devOtp && (
          <div className="alert alert-success">
            <span>✅</span>
            OTP sent! Dev mode — your OTP is{" "}
            <strong style={{ letterSpacing: "0.1em" }}>{devOtp}</strong>.
            Redirecting…
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="identifier">Email or Mobile Number</label>
            <div className="input-wrap">
              <span className="input-icon">📧</span>
              <input
                id="identifier"
                type="text"
                className="with-icon"
                placeholder="student@email.com or 9876543210"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !!devOtp}
          >
            {loading ? <span className="spinner" /> : "Send OTP"}
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Remembered your password?{" "}
          <Link to="/login" className="link">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
