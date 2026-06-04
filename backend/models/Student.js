// Student Model — in-memory store (swap with MongoDB/Mongoose later)

const students = [
  {
    id: 1,
    firstName: "Sivaranjani",
    lastName: "Sivaraj",
    email: "siva@gmail.com",
    mobileNumber: "9876543210",
    collegeName: "ABC College of Engineering",
    department: "Information Technology",
    yearOfStudy: "Fourth Year",
    registerNumber: "IT2026001",
    username: "siva",
    password: "siva123",
  },
  {
    id: 2,
    firstName: "Arjun",
    lastName: "Kumar",
    email: "arjun@gmail.com",
    mobileNumber: "9876543211",
    collegeName: "Anna University",
    department: "Computer Science Engineering",
    yearOfStudy: "Third Year",
    registerNumber: "CSE2026002",
    username: "arjun",
    password: "arjun123",
  },
  {
    id: 3,
    firstName: "Priya",
    lastName: "Ramesh",
    email: "priya@gmail.com",
    mobileNumber: "9876543212",
    collegeName: "PSG College of Technology",
    department: "Artificial Intelligence and Data Science",
    yearOfStudy: "Second Year",
    registerNumber: "AIDS2026003",
    username: "priya",
    password: "priya123",
  },
  {
    id: 4,
    firstName: "Karthik",
    lastName: "Selvam",
    email: "karthik@gmail.com",
    mobileNumber: "9876543213",
    collegeName: "Coimbatore Institute of Technology",
    department: "Electronics and Communication Engineering",
    yearOfStudy: "Fourth Year",
    registerNumber: "ECE2026004",
    username: "karthik",
    password: "karthik123",
  },
  {
    id: 5,
    firstName: "Deepika",
    lastName: "Nair",
    email: "deepika@gmail.com",
    mobileNumber: "9876543214",
    collegeName: "NIT Trichy",
    department: "Electrical and Electronics Engineering",
    yearOfStudy: "First Year",
    registerNumber: "EEE2026005",
    username: "deepika",
    password: "deepika123",
  },
  {
    id: 6,
    firstName: "Rahul",
    lastName: "Venkatesh",
    email: "rahul@gmail.com",
    mobileNumber: "9876543215",
    collegeName: "SRM Institute of Science and Technology",
    department: "Mechanical Engineering",
    yearOfStudy: "Third Year",
    registerNumber: "MECH2026006",
    username: "rahul",
    password: "rahul123",
  },
  {
    id: 7,
    firstName: "Ananya",
    lastName: "Krishnan",
    email: "ananya@gmail.com",
    mobileNumber: "9876543216",
    collegeName: "Vellore Institute of Technology",
    department: "Biotechnology",
    yearOfStudy: "Second Year",
    registerNumber: "BT2026007",
    username: "ananya",
    password: "ananya123",
  },
  {
    id: 8,
    firstName: "Vikram",
    lastName: "Subramaniam",
    email: "vikram@gmail.com",
    mobileNumber: "9876543217",
    collegeName: "Amrita School of Engineering",
    department: "Civil Engineering",
    yearOfStudy: "Fourth Year",
    registerNumber: "CIVIL2026008",
    username: "vikram",
    password: "vikram123",
  },
  {
    id: 9,
    firstName: "Meera",
    lastName: "Pillai",
    email: "meera@gmail.com",
    mobileNumber: "9876543218",
    collegeName: "Madras Christian College",
    department: "MBA",
    yearOfStudy: "Second Year",
    registerNumber: "MBA2026009",
    username: "meera",
    password: "meera123",
  },
  {
    id: 10,
    firstName: "Aditya",
    lastName: "Balasubramaniam",
    email: "aditya@gmail.com",
    mobileNumber: "9876543219",
    collegeName: "Loyola College",
    department: "MCA",
    yearOfStudy: "First Year",
    registerNumber: "MCA2026010",
    username: "aditya",
    password: "aditya123",
  },
];

// In-memory OTP store: { email: { otp, expiresAt } }
const otpStore = {};

let nextId = 11;

const StudentModel = {
  findAll: () => students,

  findById: (id) => students.find((s) => s.id === Number(id)),

  findByEmail: (email) =>
    students.find((s) => s.email.toLowerCase() === email.toLowerCase()),

  findByRegisterNumber: (registerNumber) =>
    students.find(
      (s) => s.registerNumber.toLowerCase() === registerNumber.toLowerCase()
    ),

  findByMobile: (mobileNumber) =>
    students.find((s) => s.mobileNumber === mobileNumber),

  findByEmailOrRegister: (identifier) =>
    students.find(
      (s) =>
        s.email.toLowerCase() === identifier.toLowerCase() ||
        s.registerNumber.toLowerCase() === identifier.toLowerCase()
    ),

  create: (data) => {
    const student = { id: nextId++, ...data };
    students.push(student);
    return student;
  },

  updatePassword: (email, newPassword) => {
    const student = students.find(
      (s) => s.email.toLowerCase() === email.toLowerCase()
    );
    if (student) {
      student.password = newPassword;
      return true;
    }
    return false;
  },

  // OTP helpers
  saveOtp: (email, otp) => {
    otpStore[email.toLowerCase()] = {
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
    };
  },

  verifyOtp: (email, otp) => {
    const record = otpStore[email.toLowerCase()];
    if (!record) return { valid: false, reason: "No OTP requested" };
    if (Date.now() > record.expiresAt)
      return { valid: false, reason: "OTP expired" };
    if (record.otp !== otp) return { valid: false, reason: "Invalid OTP" };
    return { valid: true };
  },

  clearOtp: (email) => {
    delete otpStore[email.toLowerCase()];
  },
};

module.exports = StudentModel;
