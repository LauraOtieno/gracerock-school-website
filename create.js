const express=require("express");
var mysql=require("mysql");
const bodyparser=require("body-parser");
const app=express();
const port=1166;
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
app.get("/submit",(req,res)=>{
     var ab="RUTH CHESANG";
     var a="title:"+"'"+ab+"'";
     console.log(a);
      res.write("<html>"+"<script src='https://cdn.plot.ly/plotly-latest.min.js'></script>"+
   "<div id='limo' style='width:600px;'>"+"</div>"+"<script>"+
   "var xa=[10,20,30,40,50,60];"+
   "var ya=[10,20,30,40,50,60];"+
   "const data=[{ x:xa,y:ya,mode:'lines'}];"+
   "const layout={xaxis:{range:[40,160],title:'mean marks'},yaxis:{range:[5,100],"+a+"};"+
   "Plotly.newPlot('limo',data,layout);"+"</script>");
});

app.listen(port,()=>{
console.log("It is running in port   "+port);
});