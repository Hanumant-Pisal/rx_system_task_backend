const express = require('express');

const app = express();
require("dotenv").config()
require("./src/config/database")

const port = process.env.PORT





app.get("/test", (req,resp)=>{
    resp.send("api is working...")
})





app.listen(port, ()=>{
    console.log(`server started at port ${port}`);
    
})