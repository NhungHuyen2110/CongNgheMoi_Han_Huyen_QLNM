const pool = require("../config/database")

exports.calculateSalary = async(worker_id,month)=>{

 const result = await pool.query(
 "SELECT SUM(hours_worked) as total_hours FROM attendance WHERE worker_id=$1",
 [worker_id]
 )

 const hours = result.rows[0].total_hours

 const worker = await pool.query(
 "SELECT salary_rate FROM workers WHERE id=$1",
 [worker_id]
 )

 const rate = worker.rows[0].salary_rate

 return hours * rate

}