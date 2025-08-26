const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app=express();
const port=4100;
app.use(express.urlencoded({extended:true}));
var con=mysql.createConnection({
    host:"127.0.0.1",
    user:"root",
    password:"",
    database:"grace"
});
con.connect(function(err){
    if(err)
    {
        console.log("Error occured");
    }
    else
    {
        console.log("Successfly connected to database");
    }
});
app.post("/submit",(req,res)=>{
   var a=req.body.adm;
   var b=req.body.score;
   var cheg;
   var cher;
   if(b>=75)
   {
      cheg="A";
      cher="EXCELLENT";
   } 
   else if(b>=70)
   {
    cheg="A-";
    cher="VERY GOOD";
    }
    else if(b>=65)
    {
        cheg="B+";
        cher="VERY GOOD";
    }
    else if(b>=60)
    {
        cheg="B";
        cher="GOOD";
    }
    else if(b>=55)
    {
        cheg="B-";
        cher="GOOD";
    }
    else if(b>=50)
    {
        cheg="C+";
        cher="GOOD";
    }
    else if(b>=45)
    {
        cheg="C";
        cher="AVERAGE";
    }
    else if(b>=40)
    {
        cheg="C-";
        cher="YOU CAN DO BETTER";
    }
    else if(b>=35)
    {
        cheg="D+";
        cher="YOU CAN DO BETTER";
    } 
    else if(b>=30)
    {
        cheg="D";
        cher="IMPROVE NEXT TIME";
    }
    else if(b>=25)
    {
        cheg="D-";
        cher="PUT MORE EFFORT";
    }
    else if(b>=0)
    {
        cheg="E";
        cher="WORK HARD";
    }
  var sql="UPDATE form1 SET chem=?,cheg=?,cher=? WHERE adm=?";
  var h=[b,cheg,cher,a];
  con.query(sql,h,function(err,result){
    if(err)
    {
        console.log("Error occured.Kindly try again");
    }
    else
    {
       console.log("Successfully entered student chemistry score");
       res.send("Successfully entered student chemistry form1 score the system");     
    }
  });
});
app.listen(port,()=>{
console.log("It is running in port   "+port);
});