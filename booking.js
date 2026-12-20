let form = document.getElementById("bookingForm");

form.addEventListener("submit", function(event){
    event.preventDefault();
    let message = document.getElementById("message");
    message.innerText = "Your Appointment has been booked successfully!";
    message.style.color = "green";
    form.reset() 
      
    setTimeout(function(){
        window.location.href = "index.html";
    }, 2000);
});
