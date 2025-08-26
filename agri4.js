const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app= express();
const port=1400;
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
    var ap;
    if(a>=80)
    {
        ag="A";
        ar="EXCELLENT";
        ap=12;
    }
    else if(a>=75)
    {
        ag="A-";
        ar="VERY GOOD";
        ap=11;
    }
    else if(a>=70)
    {
        ag="B+";
        ar="VERY GOOD";
        ap=10;
    }
    else if(a>=65)
    {
        ag="B";
        ar="GOOD";
        ap=9;
    }
    else if(a>=60)
    {
        ag="B-";
        ar="GOOD";
        ap=8;
    }
    else if(a>=55)
    {
        ag="C+";
        ar="GOOD";
        ap=7;
    }
    else if(a>=50)
    {
        ag="C";
        ar="AVERAGE";
        ap=6;
    }
    else if(a>=40)
    {
        ag="C-";
        ar="YOU CAN DO BETTER";
        ap=5;
    }
    else if(a>=35)
    {
        ag="D+";
        ar="YOU CAN DO BETTER";
        ap=4;
    }
    else if(a>=30)
    {
        ag="D";
        ar="PUT MORE EFFORT";
        ap=3;
    }
    else if(a>=25)
    {
        ag="D-";
        ar="PUT MORE EFFORT";
        ap=2;
    }
    else if(a>=0)
    {
        ag="E";
        ar="WORK HARD";
        ap=1;
    }
    var sql="UPDATE form4 SET agri=?,ag=?,ar=?,ap=? WHERE adm=?";
    var h=[a,ag,ar,ap,b];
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