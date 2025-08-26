const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app= express();
const port=5400;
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
app.post('/submit',(req,res)=>{
     var b=req.body.adm;
     var a=req.body.score;
    var cg;
    var cr;
    var cp;
    if(a>=80)
    {
        cg="A";
        cr="EXCELLENT";
        cp=12;
    }
    else if(a>=75)
    {
        cg="A-";
        cr="VERY GOOD";
        cp=11;
    }
    else if(a>=70)
    {
        cg="B+";
        cr="VERY GOOD";
        cp=10;
    }
    else if(a>=65)
    {
        cg="B";
        cr="GOOD";
        cp=9;
    }
    else if(a>=60)
    {
        cg="B-";
        cr="GOOD";
        cp=8;
    }
    else if(a>=55)
    {
        cg="C+";
        cr="GOOD";
        cp=7;
    }
    else if(a>=50)
    {
        cg="C";
        cr="AVERAGE";
        cp=6;
    }
    else if(a>=40)
    {
        cg="C-";
        cr="YOU CAN DO BETTER";
        cp=5;
    }
    else if(a>=35)
    {
        cg="D+";
        cr="YOU CAN DO BETTER";
        cp=4;
    }
    else if(a>=30)
    {
        cg="D";
        cr="PUT MORE EFFORT";
        cp=3;
    }
    else if(a>=25)
    {
        cg="D-";
        cr="PUT MORE EFFORT";
        cp=2;
    }
    else if(a>=0)
    {
        cg="E";
        cr="WORK HARD";
        cp=1;
    }
    var sql="UPDATE form4 SET cre=?,cg=?,cr=?,cp=? WHERE adm=?";
    var h=[a,cg,cr,cp,b];
    con.query(sql,h,function(err,result){
       if(err)
       {
        console.log("It failed ,Please try again");
       }
       else
       {
        console.log("You have successfully entered student record to the database"+result);
       }
       res.send("Successfully entered student cre form 4 score");
    });
});
app.listen(port,()=>{
console.log("It is running in port"+port);
});