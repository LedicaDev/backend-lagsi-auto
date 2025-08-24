require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
const fs = require("fs");
const jwt = require("jsonwebtoken");

// --- Conexión DB ---
const { getConnection } = require("./config/db");

// Rutas
const authRoutes = require("./routes/auth");
const inicioRoutes = require("./routes/inicio");
const slideshowRoutes = require("./routes/slideshow");
const testimoniosRoutes = require("./routes/testimonios");
const nosotrosRoutes = require("./routes/nosotros");
const equipoRoutes = require("./routes/equipo");
const serviciosRoutes = require("./routes/servicios");
const usuariosRoutes = require("./routes/usuarios");

const app = express();

// --- Asegurar carpetas necesarias ---
const uploadsRoot = path.join(__dirname, "uploads");
const uploadsInicio = path.join(uploadsRoot, "inicio");
const uploadsNosotros = path.join(uploadsRoot, "nosotros");
const uploadsEquipo = path.join(uploadsRoot, "equipo");
const uploadsServicios = path.join(uploadsRoot, "servicios");

fs.mkdirSync(uploadsInicio, { recursive: true });
fs.mkdirSync(uploadsNosotros, { recursive: true });
fs.mkdirSync(uploadsEquipo, { recursive: true });
fs.mkdirSync(uploadsServicios, { recursive: true });

// --- Middlewares ---
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Archivos estáticos
app.use("/uploads", express.static(uploadsRoot));

// --- Rutas API ---
app.use("/api", authRoutes);
app.use("/api/inicio", inicioRoutes);
app.use("/api/slideshow", slideshowRoutes);
app.use("/api/testimonios", testimoniosRoutes);
app.use("/api/nosotros", nosotrosRoutes);
app.use("/api/equipo", equipoRoutes);
app.use("/api/servicios", serviciosRoutes);
app.use("/api/usuarios", usuariosRoutes);

// --- Ruta para validar cookie JWT ---
app.get("/api/checkAuth", (req, res) => {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ error: "No autenticado" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ ok: true, usuario: decoded });
  } catch (err) {
    res.status(401).json({ error: "Token inválido" });
  }
});

// --- Endpoint de prueba DB AWS ---
app.get("/api/test-db", async (req, res) => {
  try {
    const conn = await getConnection();
    const rows = await conn.query("SELECT 1 + 1 AS result");
    conn.release();
    res.json({ ok: true, rows });
  } catch (err) {
    console.error("Error en /api/test-db:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

// --- Iniciar servidor ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Servidor backend corriendo en puerto ${PORT}`);
});
