<<<<<<< HEAD

//core Module 
const path = require('path');

// External Module

const  express = require('express')

// Local Module
const userRouter = require('./routes/userRouter');

const hostRouter = require('./routes/hostRouter');
//Local Module
const rootdir = require("./utils/pathUtil")

const app = express();

app.use((req,res, next) => {
  console.log(req.url, req.method);

  next();
})
  
app.use(express.urlencoded());
 
app.use(userRouter);
app.use("/host",hostRouter);

app.use((req,res,next) => {
res.sendFile(path.join(rootdir,'views','404.html'))
})
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`)
})
=======
// core Module
const path = require('path');

// External module
const express = require('express');

const app = express();

//local Modules
const homeRoute = require('./routes/homeRouter');

// local Modules
const contactRouter = require('./routes/contactRouter');
// local Module
const rootDir = require("./utils/pathUtils")
app.use(express.urlencoded());
app.use(homeRoute);
app.use(contactRouter);

app.use((req,res,next) => {
res.sendFile(path.join(rootDir,"views","404.html"))
})





const PORT = 3000;
app.listen(PORT,() => {
  console.log(`Server is running  on address http://localhost:${PORT}`)
});
>>>>>>> d43e590 (Chapter 10 practise set node js)
