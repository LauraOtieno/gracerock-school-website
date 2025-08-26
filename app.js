const express= require("express");
const app= express();
app.get('/',(req,res)=>{
    res.send("I am MATEI JOSPHAT COMPUTER SCIENCE STUDENT");
});
app.listen(5500,()=>{
    console.log("Success!!! You will get First Class Honors degree");
});