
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
if(te=='term1'&&ex==1)
{
   ex=7;
}
if(te=='term1'&&ex==2)
{
   ex=8;
}
if(te=='term2'&&ex==1)
{
   ex=9;
}
if(te=='term2'&&ex==2)
{
   ex=10;
}
if(te=='term3'&&ex==1)
{
   ex=11;
}
if(te=='term3'&&ex==2)
{
   ex=12;
}
if(te=='term1'&&ex==1)
{
   ex=13;
}
if(te=='term1'&&ex==2)
{
   ex=14;
}
if(te=='term2'&&ex==1)
{
   ex=15;
}
if(te=='term2'&&ex==2)
{
   ex=16;
}
if(te=='term3'&&ex==1)
{
   ex=17;
}
if(te=='term3'&&ex==2)
{
   ex=18;
}


if(te=='term1'&&ex==1)
   {
      ex=19;
   }
   if(te=='term1'&&ex==2)
   {
      ex=20;
   }
   if(te=='term2'&&ex==1)
   {
      ex=21;
   }
   if(te=='term2'&&ex==2)
   {
      ex=22;
   }
   if(te=='term3'&&ex==1)
   {
      ex=23;
   }
   if(te=='term3'&&ex==2)
   {
      ex=24;
   }

   res.write("<h2 style='text-align:center;font-size:16px'>"+"FORM "+f+"<br>"+"EXAM:  "+e+"</h2>");
   res.write("<h3 style='text-align:center;font-size:16px;'>"+"STUDENT NAME: "+arr[0].name+"<br>"+"STUDENT ADM:  "+arr[0].adm+"<br>"
   +"GRADE:  "+arr[0].g+"<br>"+"CLASS TEACHER REMARKS:  "+arr[0].rm+"</h3>"+"<br>");
   res.write("<table style='position:relative;width:600px;left:200px;border:1px solid blue;border-collapse:collapse;'>"+"<tr>"+"<th style='border:1px solid blue;border-collapse:collapse;'>"+"SUBJECT"+"</th>"+"<th style='border:1px solid blue;border-collapse:collapse;'>"+"SCORE(%)"+"</th>"+
   "<tr>"+ 
 "<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"MATHEMATICS"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].math+"</td>"+
+"</tr>"+"<tr>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"ENGLISH"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].eng+"</td>"+
"</tr>"+"<tr>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"KISWAHILI"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].kis+"</td>"+
"</tr>"+"<tr>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"CHEMISTRY"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].chem+"</td>"+
"</tr>"+"<tr>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"BIOLOGY"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].bio+"</td>"+
"</tr>"+"<tr>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"PHYSICS"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].phy+"</td>"+
"</tr>"+"<tr>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"CRE"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].cre+"</td>"+
"</tr>"+"<tr>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"GEOGRAPHY"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].geo+"</td>"+
"</tr>"+"<tr>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"HISTORY"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].histo+"</td>"+
"</tr>"+"<tr>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"AGRICULTURE"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].agri+"</td>"+
"</tr>"+"<tr>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+"BUSINESS"+"</td>"+
"<td style='border:1px solid blue;border-collapse:collapse;text-align:center;'>"+arr[0].bus+"</td>"+
"</tr>"+"<tr>"+"</table>");