// backend/testDB.js
require("dotenv").config();
const pool = require("./config/db");

(async () => {
  try {
    const conn = await pool.getConnection();
    const rows = await conn.query("SELECT NOW() AS fecha_actual");
    console.log("✅ Conexión exitosa, fecha actual DB:", rows[0].fecha_actual);
    conn.release();
  } catch (err) {
    console.error("❌ Error de conexión:", err);
  }
})();
