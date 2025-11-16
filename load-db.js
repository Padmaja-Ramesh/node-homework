const { Client } = require("pg");

const client = new Client({
  user: "padmaja",
  host: "localhost",
  database: "nodehomework",
  password: "",
  port: 5432,
});

async function testConnection() {
  try {
    await client.connect();
    console.log("✅ Connected to PostgreSQL");
  } catch (err) {
    console.error("❌ Database connection failed:", err);
  } finally {
    await client.end();
  }
}

testConnection();
