let btn1=document.getElementById("btn1");
let btn2=document.getElementById("btn2");
let p1=document.getElementById("p1");
let p2=document.getElementById("p2");
let p4=document.getElementById("p4");
let num;
let result;
let num1;
let min=1;
let max=6;
 
btn1.onclick = function() {
    
    num=Math.floor(Math.random() * max)+min;
    num1=Math.floor(Math.random() * max)+min;
    p1.textContent=num;
    p2.textContent=num1;
    if(num===num1){
        p3.textContent=`both are same`;
    }
    else{
        p3.textContent=`both are different`;
    }
    result=num+num1
    p4.textContent=result

}