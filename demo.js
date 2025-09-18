//functions 
function oppo()
{
    console.log("this is opppo");
}
function redmi()
{
    console.log("this is redmi");
}
function vivo()
{
    console.log("this is vivo");
}
function samsung()
{
    console.log("this is samsung");
}
oppo();
redmi();
vivo();
//function exercise-1
var a=90
var b=10
function add()
{
    console.log(a+b);
}
add()
//function exercise-2
var factor="dhanush"
var fplayer="dhoni"
var fmovie="ghostm0vie"
function favourite()
{ 
    console.log("favourite actor:"+factor);
    console.log("favourite player:"+fplayer);
    console.log("favourite movie:"+fmovie);
}
favourite();
//function parameter
function add(t,f)
{
    console.log(t+f);
}
add(1,7);
//function parameter exercise
function area(l,b)
{
    var a=l*b
    console.log("Area is:"+a)
}
var length=10
var breadth=20
area(10,20)
//function with return
function myname()
{
    return "vinitha"
}
 var a=myname()
 console.log(a)
//return function exercise
function add(a,b)
{
    return a+b
}
var a=10
var b=20
var c=add(a,b)
console.log(c)
//conditional statements
//if else statement
if(true)
{
    console.log("this is true");
}
//if else statement example
if(false)
{
    console.log("this is true")
}
else
{
    console.log("this is false")
}
//exercise-1
var rain=true
if(rain)
{
    console.log("take an umbrella")
}
else
{
    console.log("no need of umbrella")
}
//exercise-2
var finshedhomework=true
if(finshedhomework)
{
    console.log("great job")
}
else{
    console.log("finish yourhomework before playing")
}
//exercise-3
var cookiesleft=false
if(cookiesleft)
{
    console.log("wowld you like a cookies?")
}
else
{
    console.log("time to bake more cookies")
}
//exercise-4
var brushteeth=false
if(brushteeth)
{
    console.log("you are ready for bed")
}
else
{
    console.log("go brush your teeth first")
}
//exercise-5
var birthdaytoday=true
if(birthdaytoday)
{
    console.log("happy birthday")
}
else
{
    console.log("have a nice day")
}
//logical AND
console.log(true && true)
console.log(true && false)//false
console.log(false && true)//false
console.log(false && false)//false
 for(count=1;count<10;count=count+1)
 {
    console.log(count+"*2=")
 }
//dom exampl