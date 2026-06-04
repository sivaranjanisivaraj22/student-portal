require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ───────────────────────────────
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// ── Routes ───────────────────────────────────
app.use("/", authRoutes);

// ── Health check ─────────────────────────────
app.get("/health", (_, res) => res.json({ status: "ok" }));

// ── 404 handler ──────────────────────────────
app.use((_, res) => res.status(404).json({ message: "Route not found" }));

// ── Global error handler ─────────────────────
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`\n🚀  Server running on http://localhost:${PORT}`);
  console.log("📋  Available routes:");
  console.log("   POST /register");
  console.log("   POST /login");
  console.log("   POST /forgot-password");
  console.log("   POST /verify-otp");
  console.log("   POST /reset-password");
  console.log("   GET  /student/:id\n");
});
