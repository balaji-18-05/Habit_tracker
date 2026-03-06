const taskController=require("../controller/TaskController")
const express= require("express")

const router=express.Router()

router.post("/addTask",taskController.addTask)
router.get("/getTasks/:user",taskController.getTask)
router.put("/tasks/:id/toggle",taskController.updateTask)
router.delete("/tasks/:id/delete",taskController.deleteTask)

module.exports = router