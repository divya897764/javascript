let mybtn1 = document.getElementById("mybtn1");
let mylabel1 = document.getElementById("mylabel1");
let myinput1 = document.getElementById("myinput1");
let mylabel2 = document.getElementById("mylabel2");
let myinput2 = document.getElementById("myinput2");
let mybtn2 = document.getElementById("mybtn2");
let mybtn4 = document.getElementById("mybtn4");
let result=document.getElementById("result")
let p1=document.getElementById("p1")
let balance = 0;
let d;
let click;
let min=1000;
let max=9999;
 document.getElementById("mybtn1").onclick = function(){
    click=Math.floor(Math.random()*(max-min))+min;
    mybtn1.textContent=click;
 }
 document.getElementById("mybtn4").onclick = function(){
    document.getElementById("mylabel1").value 
    if(mylabel1===click){
        document.getElementById("result").textContent = `pin is correct`;
    }
    else{
        document.getElementById("result").textContent = `pin is not correct`;
    }
 }
 document.getElementById("mybtn2").onclick = function(){
    document.getElementById("mylabel2").value 
    d=balance+mylabel2;
    document.getElementById("p1").textContent = `amount is ${d}`;
    }
 


  