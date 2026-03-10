const pool = require("../config/database");

exports.register = async (req, res) => {
  try {

    const { name, email, password, role } = req.body;

    const result = await pool.query(
      "INSERT INTO users(name,email,password,role) VALUES($1,$2,$3,$4) RETURNING *",
      [name, email, password, role]
    );

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json(error.message);
  }
};