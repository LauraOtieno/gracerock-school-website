const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app=express();
const port=1153;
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
 var ch=req.body.r;
 var me=req.body.specific;
 var na=req.body.names;
 var f=req.body.frm;
 console.log(ch,me,na,f);
 var d=0;
 if(ch==2)
 {
    var sql="SELECT*FROM students";
    con.query(sql,function(err,result){
       if(err)
       {
        res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p1>");
       }
       else
       {
         var a=JSON.parse(JSON.stringify(result));
         var i;
          var z=a.length;
         for(i=0;i<z;i++)
         {
           if(me==a[i].adm)
           {
              d=1;
            res.write("<p2 style='color:green;position:relative;left:400px;'>"+"That student admission exists!!"+"</p2>");
           }
        }
        if(d==0)
        {
            var sql="INSERT INTO students (adm,name) VALUES(?,?)";
            var ha=[me,na];
            con.query(sql,ha,function(err){
             if(err)
             {
                res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>");
             }
             else
             {
                res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin You have successfuly entered a student record"+
                "<br>"+"STUDENT NAME:   "+na+"<br>"+"STUDENT ADM:  "+me+"</p1>");
             }
            });
            if(f==5)
            {
               var sql="INSERT INTO exam1 (adm,name) VALUES(?,?)";
               var za=[me,na];
               con.query(sql,za,function(err,result){
                  if(err)
                  {
                    res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
                  }
                  else
                  {
                    res.write("");
                  }
               }); 
               var sql="INSERT INTO exam2 (adm,name) VALUES(?,?)";
               var zg=[me,na];
               con.query(sql,zg,function(err,result){
                  if(err)
                  {
                    res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
                  }
                  else
                  {
                    res.write("");
                  }
               });     
             var sql="INSERT INTO exams (adm,name) VALUES(?,?)";
             var zf=[me,na];
             con.query(sql,zf,function(err,result){
                if(err)
                {
                  res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
                }
                else
                {
                  res.write("");
                }
             });  
            var sql="INSERT INTO form1 (adm,name) VALUES(?,?)";
            var hb=[me,na];
            con.query(sql,hb,function(err){
             if(err)
             {
                res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>");
             }
             else
             {
                res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin You have successfuly entered a student record"+
                "<br>"+"STUDENT NAME:   "+na+"<br>"+"STUDENT ADM:  "+me+"</p1>");
             }
            });
            } 
           else if(f==6)
           {
            var sql="INSERT INTO exam1 (adm,name) VALUES(?,?)";
            var za=[me,na];
            con.query(sql,za,function(err,result){
               if(err)
               {
                 res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
               }
               else
               {
                 res.write("");
               }
            }); 
            var sql="INSERT INTO exam2 (adm,name) VALUES(?,?)";
            var zg=[me,na];
            con.query(sql,zg,function(err,result){
               if(err)
               {
                 res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
               }
               else
               {
                 res.write("");
               }
            }); 
            var sql="INSERT INTO exams (adm,name) VALUES(?,?)";
            var zf=[me,na];
            con.query(sql,zf,function(err,result){
               if(err)
               {
                 res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
               }
               else
               {
                 res.write("");
               }
            });  
            var sql="INSERT INTO form2 (adm,name) VALUES(?,?)";
            var hc=[me,na];
            con.query(sql,hc,function(err){
             if(err)
             {
                res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>");
             }
             else
             {
                res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin You have successfuly entered a student record"+
                "<br>"+"STUDENT NAME:   "+me+"<br>"+"STUDENT ADM:  "+me+"</p1>");
             }
            });
           }
           else if(f==7)
           {
            var sql="INSERT INTO exam1 (adm,name) VALUES(?,?)";
            var za=[me,na];
            con.query(sql,za,function(err,result){
               if(err)
               {
                 res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
               }
               else
               {
                 res.write("");
               }
            }); 
            var sql="INSERT INTO exam2 (adm,name) VALUES(?,?)";
            var zg=[me,na];
            con.query(sql,zg,function(err,result){
               if(err)
               {
                 res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
               }
               else
               {
                 res.write("");
               }
            }); 
            var sql="INSERT INTO exams (adm,name) VALUES(?,?)";
            var zf=[me,na];
            con.query(sql,zf,function(err,result){
               if(err)
               {
                 res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
               }
               else
               {
                 res.write("");
               }
            });  
            var sql="INSERT INTO elective3 (adm) VALUES(?)";
            var hb=[me];
            con.query(sql,hb,function(err,result){
              if(err)
              {
                 res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our Dean of studies Configurations are wrong "+"</p3>");
              }
            });
            var sql="INSERT INTO form3 (adm,name) VALUES(?,?)";
            var hd=[me,na];
            con.query(sql,hd,function(err){
             if(err)
             {
                res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>");
             }
             else
             {
                res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin You have successfuly entered a student record"+
                "<br>"+"STUDENT NAME:   "+na+"<br>"+"STUDENT ADM:  "+me+"</p1>");
             }
            });
           }
           else if(f==8)
           {
            var sql="INSERT INTO exam1 (adm,name) VALUES(?,?)";
            var za=[me,na];
            con.query(sql,za,function(err,result){
               if(err)
               {
                 res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
               }
               else
               {
                 res.write("");
               }
            }); 
            var sql="INSERT INTO exam2 (adm,name) VALUES(?,?)";
            var zg=[me,na];
            con.query(sql,zg,function(err,result){
               if(err)
               {
                 res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
               }
               else
               {
                 res.write("");
               }
            }); 
            var sql="INSERT INTO exams (adm,name) VALUES(?,?)";
            var zf=[me,na];
            con.query(sql,zf,function(err,result){
               if(err)
               {
                 res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>"); 
               }
               else
               {
                 res.write("");
               }
            });  
            var sql="INSERT INTO form4 (adm,name) VALUES(?,?)";
            var he=[me,na];
            con.query(sql,he,function(err){
             if(err)
             {
                res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>");
             }
             else
             {
                res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin You have successfuly entered a student record"+
                "<br>"+"STUDENT NAME:   "+na+"<br>"+"STUDENT ADM:  "+me+"</p1>");
             }
            });
           }
        }
       }
    }); 
    }
   else if(ch==1)
   {
    var sql="SELECT*FROM staff";
    con.query(sql,function(err,result){
       if(err)
       {
        res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p1>");
       }
       else
       {
         var a=JSON.parse(JSON.stringify(result));
         var ii;
         var zz=a.length;
         for(ii=0;ii<zz;ii++)
         {
           if(me==a[ii].user)
           {
              d=1;
            res.write("<p2 style='color:green;position:relative;left:400px;'>"+"That staff Username exists!!"+"</p2>");
           }
        }
        if(d==0)
        {
            var sql="INSERT INTO staff (user,name) VALUES(?,?)";
            var hk=[me,na];
            con.query(sql,hk,function(err){
             if(err)
             {
                res.write("<p3 style='color:green;position:relative;left:400px;'>"+"Our System admin Configurations are wrong "+"</p3>");
             }
             else
             {
                res.write("<p1 style='color:green;position:relative;left:400px;'>"+"Our System admin You have successfuly entered a staff record"+
                "<br>"+"STAFF NAME:   "+na+"<br>"+"STAFF USERNAME:  "+me+"</p1>");
             }
            });
        }
       }
    }); 
  }
  
 });
 app.listen(port,()=>{
console.log("It is running in port   "+port);
});