// Core Module
const path = require('path')
// External Module
const express = require('express');

// Local Module
const contactRouter = express.Router();

const rootDir = require("../utils/pathUtils")
contactRouter.get("/contact-us",(req,res, next) => {
res.sendFile(path.join(rootDir,"views","contact-us.html"))
})

contactRouter.post("/contact-us",(req,res, next) => {
  console.log(req.body)
res.sendFile(path.join(rootDir,"views","contact-success.html"))
})

module.exports = contactRouter;