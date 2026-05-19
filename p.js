let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let mylabel1 = document.getElementById("mylabel1");
let myinput1 = document.getElementById("myinput1");
let result = document.getElementById("result");
let number;
let min=1;
let max=100;;
btn2.onclick = function() {
    btn2=Math.floor(Math.random()*(max-min)+min);
    console.log(btn2)
}
btn1.onclick = function() {
    number=myinput1.value;
    if(number==btn2){
        result.textContent=`guess is correct`;
    }
    else{
        result.textContent=`guess is not correct`;
    }
}