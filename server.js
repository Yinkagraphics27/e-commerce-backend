//import the packages we just installed
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//enable usage of .env files  This must always be at the topmost part of your server/app/index.js file
require("dotenv").config();

//create the express app
const app = express();

//set up middlewares (code that runs for every request)
app.use(cors());
app.use(express.json());

// our port
const PORT = process.env.PORT || 5000;

//create endpoint
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Hello! this is the home endpoint of our backend",
    data: {
      name: "e-commerce-backend data", 
      class: "Feb 2025 class",
      Effciency: "Beginner", 
    },
  });
});

//start server
app.listen(PORT, () => {
  console.log(`server running at ${PORT}`);                                                 
});
