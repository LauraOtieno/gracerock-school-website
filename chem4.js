const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app=express();
const port=4400;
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
   var chep;
   if(b>=75)
   {
      cheg="A";
      cher="EXCELLENT";
      chep=12;
   } 
   else if(b>=70)
   {
    cheg="A-";
    cher="VERY GOOD";
    chep=11;
    }
    else if(b>=65)
    {
        cheg="B+";
        cher="VERY GOOD";
        chep=10;
    }
    else if(b>=60)
    {
        cheg="B";
        cher="GOOD";
        chep=9;
    }
    else if(b>=55)
    {
        cheg="B-";
        cher="GOOD";
        chep=8;
    }
    else if(b>=50)
    {
        cheg="C+";
        cher="GOOD";
        chep=7;
    }
    else if(b>=40)
    {
        cheg="C";
        cher="AVERAGE";
        chep=6;
    }
    else if(b>=35)
    {
        cheg="C-";
        cher="YOU CAN DO BETTER";
        chep=5;
    }
    else if(b>=30)
    {
        cheg="D+";
        cher="YOU CAN DO BETTER";
        chep=4;
    } 
    else if(b>=25)
    {
        cheg="D";
        cher="IMPROVE NEXT TIME";
        chep=3;
    }
    else if(b>=15)
    {
        cheg="D-";
        cher="PUT MORE EFFORT";
        chep=2;
    }
    else if(b>=0)
    {
        cheg="E";
        cher="WORK HARD";
        chep=1;
    }
  var sql="UPDATE form4 SET chem=?,cheg=?,cher=?,chep=? WHERE adm=?";
  var h=[b,cheg,cher,chep,a];
  con.query(sql,h,function(err,result){
    if(err)
    {
        console.log("Error occured.Kindly try again");
    }
    else
    {
       console.log("Successfully entered student biology score");
       res.send("Successfully entered student chemistry form 4 score the system");     
    }
  });
});
app.listen(port,()=>{
console.log("It is running in port   "+port);
});