const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app=express();
const port=1155;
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
 var ch=req.body.user;
 var username=req.specific;
 var f=req.body.frm;
 if(ch==4)
 {
    var sql="DELETE FROM students WHERE adm=?";
    var ds=[username];
    con.query(sql,ds,function(err,result){
       if(err)
       {
        res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p1>");
       }
       else
       {
       res.write("<p2 style='color:green;position:relative;left:400px;'>"+"That student record has been successfully deletd"+"</p2>");
       }
    });
    var sql="DELETE FROM exams WHERE adm=?";
    var dxz=[username];
    con.query(sql,dxz,function(err,result){
      if(err)
      {
       res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p1>");
      }
      else
      {
         res.write("");
      }
    });
    var sql="DELETE FROM exam1 WHERE adm=?";
    var dxa=[username];
    con.query(sql,dxa,function(err,result){
      if(err)
      {
       res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p1>");
      }
      else
      {
         res.write("");
      }
    });
    var sql="DELETE FROM exam2 WHERE adm=?";
    var dxb=[username];
    con.query(sql,dxb,function(err,result){
      if(err)
      {
       res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p1>");
      }
      else
      {
         res.write("");
      }
    });
    if(f==5)
    {
    var sql="DELETE FROM form1 WHERE adm=?";
    var da=[username];
    con.query(sql,da,function(err,result){
     if(err)
     {
        res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>");
     }
     else
     {
     res.send("<p2 style='color:green;position:relative;left:400px;'>"+"That student record has been successfully deletd"+"</p2>");
      }
    });
   } 
   else if(f==6)
   {
    var sql="DELETE FROM form2 WHERE adm=?";
    var db=[username];
    con.query(sql,db,function(err,result){
     if(err)
     {
        res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>");
     }
     else
     {
     res.write("<p2 style='color:green;position:relative;left:400px;'>"+"That student record has been successfully deletd"+"</p2>");
      }
    });
   }
   else if(f==7)
   {
      var sql="DELETE FROM elective3 WHERE adm=?";
      var dxd=[username];
      con.query(sql,dxd,function(err,result){
        if(err)
        {
         res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p1>");
        }
        else
        {
           res.write("");
        }
      });
    var sql="DELETE FROM form3 WHERE adm=?";
    var dc=[username];
    con.query(sql,dc,function(err,result){
     if(err)
     {
        res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>");
     }
     else
     {
     res.write("<p2 style='color:green;position:relative;left:400px;'>"+"That student record has been successfully deletd"+"</p2>");
      }
    });
   }
   else if(f==8)
   {
      var sql="DELETE FROM elective3 WHERE adm=?";
      var dxd=[username];
      con.query(sql,dxd,function(err,result){
        if(err)
        {
         res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p1>");
        }
        else
        {
           res.write("");
        }
      }); 
    var sql="DELETE FROM form4 WHERE adm=?";
    var dd=[username];
    con.query(sql,dd,function(err,result){
     if(err)
     {
        res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>");
     }
     else
     {
     res.write("<p2 style='color:green;position:relative;left:400px;'>"+"That student record has been successfully deletd"+"</p2>");
      }
    });
  }
   }
    else if(ch==1||ch==2||ch==3)
   {
    var sql="DELETE FROM staff WHERE user=?";
    dsta=[username];
    con.query(sql,dsta,function(err,result){
       if(err)
       {
        res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p1>");
       }
       else
       {
         res.write("<p2 style='color:green;position:relative;left:400px;'>"+"That staff has been deleted suuccessfully"+"</p2>");
      
      }
   }); 
  }
  });
 app.listen(port,()=>{
console.log("It is running in port   "+port);
});