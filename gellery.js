let menubtn = document.getElementById("menubtn");
let navanchor = document.getElementById("navanchor");

menubtn.addEventListener("click", function() {
    navanchor.classList.toggle("active");
});