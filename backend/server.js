const express=require("express")
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const router = require("./routes/TaskRoutes")
const loginrouter = require("./routes/LoginRoutes")
app.use(cors());
app.use(express.json());

const port=5000

app.use(router,loginrouter)

mongoose.connect("mongodb://localhost:27017/Habit")
.then(()=>{
    console.log("Connected to db...")
})
.catch((err)=>{
    console.log("Error in connecting to db");
    
})

app.listen(port,()=>{
    console.log("vanakam da maple from",port);
})