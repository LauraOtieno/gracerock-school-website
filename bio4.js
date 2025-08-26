const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app=express();
const port=2400;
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
   var bg;
   var br;
   var bp;
   if(b>=75)
   {
      bg="A";
      br="EXCELLENT";
      bp=12;
   } 
   else if(b>=70)
   {
    bg="A-";
    br="VERY GOOD";
    bp=11;
    }
    else if(b>=65)
    {
        bg="B+";
        br="VERY GOOD";
        bp=10;
    }
    else if(b>=60)
    {
        bg="B";
        br="GOOD";
        bp=9;
    }
    else if(b>=55)
    {
        bg="B-";
        br="GOOD";
        bp=8;
    }
    else if(b>=50)
    {
        bg="C+";
        br="GOOD";
        bp=7;
    }
    else if(b>=40)
    {
        bg="C";
        br="AVERAGE";
        bp=6;
    }
    else if(b>=35)
    {
        bg="C-";
        br="YOU CAN DO BETTER";
        bp=5;
    }
    else if(b>=30)
    {
        bg="D+";
        br="YOU CAN DO BETTER";
        bp=4;
    } 
    else if(b>=25)
    {
        bg="D";
        br="IMPROVE NEXT TIME";
        bp=3;
    }
    else if(b>=15)
    {
        bg="D-";
        br="PUT MORE EFFORT";
        bp=2;
    }
    else if(b>=0)
    {
        bg="E";
        br="WORK HARD";
        bp=1;
    }
  var sql="UPDATE form4 SET bio=?,bg=?,br=?,bp=? WHERE adm=?";
  var h=[b,bg,br,bp,a];
  con.query(sql,h,function(err,result){
    if(err)
    {
        console.log("Error occured.Kindly try again");
    }
    else
    {
       console.log("Successfully entered student biology score");
       res.send("Successfully entered student biology score the system");     
    }
  });
});
app.listen(port,()=>{
console.log("It is running in port   "+port);
});