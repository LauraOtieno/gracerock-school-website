const express=require("express");
var mysql=require("mysql");
const puppeteer=require("puppeteer");
const bodyparser=require("body-parser");
const fs=require("fs");
const app=express();
const port=1151;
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
  var ch=req.body.role;
  console.log(ch);
  if(ch==1)
  {
    var sql="SELECT*FROM staff ORDER BY user";
    con.query(sql,function(err,result){
     if(err)
     {
        res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin, there are wrong Configurations "+"</p1>");
     }
     else
     {
        var a=JSON.parse(JSON.stringify(result));
        var z=a.length;
        var i;
        for(i=0;i<z;i++)
        {
        if(a[i].rolee1=="moderate")
        {
          var mod=fs.readFileSync("moderate.html");
          res.write(mod);
        }
       }
                
     }   
    });

  }
  else if(ch==2)
  {
    var sql="SELECT*FROM staff ORDER BY user";
    con.query(sql,function(err,result){
     if(err)
     {
        res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin, there are wrong Configurations "+"</p1>");
     }
     else
     {
      var a=JSON.parse(JSON.stringify(result));
      var z=a.length;
      var i;
      for(i=0;i<z;i++)
      {
      if(a[i].rolee2=="details")
      { 
          var det=fs.readFileSync("details.html");
        res.write(det);
               
      }
     }
          
     }   
    });    
  }
  else if(ch==3)
  {
    var sql="SELECT*FROM staff ORDER BY user";
    con.query(sql,function(err,result){
     if(err)
     {
        res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin, there are wrong Configurations "+"</p1>");
     }
     else
     {
      var a=JSON.parse(JSON.stringify(result));
      var z=a.length;
      var i;
      for(i=0;i<z;i++)
      {
      if(a[i].rolee3=="time")
      {
        var det=fs.readFileSync("time.html");
        res.write(det);
      }
     }
          
     }   
    });    
  }
  else if(ch==4)
  {
    var sql="SELECT*FROM staff ORDER BY user";
    con.query(sql,function(err,result){
     if(err)
     {
        res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin, there are wrong Configurations "+"</p1>");
     }
     else
     {
      var a=JSON.parse(JSON.stringify(result));
      var z=a.length;
      var i;
      for(i=0;i<z;i++)
      {
      if(a[i].rolee4=="delete")
      {
        var det=fs.readFileSync("delete.html");
        res.write(det);
      }
     }
          
     }   
    });    
  }
    
 });
 app.listen(port,()=>{
console.log("It is running in port   "+port);
});