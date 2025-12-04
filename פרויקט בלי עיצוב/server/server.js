require("dotenv").config()
const express = require("express")
const cors = require ("cors")
const corsOptions=require("./config/corsOptions")
const connectDB =require("./config/dbConn")
const mongoose = require("mongoose")
const PORT =process.env.PORT||1234
const app = express()
connectDB()

app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))
app.use("/api/user",require("./routes/userRoute"))
app.use("/api/auth",require("./routes/authRoute"))
app.use("/api/product",require("./routes/productRoute"))
app.use("/api/bag",require("./routes/bagRoute"))

mongoose.connection.once("open",()=>{
    console.log("u r connected to the db😂🤣");
    app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}!!`);
})
})