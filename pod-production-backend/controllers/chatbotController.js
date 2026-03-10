exports.askBot = (req,res)=>{

 const {question} = req.body

 if(question.includes("lương")){
  return res.json({
   answer:"Bạn có thể xem lương trong mục Payroll"
  })
 }

 if(question.includes("đơn hàng")){
  return res.json({
   answer:"Bạn có thể xem đơn hàng trong mục Orders"
  })
 }

 res.json({
  answer:"Tôi chưa hiểu câu hỏi"
 })

}