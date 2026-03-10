const pool = require("../config/database")

exports.createOrder = async (req,res)=>{
 try{

  const {product_name,color,size,quantity,artwork_url} = req.body

  const result = await pool.query(
  "INSERT INTO orders(product_name,color,size,quantity,artwork_url,status) VALUES($1,$2,$3,$4,$5,$6) RETURNING *",
  [product_name,color,size,quantity,artwork_url,"pending"]
  )

  res.json(result.rows[0])

 }catch(err){
  res.status(500).json(err.message)
 }
}

exports.getOrders = async (req,res)=>{
 try{

  const result = await pool.query("SELECT * FROM orders")

  res.json(result.rows)

 }catch(err){
  res.status(500).json(err.message)
 }
}