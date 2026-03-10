const pool = require("../config/database")

exports.createWorker = async(req,res)=>{

 const {name,position,salary_rate} = req.body

 const result = await pool.query(
 "INSERT INTO workers(name,position,salary_rate) VALUES($1,$2,$3) RETURNING *",
 [name,position,salary_rate]
 )

 res.json(result.rows[0])
}