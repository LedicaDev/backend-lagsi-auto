// backend/config/db.js
require("dotenv").config();
const mariadb = require("mariadb");

const pool = mariadb.createPool({
  host: process.env.DB_HOST, // tu endpoint RDS
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER, // usuario que creaste en RDS
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5, // máximo de conexiones simultáneas
});

pool
  .getConnection()
  .then((conn) => {
    console.log("✅ Pool de conexiones creado correctamente");
    conn.release(); // liberar la conexión inicial
  })
  .catch((err) => {
    console.error("❌ Error conectando a MariaDB:", err);
  });

module.exports = pool;
