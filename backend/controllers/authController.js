const StudentModel = require("../models/Student");

// Utility — generate a 6-digit OTP
const generateOtp = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

// Utility — strip sensitive fields before sending to client
const sanitize = (student) => {
  const { password, ...safe } = student;
  return safe;
};

// ─────────────────────────────────────────────
// POST /register
// ─────────────────────────────────────────────
const register = (req, res) => {
  const {
    firstName,
    lastName,
    email,
    mobileNumber,
    collegeName,
    department,
    yearOfStudy,
    registerNumber,
    username,
    password,
    confirmPassword,
  } = req.body;

  // Required fields
  if (
    !firstName ||
    !lastName ||
    !email ||
    !mobileNumber ||
    !collegeName ||
    !department ||
    !yearOfStudy ||
    !registerNumber ||
    !username ||
    !password ||
    !confirmPassword
  ) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required." });
  }

  // Email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid email address." });
  }

  // Mobile — 10 digits
  if (!/^\d{10}$/.test(mobileNumber)) {
    return res
      .status(400)
      .json({ success: false, message: "Mobile number must be 10 digits." });
  }

  // Password length
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters.",
    });
  }

  // Passwords match
  if (password !== confirmPassword) {
    return res
      .status(400)
      .json({ success: false, message: "Passwords do not match." });
  }

  // Duplicate checks
  if (StudentModel.findByEmail(email)) {
    return res
      .status(409)
      .json({ success: false, message: "Email is already registered." });
  }
  if (StudentModel.findByRegisterNumber(registerNumber)) {
    return res.status(409).json({
      success: false,
      message: "Register number is already in use.",
    });
  }

  const student = StudentModel.create({
    firstName,
    lastName,
    email,
    mobileNumber,
    collegeName,
    department,
    yearOfStudy,
    registerNumber,
    username,
    password, // plain-text for now; use bcrypt in production
  });

  return res.status(201).json({
    success: true,
    message: "Registration successful! Please log in.",
    student: sanitize(student),
  });
};

// ─────────────────────────────────────────────
// POST /login
// ─────────────────────────────────────────────
const login = (req, res) => {
  const { identifier, password } = req.body;

  if (!identifier || !password) {
    return res.status(400).json({
      success: false,
      message: "Email / Register Number and password are required.",
    });
  }

  const student = StudentModel.findByEmailOrRegister(identifier);

  if (!student || student.password !== password) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid credentials. Try again." });
  }

  return res.status(200).json({
    success: true,
    message: `Welcome back, ${student.firstName}!`,
    student: sanitize(student),
  });
};

// ─────────────────────────────────────────────
// POST /forgot-password
// ─────────────────────────────────────────────
const forgotPassword = (req, res) => {
  const { identifier } = req.body; // email or mobile number

  if (!identifier) {
    return res
      .status(400)
      .json({ success: false, message: "Email or mobile number is required." });
  }

  const student =
    StudentModel.findByEmail(identifier) ||
    StudentModel.findByMobile(identifier);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "No account found with that email or mobile number.",
    });
  }

  const otp = generateOtp();
  StudentModel.saveOtp(student.email, otp);

  // In production this is sent via Nodemailer — for dev we log it
  console.log(`\n🔑  OTP for ${student.email}: ${otp}\n`);

  return res.status(200).json({
    success: true,
    message: "OTP sent! Check the server console (dev mode).",
    // Expose OTP in dev so the frontend can show it in a dev-only banner
    devOtp: otp,
    email: student.email,
  });
};

// ─────────────────────────────────────────────
// POST /verify-otp
// ─────────────────────────────────────────────
const verifyOtp = (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res
      .status(400)
      .json({ success: false, message: "Email and OTP are required." });
  }

  const result = StudentModel.verifyOtp(email, otp);

  if (!result.valid) {
    return res.status(400).json({ success: false, message: result.reason });
  }

  return res
    .status(200)
    .json({ success: true, message: "OTP verified successfully." });
};

// ─────────────────────────────────────────────
// POST /reset-password
// ─────────────────────────────────────────────
const resetPassword = (req, res) => {
  const { email, otp, newPassword, confirmPassword } = req.body;

  if (!email || !otp || !newPassword || !confirmPassword) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required." });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters.",
    });
  }

  if (newPassword !== confirmPassword) {
    return res
      .status(400)
      .json({ success: false, message: "Passwords do not match." });
  }

  // Re-verify OTP before allowing reset
  const result = StudentModel.verifyOtp(email, otp);
  if (!result.valid) {
    return res.status(400).json({ success: false, message: result.reason });
  }

  const updated = StudentModel.updatePassword(email, newPassword);
  if (!updated) {
    return res
      .status(404)
      .json({ success: false, message: "Student not found." });
  }

  StudentModel.clearOtp(email);

  return res.status(200).json({
    success: true,
    message: "Password reset successfully. Please log in.",
  });
};

// ─────────────────────────────────────────────
// GET /student/:id
// ─────────────────────────────────────────────
const getStudent = (req, res) => {
  const student = StudentModel.findById(req.params.id);
  if (!student) {
    return res
      .status(404)
      .json({ success: false, message: "Student not found." });
  }
  return res.status(200).json({ success: true, student: sanitize(student) });
};

module.exports = { register, login, forgotPassword, verifyOtp, resetPassword, getStudent };
