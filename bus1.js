const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app= express();
const port=3100;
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
    var bug;
    var bur;
    if(a>=80)
    {
        bug="A";
        bur="EXCELLENT";
    }
    else if(a>=75)
    {
        bug="A-";
        bur="VERY GOOD";
    }
    else if(a>=70)
    {
        bug="B+";
        bur="VERY GOOD";
    }
    else if(a>=65)
    {
        bug="B";
        bur="GOOD";
    }
    else if(a>=60)
    {
        bug="B-";
        bur="GOOD";
    }
    else if(a>=55)
    {
        bug="C+";
        bur="GOOD";
    }
    else if(a>=50)
    {
        bug="C";
        bur="AVERAGE";
    }
    else if(a>=45)
    {
        bug="C-";
       bur="YOU CAN DO BETTER";
    }
    else if(a>=40)
    {
        bug="D+";
        bur="YOU CAN DO BETTER";
    }
    else if(a>=35)
    {
        bug="D";
        bur="PUT MORE EFFORT";
    }
    else if(a>=30)
    {
        bug="D-";
        bur="PUT MORE EFFORT";
    }
    else if(a>=0)
    {
        bug="E";
        bur="WORK HARD";
    }
    var sql="UPDATE form1 SET bus=?,bug=?,bur=? WHERE adm=?";
    var h=[a,bug,bur,b];
    con.query(sql,h,function(err,result){
       if(err)
       {
        console.log("It failed ,Please try again");
       }
       else
       {
        console.log("You have successfully entered student record to the database"+result);
        res.write("<p4>"+"Successfully entered student business studies score"+"</p4>");
       }
       });
});
app.listen(port,()=>{
console.log("It is running in port"+port);
});