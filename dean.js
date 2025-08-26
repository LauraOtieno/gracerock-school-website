const express=require("express");
var mysql=require("mysql");
const fs=require("fs");
const bodyparser=require("body-parser");
const app=express();
const port=1157;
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
app.post('/submit',(req,res)=>{
    var usr=req.body.us;
    var pas=req.body.p;
    var sql="SELECT*FROM staff ORDER BY srn";
    con.query(sql,function(err,result){
        if(err)
        {
            res.write("<p3 style='color:black;position:relative;left:500px;'>"+"Our dean of studies Configurations are wrong "+"</p3>"+"<br>");
        }
        else
        {
      var a=JSON.parse(JSON.stringify(result));
      var z=a.length;
      var i;
      var d=0;
      for(i=0;i<z;i++)
      {
         if(usr==a[i].user&&pas==a[i].pass)
         {
            d=1;
            
         }
           
        } 
         if(d==1)
      {
        var dr=fs.readFileSync("deanr.html"); 
        res.write(dr);
      }
      else
      {
        res.write("<p2 style='color:green;position:relative;left:400px;'>"+"Wrong password. Kindly try again"+"</p2>");
      }
    } 

    });
  });
app.listen(port,()=>{
    console.log("It is running in port   "+port);
    });