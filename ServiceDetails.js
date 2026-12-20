let sections = document.querySelectorAll("section");

let selectedId = window.location.hash;

sections.forEach(function(section) {

    if (selectedId === "") {
        section.classList.add("active");
    }
    else if (section.id === selectedId.substring(1)) {
        section.classList.add("active");
    }
    else {
        section.classList.remove("active");
    }

});