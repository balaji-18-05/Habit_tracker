const Task = require("../models/TaskSchema")


const addTask = async (req, res) => {
    const task = new Task(req.body);
    await task.save()
    res.json(task)
}


const getTask = async (req, res) => {
    try{
        const username=req.params.user;
        const tasks=await Task.find({username:username});
        res.json(tasks)
    }catch(err){
        res.json(err);
    }
}   



const updateTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.json({ message: "error" })
        task.done = !task.done
        if (task.done) {
            task.lastCompleted = new Date();
        }
        await task.save()
        res.json(task)
    } catch (error) {
        res.json(error);
    }
}



const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) return res.json({ message: "error" })
        res.json({ message: "error" })
    } catch (e) {
        res.json(e);
    }
}


module.exports = { addTask, getTask, updateTask, deleteTask }