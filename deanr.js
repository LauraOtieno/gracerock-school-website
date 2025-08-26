const express=require("express");
var mysql=require("mysql");
const puppeteer=require("puppeteer");
const bodyparser=require("body-parser");
const fs=require("fs");
const app=express();
const port=1159;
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
  var f=req.body.frm; 
   console.log(ch,f);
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
        if(a[i].role1=="grade")
        {
            var ii;
            if(f==6)
            {
                ii=1;
            }
            else if(f==7)
            {
                ii=2;
            }
            else if(f==8)
            {
               ii=3; 
            }
            else if(f==9)
            {
                ii=4;
            }
            var fg="grade"+ii+"."+"html";
           var gr=fs.readFileSync(fg);
          res.write(gr);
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
      if(a[i].role2=="troles")
      {
        var det=fs.readFileSync("teacher.html");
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
        res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our dean of studies, there are wrong Configurations "+"</p1>");
     }
     else
     {
      var a=JSON.parse(JSON.stringify(result));
      var z=a.length;
      var i;
      for(i=0;i<z;i++)
      {
      if(a[i].role3=="targets")
      {
        var ii;
        if(f==6)
        {
            ii=1;
        }
        else if(f==7)
        {
            ii=2;
        }
        else if(f==8)
        {
           ii=3; 
        }
        else if(f==9)
        {
            ii=4;
        }
        var fg="target"+ii+"."+"html";
        var det=fs.readFileSync(fg);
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
      if(a[i].role4=="reports")
      {
        var ii;
        if(f==6)
        {
            ii=1;
        }
        else if(f==7)
        {
            ii=2;
        }
        else if(f==8)
        {
           ii=3; 
        }
        else if(f==9)
        {
            ii=4;
        }
        var fg="report"+ii+"."+"html";
        var det=fs.readFileSync(fg);
        res.write(det);
      }
     }
          
     }   
    });    
  }
   else if(ch==5)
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
      if(a[i].role5=="electives")
      {
        var det=fs.readFileSync("elective3.html");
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