/*let mylabel1=document.getElementById("mylabel1");
let mylabel2=document.getElementById("mylabel2");
let mylabel3=document.getElementById("mylabel3");
let myinput1=document.getElementById("myinput1");
let myinput2=document.getElementById("myinput2");
let myinput3=document.getElementById("myinput3");
let btn=document.getElementById("btn");
let result=document.getElementById("result");
let result1=document.getElementById("result1");
let add;
btn.onclick=function(){
    let val1 = myinput1.value;
    let val2 = myinput2.value;
    let val5 = myinput3.value;
    result.innerHTML=`${val1} ${val2}`;;

    let val3 = val1.charAt(0).toUpperCase() + val1.slice(1);
    let val4 = val2.charAt(0).toUpperCase() + val2.slice(1);;
    result.innerHTML=`${val3} ${val4}`;

    if(val5.includes("@")){
        result1.textContent=`email is valid`;
    }
    else{fv
        result1.textContent=`email is not valid`;
    }


    
}*/
/*let mylabel1=document.getElementById("mylabel1");
let myinput1=document.getElementById("myinput1");
let myradio1=document.getElementById("myradio1");
let myradio2=document.getElementById("myradio2");
let mybutton1=document.getElementById("mybutton1");
let myresult=document.getElementById("myresult");
let a;

mybutton1.onclick=function(){
    let val1=Number(myinput1.value);
    if(myradio1.checked){
        a=(val1*9/5)+32;
        myresult.textContent= a;

    }
    else if(myradio2.checked){
        a=(val1-32)*5/9;
        myresult.textContent= a;
    }
    else{
        myresult.textContent=`not an input`;

    }
}
*/
/*let mylabel=document.getElementById("mylabel");
let myinput=document.getElementById("myinput");
let mybutton=document.getElementById("mybutton");
let myresult=document.getElementById("myresult");
let max=6;
let min=1;
mybutton.onclick=function(){
    let result1=[];
    for(let i=0;i<Number(myinput.value);i++){
        let a=Math.floor(Math.random() * max)+min;
        result1.push(a);
    }
    myresult.textContent = `Dice: ${result1.join(", ")}`;
}*/
/*let mylabel=document.getElementById("mylabel");
let myinput=document.getElementById("myinput");
let mybutton=document.getElementById("mybutton");
let myresult=document.getElementById("myresult");
let myresult1=document.getElementById("myresult1");
a=["rock","paper","scissors"];
mybutton.onclick=function(){
    for(let i=0;i<a.length;i++){
        let random=Math.floor(Math.random() * a.length);
        if(myinput.value===a[random]){
            myresult1.textContent=`You chose ${myinput.value},you gain a point`;
        }
        else if(myinput.value!==a[random]){
            myresult1.textContent=`You chose ${myinput.value},you lose a point`;
        }
        else{
            myresult1.textContent=`You chose ${myinput.value},it's a tie`;
        }

        myresult.textContent = a[random];
    }
    

}*/