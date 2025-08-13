// core Moduel
const path = require('path');

// External Module
const express = require('express');

// Local Module

const homeRoute = express.Router();
const rootDir = require('../utils/pathUtils');


homeRoute.get("/",(req,res, next) => {
  console.log("handleing / for GET", req.url,req.method);
  res.sendFile(path.join(rootDir,"views","home.html"));
})

module.exports = homeRoute;