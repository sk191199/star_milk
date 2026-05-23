const express = require("express");

const cors = require("cors")
const bodyParser = require("body-parser");
const dotenv = require("dotenv")
dotenv.config()

// import routes
const userRoutes = require("./routes/user.routes")

const app = express()

app.use(cors())
app.use(bodyParser.json())
app.use("api/user", userRoutes);

const Port = process.env.PORT 

app.get("/", (req, res) => {
    res.send("Star milk running")
})

app.listen(Port , ()=> {
    console.log(`server running at ${Port}`)
})
