const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "pod_factory",
  password: "123456",
  port: 5432,
});

module.exports = pool;