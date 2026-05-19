function add(a,b){
    return a+b;

}
console.log(add(2,3));
function sub(a,b){
    return a-b;
}
console.log(sub(5,2));
function mul(a,b){
    return a*b;
}
console.log(mul(4,5));
function div(a,b){
    return a/b;
}
console.log(div(10,2));
function even(num){
    if(num % 2 ===0){
        return true;
    }
    else{
        return false;
    }
}
console.log(even(8));
function isemail(email){
    if(email.includes("@")){
        return true;
    }
    else{
        return false;
    }
}
console.log(isemail("njsaj@dbcjsd"));