const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app=express();
const port=2200;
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
   if(b>=75)
   {
      bg="A";
      br="EXCELLENT";
   } 
   else if(b>=70)
   {
    bg="A-";
    br="VERY GOOD";
    }
    else if(b>=65)
    {
        bg="B+";
        br="VERY GOOD";
    }
    else if(b>=60)
    {
        bg="B";
        br="GOOD";
    }
    else if(b>=55)
    {
        bg="B-";
        br="GOOD";
    }
    else if(b>=50)
    {
        bg="C+";
        br="GOOD";
    }
    else if(b>=45)
    {
        bg="C";
        br="AVERAGE";
    }
    else if(b>=40)
    {
        bg="C-";
        br="YOU CAN DO BETTER";
    }
    else if(b>=35)
    {
        bg="D+";
        br="YOU CAN DO BETTER";
    } 
    else if(b>=30)
    {
        bg="D";
        br="IMPROVE NEXT TIME";
    }
    else if(b>=25)
    {
        bg="D-";
        br="PUT MORE EFFORT";
    }
    else if(b>=0)
    {
        bg="E";
        br="WORK HARD";
    }
  var sql="UPDATE form2 SET bio=?,bg=?,br=? WHERE adm=?";
  var h=[b,bg,br,a];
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