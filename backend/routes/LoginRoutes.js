const LoginController = require("../controller/LoginController")
const express = require("express")

const loginrouter=express.Router()


loginrouter.post("/adduser",LoginController.adduser)


loginrouter.post("/checkuser",LoginController.checkuser)

module.exports= loginrouter