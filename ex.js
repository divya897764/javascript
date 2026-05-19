function outer(){
    let a="divya";
    function inner(){
        return a;
    }
    inner();
}
outer();