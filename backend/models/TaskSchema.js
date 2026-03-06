const mongoose = require("mongoose")

const taskSchema=mongoose.Schema({
    username:String,
    text: String,
    done: Boolean,
    type:String,
    lastCompleted:Date,
    createdAt:Date
})


module.exports = mongoose.model("taskSchema",taskSchema);