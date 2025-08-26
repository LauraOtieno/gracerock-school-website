const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const fs=require("fs");
const app=express();
const port=1150;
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
  var admin=req.body.user;
  var pss=req.body.pass;
  var sql="SELECT*FROM staff WHERE user=?";
  var h=[admin];
  con.query(sql,h,function(err,result){
  if(err)
  {
    res.send("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p1>");
  }
  else
  {
    var a=JSON.parse(JSON.stringify(result));
    var n=a[0].name;
    var u=a[0].user;
    var p=a[0].pass;
    if(u==admin&&p==pss)
    {
        var role=fs.readFileSync("adminr.html");
        res.write(role); 
    }
    else
    {
        res.send("<p2 style='color:green;position:relative;left:400px;'>"+"Wrong password. Kindly try again"+"</p2>");
    }
  }
  });
   
 });
 app.listen(port,()=>{
console.log("It is running in port   "+port);
});