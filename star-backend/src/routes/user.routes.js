const express = require("express")

const routes = express.Router();

const {registerUser} = require("../controller/user.controller");

routes.post("/user", registerUser);


module.exports = routes;