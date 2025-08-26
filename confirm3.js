const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app=express();
const port=3000;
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
app.get('/submit',(req,res)=>{
    res.write("<h1 style='text-align:center;color:green;'>"+"GRACE ROCK GIRLS SECONDARY SCHOOL"+"</h2>");
   res.write("<p1 style='position:relative;left:500px;font-size:25px;color:green;'>"+"P.O BOX 25 KAPENGURIA,KENYA"+"</p1>"+"<br>");
   res.write("<p2 style='position:relative;left:500px;font-size:25px;color:green;'>"+"Email:Gracerock@gmail.com"+"</p2>"+"<br>");
   res.write("<h2 style='text-align:center;'>"+"FORM THREE"+"</h2>");
   res.write("<table style='position:relative;width:800px;left:250px;border:1px solid blue;border-collapse:collapse;'>"+"<tr>"+"<th style='border:1px solid blue;border-collapse:collapse;'>"+"ADM"+"</th>"+"<th style='border:1px solid blue;border-collapse:collapse;'>"+"NAME"+"</th>"+
   "<th style='border:1px solid blue;border-collapse:collapse;'>"+"MATH"+"</th>"+"<th style='border:1px solid blue;border-collapse:collapse;'>"+"ENG"+"</th>"+
   "<th style='border:1px solid blue;border-collapse:collapse;'>"+"KISW"+"</th>"+"<th style='border:1px solid blue;border-collapse:collapse;'>"+"CHEM"+"</th>"+
   "<th style='border:1px solid blue;border-collapse:collapse;'>"+"BIO"+"</th>"+"<th style='border:1px solid blue;border-collapse:collapse;'>"+"PHY"+"</th>"+
   "<th style='border:1px solid blue;border-collapse:collapse;'>"+"CRE"+"</th>"+"<th style='border:1px solid blue;border-collapse:collapse;'>"+"GEO"+"</th>"+
   "<th style='border:1px solid blue;border-collapse:collapse;'>"+"HISTO"+"</th>"+"<th style='border:1px solid blue;border-collapse:collapse;'>"+"AGRI"+"</th>"+
   "<th style='border:1px solid blue;border-collapse:collapse;'>"+"BUS/S"+"</th>"+"</tr>");
   var i=0;
   var sql="SELECT*FROM form3 ORDER BY adm";
   con.query(sql,function(err,result){
    if(err) throw err;
    else
    {
        var a=JSON.parse(JSON.stringify(result));
        var z=a.length;
        var b,c,d,e,f,g,h,j;
        for(i=0;i<z;i++)
        {
         res.write("<tr>"+
         "<td style='border:1px solid blue;style='text-align:center;'>"+a[i].adm+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].name+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].math+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].eng+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].kis+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].chem+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].bio+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].phy+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].cre+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].geo+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].histo+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].agri+"</td>"+
         "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+a[i].bus+"</td>"+
         "</tr>");
        }
         }
          res.write("</table>");
          res.write("</body>");
          res.write("</html>");
        });
    });
app.listen(port,()=>{
console.log("It is running in port   "+port);
});