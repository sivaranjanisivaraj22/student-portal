import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../css/global.css";

const API = "http://localhost:3000";
const OTP_LENGTH = 6;

export default function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const { email = "", devOtp = "" } = location.state || {};

  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const inputRefs = useRef([]);

  // Redirect guard
  useEffect(() => {
    if (!email) navigate("/forgot-password");
  }, [email, navigate]);

  const handleDigit = (index, value) => {
    if (!/^\d?$/.test(value)) return; // only digits
    const updated = [...digits];
    updated[index] = value;
    setDigits(updated);
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!text) return;
    const updated = Array(OTP_LENGTH).fill("");
    text.split("").forEach((ch, i) => (updated[i] = ch));
    setDigits(updated);
    inputRefs.current[Math.min(text.length, OTP_LENGTH - 1)]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const otp = digits.join("");
    if (otp.length < OTP_LENGTH) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message);
        return;
      }
      setSuccess("OTP verified! Redirecting to reset password…");
      setTimeout(() => navigate("/reset-password", { state: { email, otp } }), 1500);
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

        <h1 className="card-title">Verify OTP</h1>
        <p className="card-subtitle">
          Enter the 6-digit OTP sent to{" "}
          <strong style={{ color: "var(--text-primary)" }}>{email}</strong>.
        </p>

        {devOtp && (
          <div className="alert alert-info">
            <span>🔑</span>
            Dev mode — OTP:{" "}
            <strong style={{ letterSpacing: "0.12em" }}>{devOtp}</strong>
          </div>
        )}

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
          <div className="otp-container" onPaste={handlePaste}>
            {digits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => (inputRefs.current[idx] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                className="otp-input"
                onChange={(e) => handleDigit(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                autoFocus={idx === 0}
              />
            ))}
          </div>

          <div style={{ marginBottom: "20px" }} />

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !!success}
          >
            {loading ? <span className="spinner" /> : "Verify OTP"}
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Didn&apos;t get an OTP?{" "}
          <Link to="/forgot-password" className="link">
            Resend
          </Link>
        </p>
      </div>
    </div>
  );
}
