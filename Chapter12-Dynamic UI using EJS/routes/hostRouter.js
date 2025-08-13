// External Module
const path = require('path')
const express = require('express');

const hostRouter = express.Router();

//Local Module
const rootdir = require("../utils/pathUtil")



hostRouter.get("/add-home",(req,res,next) => {
res.render('addHome', {pageTitle: 'add Home to airbnb'})
})
const registeredHomes = [];
hostRouter.post("/add-home",(req,res,next) => {
  console.log("Home Registration successful for:",req.body , req.body.houseName);
  registeredHomes.push({houseName: req.body.houseName})
  res.render('homeAdded', {pageTitle: 'Home add sucessfully'})
})


exports.hostRouter = hostRouter;
exports.registeredHomes = registeredHomes;