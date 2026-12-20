let menubtn = document.getElementById("menubtn");
let navanchor = document.getElementById("navanchor");

menubtn.addEventListener("click", function() {
    navanchor.classList.toggle("active");
});

function validateEmail() {

    let email = document.getElementById("email").value;

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.getElementById("emailError").innerText = "Please enter your email";
    }

    else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerText = "Please enter a valid email";
    }

    else {
        document.getElementById("emailError").innerText = "Valid Email!";
    }
}