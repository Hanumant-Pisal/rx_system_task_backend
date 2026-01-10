const express = require('express');

const app = express();




app.get("/test", (req,resp)=>{
    resp.send("api is working...")
})





app.listen(4000, ()=>{
    console.log("server started at port 4000");
    
})