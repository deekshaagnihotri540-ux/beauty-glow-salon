let menubtn = document.querySelector(".menubtn");
let a = document.querySelector("#navanchor");

menubtn.addEventListener("click",function(){
    a.classList.toggle("active");
});

