// Events practice

let para = document.querySelector("p");
para.addEventListener("click", function(){
    para.style.color = "yellow"   
})

let p = document.getElementById("para");
p.addEventListener("dblclick", function(){
    p.style.color = "red"
})

let para1 = document.getElementById("para1");

para1.addEventListener("click", function(detail){
    para1.style.backgroundColor = "blue"
})

let btn = document.querySelector("button");
btn.addEventListener("click" , function(){
    location.href = "https://www.google.com";
})

let h1 = document.querySelector("h1");

h1.addEventListener("click", function(){
    if(h1.style.color === "black"){
        h1.style.color = "green";
        h1.style.fontSize = "20px";
    }
    else{
        h1.style.color = "black";
    }
})
