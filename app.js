// Add a click event listener to toggle color theme of application
const toggleColorButton = document.querySelector('#toggle-color'); // use querySelector to select the button
toggleColorButton.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode'); // get the body element
 
});
const targetElement = document.getElementById('typewriter-text');
const textToType = "Hi I'm Kelisha Hughes, I'm look to break into the tech field";
let charIndex = 0;
const typingSpeed = 60;

function typeWriter() {
    if (charIndex < textToType.length) {
        targetElement.innerHTML += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, typingSpeed);
    }
}
document.addEventListener('DOMContentLoaded', typeWriter);