import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/global.css";
import "../css/Dashboard.css";

const DEPT_SHORT = {
  "Information Technology": "IT",
  "Computer Science Engineering": "CSE",
  "Artificial Intelligence and Data Science": "AIDS",
  "Electronics and Communication Engineering": "ECE",
  "Electrical and Electronics Engineering": "EEE",
  "Mechanical Engineering": "MECH",
  "Civil Engineering": "CIVIL",
  Biotechnology: "BT",
  MBA: "MBA",
  MCA: "MCA",
};

const YEAR_EMOJI = {
  "First Year": "1️⃣",
  "Second Year": "2️⃣",
  "Third Year": "3️⃣",
  "Fourth Year": "4️⃣",
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    // Check both storage locations
    const raw =
      sessionStorage.getItem("student") || localStorage.getItem("student");
    if (!raw) {
      navigate("/login");
      return;
    }
    try {
      setStudent(JSON.parse(raw));
    } catch {
      navigate("/login");
    }
  }, [navigate]);

  const logout = () => {
    sessionStorage.removeItem("student");
    localStorage.removeItem("student");
    navigate("/login");
  };

  if (!student) return null;

  const initials =
    (student.firstName?.[0] || "") + (student.lastName?.[0] || "");

  const fields = [
    { label: "First Name", value: student.firstName, icon: "👤" },
    { label: "Last Name", value: student.lastName, icon: "👤" },
    { label: "Email Address", value: student.email, icon: "✉️" },
    { label: "Mobile Number", value: student.mobileNumber, icon: "📱" },
    { label: "College", value: student.collegeName, icon: "🏫" },
    {
      label: "Department",
      value: student.department,
      icon: "📚",
      highlight: true,
    },
    {
      label: "Year of Study",
      value: `${YEAR_EMOJI[student.yearOfStudy] || ""} ${student.yearOfStudy}`,
      icon: "📅",
    },
    {
      label: "Register Number",
      value: student.registerNumber,
      icon: "🔢",
      highlight: true,
    },
    { label: "Username", value: student.username, icon: "🏷️" },
  ];

  return (
    <div className="dashboard-wrapper">
      {/* ── Navbar ── */}
      <nav className="dash-nav">
        <div className="dash-nav-brand">
          <div className="logo-icon" style={{ width: 34, height: 34, background: "linear-gradient(135deg,#6c47ff,#9b6bff)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>
            🎓
          </div>
          <span className="logo-text">StudentPortal</span>
        </div>

        <div className="dash-nav-right">
          <span className="dash-nav-username">
            Logged in as <span>{student.username}</span>
          </span>
          <button className="btn-logout" onClick={logout}>
            🚪 Logout
          </button>
        </div>
      </nav>

      {/* ── Content ── */}
      <main className="dash-content">
        {/* Welcome banner */}
        <div className="welcome-banner">
          <div className="welcome-text">
            <h1>
              Welcome, <span>{student.firstName}!</span>
            </h1>
            <p>
              {student.department} •{" "}
              {DEPT_SHORT[student.department] || student.department} •{" "}
              {student.yearOfStudy}
            </p>
          </div>
          <div className="welcome-avatar">{initials.toUpperCase()}</div>
        </div>

        {/* Stats row */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon">🎓</div>
            <div className="stat-value">
              {DEPT_SHORT[student.department] || "—"}
            </div>
            <div className="stat-label">Department</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-value">
              {student.yearOfStudy?.split(" ")[0] || "—"}
            </div>
            <div className="stat-label">Year</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🆔</div>
            <div className="stat-value" style={{ fontSize: "14px" }}>
              {student.registerNumber}
            </div>
            <div className="stat-label">Register No.</div>
          </div>
        </div>

        {/* Profile fields */}
        <p className="profile-section-title">Student Profile</p>

        <div className="profile-card">
          <div className="profile-grid">
            {fields.map(({ label, value, icon, highlight }) => (
              <div className="profile-field" key={label}>
                <div className="profile-field-label">
                  <span>{icon}</span> {label}
                </div>
                <div
                  className={`profile-field-value${highlight ? " highlight" : ""}`}
                >
                  {value || "—"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
