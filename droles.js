const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app=express();
const port=1350;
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
    var mb=req.body.ch;
     var n=req.body.nm;
     var ad=req.body.adm;
     var pss=req.body.pass;
      var p=req.body.pn;
     var chil=req.body.cn;
      var sql="SELECT*FROM staff ORDER BY srn";
       con.query(sql,function(err,result){
          if(err)
          {
            res.write("Error occured");
          }
          else{
             var ar=JSON.parse(JSON.stringify(result));
             var z=ar.length;
             var e=0;
             var d=0;
              var i;
             for(i=0;i<z;i++)
             {
                if(ar[i].role1=="")
                {
                    e==1;
                   }
             }
             
             if(e==1)
             {
                var sql="INSERT INTO staff (user,name,pass,s1,s2,role1,role2,role3,role4,role5) VALUES(?,?,?,?,?,?,?,?,?,?)";
                var ai=[ad,n,pss,p,chil,"grade","troles","targets","reports","electives"];
                con.query(sql,ai,function(err,result){
                    if(err)
                    {
                      res.write("Error occured");
                    }
                    else
                    {
                        res.write("<p1 style='color:green;position:relative;left:400px;'>"+"You have successfuly set up  "+n+"  as dean of studies " +"<br>"+
                         "DEAN OF STUDIES  NAME:  "+n+"<br>"+
                         "DEAN OF STUDIES  USERNAME:  "+ad+"<br>"+
                         " PASSWORD :"+pss+"<br>"+
                         "Your security questions" +"<br>"+
                         "Your Pet name:  "+p+"<br>"+
                         "Childhood Nickname:  "+chil+"</p1>");
                    }
                });
             }
             else
           {
                res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Already dean of studies admin for the web application exists"+"</p1>");
             }
          }
        });
       });
app.listen(port,()=>{
    console.log("It is running in port   "+port);
    });