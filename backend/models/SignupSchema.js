const mongoose = require("mongoose")

const signupschema= mongoose.Schema({
    mail:String,
    username:String,
    password:String
})

module.exports = mongoose.model("userdetail",signupschema)