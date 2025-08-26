const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app= express();
const port=3400;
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
    var bup;
    if(a>=80)
    {
        bug="A";
        bur="EXCELLENT";
        bup=12;
    }
    else if(a>=75)
    {
        bug="A-";
        bur="VERY GOOD";
        bup=11;
    }
    else if(a>=70)
    {
        bug="B+";
        bur="VERY GOOD";
        bup=10;
    }
    else if(a>=65)
    {
        bug="B";
        bur="GOOD";
        bup=9;
    }
    else if(a>=60)
    {
        bug="B-";
        bur="GOOD";
        bup=8;
    }
    else if(a>=55)
    {
        bug="C+";
        bur="GOOD";
        bup=7;
    }
    else if(a>=50)
    {
        bug="C";
        bur="AVERAGE";
        bup=6;
    }
    else if(a>=40)
    {
        bug="C-";
       bur="YOU CAN DO BETTER";
       bup=5;
    }
    else if(a>=35)
    {
        bug="D+";
        bur="YOU CAN DO BETTER";
        bup=4;
    }
    else if(a>=30)
    {
        bug="D";
        bur="PUT MORE EFFORT";
        bup=3;
    }
    else if(a>=25)
    {
        bug="D-";
        bur="PUT MORE EFFORT";
        bup=2;
    }
    else if(a>=0)
    {
        bug="E";
        bur="WORK HARD";
        bup=1;
    }
    var sql="UPDATE form4 SET bus=?,bug=?,bur=?,bup=? WHERE adm=?";
    var h=[a,bug,bur,bup,b];
    con.query(sql,h,function(err,result){
       if(err)
       {
        console.log("It failed ,Please try again");
       }
       else
       {
        console.log("You have successfully entered student record to the database"+result);
       }
       res.send("Successfully entered student business studies score");
    });
});
app.listen(port,()=>{
console.log("It is running in port"+port);
});