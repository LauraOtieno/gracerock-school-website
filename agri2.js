const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app= express();
const port=1200;
app.use(express.urlencoded({extended:true}));
var con=mysql.createConnection({
    host:"127.0.0.1",
    user:"root",
    password:"",
    database:"grace"
});
con.connect(function (err){
    if(err) 
    {
        console.log("Error occcured");
    }
    else
    {
     console.log("You have successfully connected to database");
    }
});
app.post("/submit",(req,res)=>{
     var b=req.body.adm;
     var a=req.body.score;
    var ar;
    var ag;
    if(a>=80)
    {
        ag="A";
        ar="EXCELLENT";
    }
    else if(a>=75)
    {
        ag="A-";
        ar="VERY GOOD";
    }
    else if(a>=70)
    {
        ag="B+";
        ar="VERY GOOD";
    }
    else if(a>=65)
    {
        ag="B";
        ar="GOOD";
    }
    else if(a>=60)
    {
        ag="B-";
        ar="GOOD";
    }
    else if(a>=55)
    {
        ag="C+";
        ar="GOOD";
    }
    else if(a>=50)
    {
        ag="C";
        ar="AVERAGE";
    }
    else if(a>=45)
    {
        ag="C-";
        ar="YOU CAN DO BETTER";
    }
    else if(a>=40)
    {
        ag="D+";
        ar="YOU CAN DO BETTER";
    }
    else if(a>=35)
    {
        ag="D";
        ar="PUT MORE EFFORT";
    }
    else if(a>=30)
    {
        ag="D-";
        ar="PUT MORE EFFORT";
    }
    else if(a>=0)
    {
        ag="E";
        ar="WORK HARD";
    }
    var sql="UPDATE form2 SET agri=?,ag=?,ar=? WHERE adm=?";
    var h=[a,ag,ar,b];
    con.query(sql,h,function(err,result){
       if(err)
       {
        console.log("It failed ,Please try again");
       }
       else
       {
        console.log("You have successfully entered student record to the database"+result);
       }
       res.send("Successfully entered student agriculture score");
    });
});
app.listen(port,()=>{
console.log("It is running in port"+port);
});