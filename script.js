const text = "Hi 👋 Welcome to My World, Steven!";
let index = 0;
const speed = 70;
const typingElement = document.getElementById("typing");

function typeEffect() {
    if (index < text.length) {
        typingElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, speed);
    }
}

window.onload = typeEffect;