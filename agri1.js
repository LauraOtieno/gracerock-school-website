const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app= express();
const cors=require("cors");
const port=1100;
app.use(cors());
app.use(express.urlencoded({extended:true}));
app.use(express.static('limo'));
var conn=mysql.createConnection({
    host:"127.0.0.1",
    user:"root",
    password:"",
    database:"control"
});
conn.connect(function(err){
    if(err)
    {
        console.log("Error occured");
    }
    else
    {
        console.log("Successfly connected to database");
    }
});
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
     var ar;
    var ag;
    var p=1;
    var te;
    var ex;
    var sql="SELECT*FROM time WHERE point=?";
     var ha=[p];
     conn.query(sql,ha,function(err,result){
        if(err)
        {
            res.write("<p3 style='color:black;position:relative;left:500px;'>"+"Our agriculture teacher, Configurations are wrong "+"</p3>"+"<br>");
        }
        else
        {
         var a=JSON.parse(JSON.stringify(result));
           te=a[0].term;
           ex=a[0].exam;
           if(te=='term1'&&ex==1)
           {
              ex=1;
           }
           if(te=='term1'&&ex==2)
           {
              ex=2;
           }
           if(te=='term2'&&ex==1)
           {
              ex=3;
           }
           if(te=='term2'&&ex==2)
           {
              ex=4;
           }
           if(te=='term3'&&ex==1)
           {
              ex=5;
           }
           if(te=='term3'&&ex==2)
           {
              ex=6;
           }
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
    console.log(b,a,ag,ar);
    var sql="UPDATE form1 SET agri=?,ag=?,ar=? WHERE adm=?";
    var h=[a,ag,ar,b];
    con.query(sql,h,function(err,result){
       if(err)
       {
        console.log("It failed ,Please try again");
       }
       else
       {
        console.log("You have successfully entered student record to the database"+result);
        res.send("Successfuly entred the agriculture score for form 1 student");
       }
        });
    }
    });
    });
app.listen(port,()=>{
console.log("It is running in port"+port);
});