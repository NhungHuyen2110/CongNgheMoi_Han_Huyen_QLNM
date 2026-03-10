const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// routes
const authRoutes = require("./routes/authRoutes")
const orderRoutes = require("./routes/orderRoutes")
const chatbotRoutes = require("./routes/chatbotRoutes")

app.use("/api/auth", authRoutes)
app.use("/api", orderRoutes)
app.use("/api", chatbotRoutes)
app.get("/", (req,res)=>{
    res.send("POD Production API Running")
})

const PORT = 5000

app.listen(PORT,()=>{
    console.log("Server running on port",PORT)
})

