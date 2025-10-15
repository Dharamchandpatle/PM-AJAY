require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();

//middlewares
app.use(express.json());
app.use(cors());

//connecting mongoose
mongoose.connect(process.env.MONGO_URI).then(()=>{console.log("Mongoose connected Sir!")});

app.listen(process.env.PORT,()=>{
    console.log("Server connected Sir!");
})

