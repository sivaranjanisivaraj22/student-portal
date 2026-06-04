import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/global.css";

const API = "http://localhost:3000";

const DEPARTMENTS = [
  "Information Technology",
  "Computer Science Engineering",
  "Artificial Intelligence and Data Science",
  "Electronics and Communication Engineering",
  "Electrical and Electronics Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Biotechnology",
  "MBA",
  "MCA",
];

const YEARS = ["First Year", "Second Year", "Third Year", "Fourth Year"];

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  mobileNumber: "",
  collegeName: "",
  department: "",
  yearOfStudy: "",
  registerNumber: "",
  username: "",
  password: "",
  confirmPassword: "",
};

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) return "Invalid email address.";
    if (!/^\d{10}$/.test(form.mobileNumber))
      return "Mobile number must be exactly 10 digits.";
    if (form.password.length < 6)
      return "Password must be at least 6 characters.";
    if (form.password !== form.confirmPassword)
      return "Passwords do not match.";
    if (!agreed) return "You must accept the terms and conditions.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message);
        return;
      }
      setSuccess(data.message);
      setTimeout(() => navigate("/login"), 1800);
    } catch {
      setError("Cannot reach server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="auth-card wide">
        {/* Logo */}
        <div className="card-logo">
          <div className="logo-icon">🎓</div>
          <span className="logo-text">StudentPortal</span>
        </div>

        <h1 className="card-title">Create your account</h1>
        <p className="card-subtitle">
          Register to access your personalised student portal.
        </p>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span> {error}
          </div>
        )}
        {success && (
          <div className="alert alert-success">
            <span>✅</span> {success} Redirecting to login…
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Row 1: First + Last Name */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="Sivaranjani"
                value={form.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Sivaraj"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Row 2: Email + Mobile */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="student@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="mobileNumber">Mobile Number</label>
              <input
                id="mobileNumber"
                name="mobileNumber"
                type="tel"
                placeholder="9876543210"
                value={form.mobileNumber}
                onChange={handleChange}
                maxLength={10}
                required
              />
            </div>
          </div>

          {/* College Name */}
          <div className="form-group">
            <label htmlFor="collegeName">College Name</label>
            <input
              id="collegeName"
              name="collegeName"
              type="text"
              placeholder="Anna University"
              value={form.collegeName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Row 3: Department + Year */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <select
                id="department"
                name="department"
                value={form.department}
                onChange={handleChange}
                required
              >
                <option value="">Select department</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="yearOfStudy">Year of Study</label>
              <select
                id="yearOfStudy"
                name="yearOfStudy"
                value={form.yearOfStudy}
                onChange={handleChange}
                required
              >
                <option value="">Select year</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 4: Register Number + Username */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="registerNumber">Register Number</label>
              <input
                id="registerNumber"
                name="registerNumber"
                type="text"
                placeholder="IT2026001"
                value={form.registerNumber}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                placeholder="siva"
                value={form.username}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Row 5: Password + Confirm */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrap">
                <input
                  id="password"
                  name="password"
                  type={showPass ? "text" : "password"}
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPass((p) => !p)}
                >
                  {showPass ? "🙈" : "👁️"}
                </button>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrap">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Re-enter password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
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
          </div>

          {/* Terms */}
          <div className="checkbox-group" style={{ marginBottom: "20px" }}>
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <label htmlFor="terms">
              I agree to the{" "}
              <a href="#" onClick={(e) => e.preventDefault()}>
                Terms &amp; Conditions
              </a>{" "}
              and{" "}
              <a href="#" onClick={(e) => e.preventDefault()}>
                Privacy Policy
              </a>
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !!success}
          >
            {loading ? <span className="spinner" /> : "Create Account"}
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" className="link">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
