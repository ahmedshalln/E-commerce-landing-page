let logo = document.querySelector(".content .image img");
let container = document.querySelector(".container");

function phonesClick(phone) {
    logo.src = phone
}
function backgroundChange(color)  {
    container.style.background = color;
}
